import { useState } from 'react';
import { AlertCircle, RefreshCw, Database, Plus, AlertTriangle } from 'lucide-react';
import { BasesSection } from '@/components/app/BasesSection';
import { SentenceCard } from '@/components/app/SentenceCard';
import { SentenceCardSkeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { useStreamingLesson } from '@/hooks/useStreamingLesson';
import { buildRequestBodyMoreOraciones } from '@/lib/api';
import { OracionSchema } from '@/types/lesson';
import { useAppStore } from '@/store/appStore';

interface LearningScreenProps {
  query: string;
  onNewSearch: () => void;
}

export function LearningScreen({ query, onNewSearch }: LearningScreenProps) {
  const { data, status, error, basesStream } = useStreamingLesson(query);
  const isCached = useAppStore((s) => query in s.lessonCache);
  const extraOracionesMap = useAppStore((s) => s.extraOraciones);
  const extraOraciones = extraOracionesMap[query] ?? [];
  const addExtraOraciones = useAppStore((s) => s.addExtraOraciones);

  const [generatingMore, setGeneratingMore] = useState(false);
  const [moreError, setMoreError] = useState<string | null>(null);

  const allOraciones = [...(data?.oraciones ?? []), ...extraOraciones];

  const handleGenerateMore = async () => {
    setGeneratingMore(true);
    setMoreError(null);

    const existingFrases = allOraciones.map((o) => o.frase);
    const { apiKey, model } = useAppStore.getState();

    if (!apiKey) {
      setMoreError('Configura tu API Key en Ajustes');
      setGeneratingMore(false);
      return;
    }

    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'HanzaiAI',
        },
        body: JSON.stringify(buildRequestBodyMoreOraciones(query, model, existingFrases, 5)),
      });

      if (!res.ok) throw new Error('Error al generar más oraciones');

      const rawJson = await res.json();
      const choice = rawJson.choices?.[0];
      const content = choice?.message?.content ?? null;

      console.log('[API Log]', {
        timestamp: Date.now(), query,
        model: rawJson.model,
        finish_reason: choice?.finish_reason,
        hasContent: !!content,
        contentLength: content?.length ?? 0,
      }, rawJson);

      if (!content) {
        throw new Error(
          choice?.finish_reason === 'length'
            ? 'El modelo agotó el límite de tokens. Intenta con un modelo que no sea de tipo "thinking".'
            : `Respuesta vacía (modelo: ${rawJson.model})`,
        );
      }

      const cleaned = content.replace(/^```(?:json)?\s*/gm, '').replace(/\s*```$/gm, '').trim();
      const parsed = JSON.parse(cleaned);
      if (!parsed?.oraciones?.length) throw new Error('No se generaron oraciones');

      const result = OracionSchema.array().safeParse(parsed.oraciones);
      if (!result.success) throw new Error('Formato de oraciones inválido');

      addExtraOraciones(query, result.data);
    } catch (err) {
      setMoreError((err as Error).message);
    } finally {
      setGeneratingMore(false);
    }
  };

  if (status === 'error') {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-6 text-center gap-4">
        <AlertCircle size={40} className="text-[var(--color-error)]" />
        <div>
          <h3 className="text-[var(--text-md)] font-semibold text-[var(--color-text-primary)]">
            Error al cargar la lección
          </h3>
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mt-1">
            {error}
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={onNewSearch}>
          <RefreshCw size={14} />
          Intentar de nuevo
        </Button>
      </div>
    );
  }

  const displayBases = data?.bases?.contenido ?? basesStream;

  return (
    <div className="pb-24">
      {isCached && status === 'done' && (
        <div className="px-6 pt-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-lg)] bg-[var(--color-jade-subtle)] border border-[var(--color-jade)]/20">
            <Database size={14} className="text-[var(--color-jade)]" />
            <span className="text-[var(--text-xs)] text-[var(--color-jade)] font-medium">
              Lección guardada localmente
            </span>
          </div>
        </div>
      )}

      {(status === 'streaming' || status === 'done') && displayBases && (
        <div className="px-6 pt-4">
          <BasesSection content={displayBases} />
        </div>
      )}

      {status === 'streaming' && !data?.oraciones?.length && (
        <div className="px-6 pt-4 space-y-3">
          {[1, 2, 3].map((i) => (
            <SentenceCardSkeleton key={i} />
          ))}
        </div>
      )}

      <div className="px-6 pt-4 space-y-3">
        {allOraciones.map((oracion, i) => (
          <SentenceCard key={`${oracion.frase}-${i}`} oracion={oracion} index={i} />
        ))}
      </div>

      {status === 'done' && allOraciones.length > 0 && (
        <div className="px-6 pt-4 flex flex-col items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            loading={generatingMore}
            disabled={generatingMore}
            onClick={handleGenerateMore}
          >
            {generatingMore ? (
              <>Generando...</>
            ) : (
              <><Plus size={14} /> Más ejemplos</>
            )}
          </Button>
          {moreError && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-lg)] bg-[var(--color-error-subtle)] border border-[var(--color-error)]/20">
              <AlertTriangle size={14} className="text-[var(--color-error)] shrink-0" />
              <span className="text-[var(--text-xs)] text-[var(--color-error)]">{moreError}</span>
            </div>
          )}
        </div>
      )}

      {status === 'streaming' && (
        <div className="flex justify-center py-6">
          <div className="flex items-center gap-2 text-[var(--text-sm)] text-[var(--color-text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            {!displayBases ? 'Preparando explicación...' : 'Generando oraciones...'}
          </div>
        </div>
      )}
    </div>
  );
}
