import { AlertCircle, RefreshCw, Database } from 'lucide-react';
import { BasesSection } from '@/components/app/BasesSection';
import { SentenceCard } from '@/components/app/SentenceCard';
import { SentenceCardSkeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { useStreamingLesson } from '@/hooks/useStreamingLesson';
import { useAppStore } from '@/store/appStore';

interface LearningScreenProps {
  query: string;
  onNewSearch: () => void;
}

export function LearningScreen({ query, onNewSearch }: LearningScreenProps) {
  const { data, status, error, basesStream } = useStreamingLesson(query);
  const isCached = useAppStore((s) => query in s.lessonCache);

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
        {data?.oraciones?.map((oracion, i) => (
          <SentenceCard key={`${oracion.frase}-${i}`} oracion={oracion} index={i} />
        ))}
      </div>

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
