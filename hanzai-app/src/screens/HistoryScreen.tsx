import { motion } from 'motion/react';
import { Clock, Trash2, Search, Database, Globe } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import type { HistoryItem } from '@/store/appStore';
import { useAppStore } from '@/store/appStore';

interface HistoryScreenProps {
  items: HistoryItem[];
  onSelect: (query: string) => void;
  onClear: () => void;
}

export function HistoryScreen({ items, onSelect, onClear }: HistoryScreenProps) {
  const removeFromHistory = useAppStore((s) => s.removeFromHistory);

  if (items.length === 0) {
    return (
      <div className="pt-14 pb-20">
        <EmptyState
          icon={<Clock size={24} />}
          title="Sin historial"
          description="Las lecciones que consultes aparecerán aquí"
        />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="flex items-center justify-between px-6 pt-6 pb-3">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-text-primary)]">
          Historial
        </h2>
        <Button variant="ghost" size="sm" onClick={onClear}>
          <Trash2 size={14} />
          Limpiar
        </Button>
      </div>

      <div className="px-6 space-y-2">
        {items.map((item, i) => (
          <div key={item.id} className="flex w-full items-center gap-3 p-3">
            <motion.button
              type="button"
              onClick={() => onSelect(item.query)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, duration: 0.2 }}
              className={cn(
                'flex-1 items-center gap-3',
                'bg-[var(--color-bg-surface)] border border-[var(--color-border)]',
                'rounded-[var(--radius-lg)] text-left',
                'hover:border-[var(--color-border-strong)]',
                'transition-all duration-[var(--duration-fast)]',
                'active:scale-[0.99]',
              )}
            >
              <div className={cn(
                'w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center flex-shrink-0',
                item.cached
                  ? 'bg-[var(--color-jade-subtle)] text-[var(--color-jade)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-text-muted)]',
              )}>
                {item.cached ? <Database size={14} /> : <Globe size={14} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[var(--text-sm)] font-medium text-[var(--color-text-primary)] truncate">
                  {item.query}
                </p>
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                  {item.cached ? 'En caché · ' : ''}
                  {new Date(item.timestamp).toLocaleString('es', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </motion.button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                removeFromHistory(item.id);
              }}
              className="p-1 text-[var(--color-text-muted)] hover:text-[var(--color-error)]"
            >
              <Trash2 size={14} />
              Eliminar
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
