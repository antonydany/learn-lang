import { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';
import { buildRequestBodyBases, buildRequestBodySingleOracion } from '@/lib/api';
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
  return content && typeof content === 'string' ? content : null;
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

        // Fetch oraciones — 1 petición individual por oración
        const oraciones: LessonData['oraciones'] = [];
        const TOTAL = 5;

        for (let i = 0; i < TOTAL; i++) {
          const existing = oraciones.map((o) => o.frase);
          const body = buildRequestBodySingleOracion(query, model, existing);

          const res = await fetch(API_BASE, {
            method: 'POST',
            headers: headers(apiKey),
            body: JSON.stringify(body),
            signal: controller.signal,
          });

          if (!res.ok) throw new Error(`Error al obtener oración ${i + 1}`);

          const json = await res.json();
          const content = extractContent(json);
          if (!content) continue;

          const cleaned = stripCodeBlocks(content);

          let parsed: Record<string, unknown>;
          try {
            parsed = JSON.parse(cleaned);
          } catch {
            continue;
          }

          const item = (parsed as any)?.oraciones?.[0];
          if (!item) continue;

          const result = OracionSchema.safeParse(item);
          if (result.success) {
            oraciones.push(result.data);
            setData((prev) => ({ ...prev, oraciones: [...oraciones] }));
          }
        }

        if (oraciones.length > 0) {
          const full: Partial<LessonData> = { bases: basesParsed.bases, oraciones };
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
