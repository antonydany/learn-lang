import { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';
import { buildRequestBodyBases, buildRequestBodyOraciones } from '@/lib/api';
import { validateLesson } from '@/lib/parser';
import type { LessonData } from '@/types/lesson';

type StreamStatus = 'idle' | 'streaming' | 'done' | 'error';

export function useStreamingLesson(query: string) {
  const [data, setData] = useState<Partial<LessonData>>({});
  const [status, setStatus] = useState<StreamStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [basesStream, setBasesStream] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  const apiKey = useAppStore((s) => s.apiKey);
  const model = useAppStore((s) => s.model);
  const cacheLesson = useAppStore((s) => s.cacheLesson);
  const getCachedLesson = useAppStore((s) => s.getCachedLesson);

  useEffect(() => {
    if (!query) return;

    abortRef.current?.abort();

    const cached = getCachedLesson(query);
    if (cached) {
      setData(cached);
      setBasesStream(cached.bases.contenido);
      setStatus('done');
      setError(null);
      return;
    }

    if (!apiKey) {
      setError('Configura tu API Key en Ajustes');
      setStatus('error');
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setData({});
    setBasesStream('');
    setStatus('streaming');
    setError(null);

    (async () => {
      try {
        // Fetch bases
        const basesRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
            'HTTP-Referer': window.location.origin,
            'X-Title': 'HanzaiAI',
          },
          body: JSON.stringify(buildRequestBodyBases(query, model)),
          signal: controller.signal,
        });

        if (!basesRes.ok || !basesRes.body) throw new Error('Error al obtener bases');

        let basesRaw = '';
        await streamSSE(basesRes.body, (delta) => {
          basesRaw += delta;
          const content = extractStreamingContent(basesRaw);
          if (content !== null) setBasesStream(content);
        });

        const basesJson = tryParseJSON(basesRaw);
        if (!basesJson?.bases) throw new Error('No se pudo obtener la explicación');

        setData((prev) => ({ ...prev, bases: basesJson.bases }));

        // Fetch oraciones
        const oracRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
            'HTTP-Referer': window.location.origin,
            'X-Title': 'HanzaiAI',
          },
          body: JSON.stringify(buildRequestBodyOraciones(query, model)),
          signal: controller.signal,
        });

        if (!oracRes.ok || !oracRes.body) throw new Error('Error al obtener oraciones');

        let oracRaw = '';
        await streamSSE(oracRes.body, (delta) => {
          oracRaw += delta;
          const parsed = tryParseJSON(oracRaw);
          if (parsed?.oraciones) setData((prev) => ({ ...prev, oraciones: parsed.oraciones }));
        });

        const final = tryParseJSON(oracRaw);
        if (final?.oraciones) {
          const full: Partial<LessonData> = { bases: basesJson?.bases, oraciones: final.oraciones };
          const validated = validateLesson(full);
          if (validated.ok) cacheLesson(query, validated.data);
        }

        setStatus('done');
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError((err as Error).message);
        setStatus('error');
      }
    })();

    return () => controller.abort();
  }, [query, apiKey, model, cacheLesson, getCachedLesson]);

  return { data, status, error, basesStream };
}

async function streamSSE(
  body: ReadableStream<Uint8Array>,
  onDelta: (text: string) => void,
) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rawBuffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    rawBuffer += decoder.decode(value, { stream: true });
    const lines = rawBuffer.split('\n');
    rawBuffer = lines.pop() ?? '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data: ')) continue;
      const payload = trimmed.slice(6);
      if (payload === '[DONE]') continue;
      try {
        const json = JSON.parse(payload);
        const delta = json.choices?.[0]?.delta?.content ?? '';
        if (delta) onDelta(delta);
      } catch {}
    }
  }
}

function extractStreamingContent(buffer: string): string | null {
  const keyIdx = buffer.indexOf('"contenido":"');
  if (keyIdx === -1) return null;

  const start = keyIdx + '"contenido":"'.length;
  let content = '';
  let escaped = false;

  for (let i = start; i < buffer.length; i++) {
    const char = buffer[i];
    if (escaped) {
      content += char;
      escaped = false;
    } else if (char === '\\') {
      content += char;
      escaped = true;
    } else if (char === '"') {
      break;
    } else {
      content += char;
    }
  }

  return content;
}

function tryParseJSON(text: string): Partial<LessonData> | null {
  try {
    return JSON.parse(text);
  } catch {
    return parsePartialJSON(text);
  }
}

function parsePartialJSON(buffer: string): Partial<LessonData> | null {
  const result: Partial<LessonData> = {};

  const basesMatch = buffer.match(/"bases"\s*:\s*\{[^}]*"contenido"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  if (basesMatch) {
    try {
      result.bases = { contenido: JSON.parse(`"${basesMatch[1]}"`) };
    } catch {}
  }

  const oracionesMatch = buffer.match(/"oraciones"\s*:\s*\[([\s\S]*)/);
  if (oracionesMatch) {
    const oracionesStr = oracionesMatch[1];
    const oraciones: LessonData['oraciones'] = [];
    let depth = 0;
    let start = -1;
    for (let i = 0; i < oracionesStr.length; i++) {
      if (oracionesStr[i] === '{') {
        if (depth === 0) start = i;
        depth++;
      } else if (oracionesStr[i] === '}') {
        depth--;
        if (depth === 0 && start !== -1) {
          try {
            const obj = JSON.parse(oracionesStr.slice(start, i + 1));
            oraciones.push(obj);
          } catch {}
          start = -1;
        }
      }
    }
    if (oraciones.length > 0) result.oraciones = oraciones;
  }

  return Object.keys(result).length > 0 ? result : null;
}
