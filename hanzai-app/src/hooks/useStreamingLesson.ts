import { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';
import { buildRequestBodyBases, buildRequestBodyOraciones } from '@/lib/api';
import { validateLesson } from '@/lib/parser';
import { OracionSchema } from '@/types/lesson';
import type { LessonData } from '@/types/lesson';

type StreamStatus = 'idle' | 'streaming' | 'done' | 'error';

const API_BASE = 'https://openrouter.ai/api/v1/chat/completions';

function headers(apiKey: string) {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
    'HTTP-Referer': window.location.origin,
    'X-Title': 'HanzaiAI',
  };
}

function extractContent(json: Record<string, unknown>): string | null {
  const content = (json as any)?.choices?.[0]?.message?.content;
  if (typeof content === 'string') return content || null;
  return null;
}

function stripCodeBlocks(text: string): string {
  return text.replace(/^```(?:json)?\s*/gm, '').replace(/\s*```$/gm, '').trim();
}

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
        // Fetch bases (sin streaming)
        setBasesStream('Generando explicación...');

        const basesRes = await fetch(API_BASE, {
          method: 'POST',
          headers: headers(apiKey),
          body: JSON.stringify(buildRequestBodyBases(query, model)),
          signal: controller.signal,
        });

        if (!basesRes.ok) throw new Error('Error al obtener la explicación');

        const basesJson = await basesRes.json();
        let basesContent = extractContent(basesJson);

        if (!basesContent) throw new Error('No se pudo obtener la explicación');

        basesContent = stripCodeBlocks(basesContent);
        const basesParsed = JSON.parse(basesContent);

        if (!basesParsed?.bases?.contenido) throw new Error('No se pudo obtener la explicación');

        setBasesStream(basesParsed.bases.contenido);
        setData((prev) => ({ ...prev, bases: basesParsed.bases }));

        // Fetch oraciones — 1 petición batch con 3 oraciones
        const oraciones: LessonData['oraciones'] = [];
        const body = buildRequestBodyOraciones(query, model, [], 3);

        console.log('[HANZAI] Solicitando oraciones...', { query, model, totalChars: body.messages.reduce((a, m) => a + m.content.length, 0) });

        const res = await fetch(API_BASE, {
          method: 'POST',
          headers: headers(apiKey),
          body: JSON.stringify(body),
          signal: controller.signal,
        });

        console.log('[HANZAI] Respuesta oraciones - status:', res.status, res.statusText);

        if (!res.ok) {
          const errorText = await res.text().catch(() => '');
          console.error('[HANZAI] Error HTTP:', errorText.slice(0, 500));
          throw new Error('Error al obtener oraciones');
        }

        const json = await res.json();
        const choice = json?.choices?.[0] ?? {};
        const msg = choice.message ?? {};
        console.log('[HANZAI] choices[0].finish_reason:', choice.finish_reason);
        console.log('[HANZAI] msg raw dump:', JSON.stringify(msg).slice(0, 500));
        if (msg.refusal) console.warn('[HANZAI] REFUSAL:', msg.refusal);

        const content = extractContent(json);
        console.log('[HANZAI] contenido extraído:', content ? `sí (${content.length} chars)` : 'NO');

        if (content) {
          const cleaned = stripCodeBlocks(content);
          console.log('[HANZAI] raw response (primeros 600):', cleaned.slice(0, 600));

          let rawOraciones: unknown[] = [];
          try {
            const parsed = JSON.parse(cleaned);
            console.log('[HANZAI] parsed keys:', Object.keys(parsed));
            const raw = (parsed as any)?.oraciones;
            console.log('[HANZAI] oraciones encontradas:', Array.isArray(raw) ? raw.length : 'no es array');
            if (Array.isArray(raw)) rawOraciones = raw;
          } catch (e) {
            console.error('[HANZAI] JSON parse ERROR:', (e as Error).message);
            console.error('[HANZAI] cleaned (primeros 500):', cleaned.slice(0, 500));
          }

          for (const item of rawOraciones) {
            const result = OracionSchema.safeParse(item);
            if (result.success) {
              oraciones.push(result.data);
              setData((prev) => ({ ...prev, oraciones: [...oraciones] }));
            } else {
              console.warn('[HANZAI] oración inválida:', result.error.issues);
            }
          }
        }

        console.log('[HANZAI] oraciones válidas:', oraciones.length);

        if (oraciones.length > 0) {
          const full: Partial<LessonData> = { bases: basesParsed.bases, oraciones };
          const validated = validateLesson(full);
          if (validated.ok) cacheLesson(query, validated.data);
        }

        setStatus('done');
        console.log('[HANZAI] estado -> done');
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          console.log('[HANZAI] abortado');
          return;
        }
        console.error('[HANZAI] error general:', (err as Error).message);
        setError((err as Error).message);
        setStatus('error');
      }
    })();

    return () => controller.abort();
  }, [query, apiKey, model, cacheLesson, getCachedLesson]);

  return { data, status, error, basesStream };
}
