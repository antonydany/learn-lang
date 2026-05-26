import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { Alternativa } from '@/types/lesson';

interface VariableChipProps {
  valorOriginal: string;
  alternativas: Alternativa[];
  onSelect: (alternative: Alternativa) => void;
  className?: string;
}

export function VariableChip({ valorOriginal, alternativas, onSelect, className }: VariableChipProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Alternativa | null>(null);

  const handleSelect = (alt: Alternativa) => {
    setSelected(alt);
    onSelect(alt);
    setOpen(false);
  };

  const displayValue = selected ? selected.valor : valorOriginal;

  return (
    <span className={cn('relative inline-block', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5',
          'rounded-[var(--radius-sm)]',
          'text-[var(--text-sm)] font-medium font-["Noto_Sans_SC_Variable"]',
          'border transition-all duration-[var(--duration-fast)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
          selected
            ? 'bg-[var(--color-jade-subtle)] border-[var(--color-jade)]/40 text-[var(--color-jade)]'
            : 'bg-[var(--color-accent-subtle)] border-[var(--color-accent)]/40 text-[var(--color-accent)]',
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {displayValue}
        <ChevronDown
          size={10}
          className={cn(
            'transition-transform duration-[var(--duration-fast)]',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0, 0, 0.2, 1] }}
            className={cn(
              'absolute bottom-full mb-2 left-0 z-[var(--z-dropdown)]',
              'min-w-[120px] p-1',
              'bg-[var(--color-bg-elevated)] border border-[var(--color-border)]',
              'rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)]',
            )}
            role="listbox"
          >
            <button
              type="button"
              onClick={() => { setSelected(null); onSelect({ valor: valorOriginal, representacion: valorOriginal }); setOpen(false); }}
              className={cn(
                'w-full flex items-center justify-between gap-3 px-3 py-2',
                'rounded-[var(--radius-md)] text-left',
                'text-[var(--text-sm)] text-[var(--color-text-muted)]',
                'hover:bg-[var(--color-bg-subtle)] transition-colors',
              )}
            >
              <span className="font-['Noto_Sans_SC_Variable']">{valorOriginal}</span>
              <span className="text-[var(--text-xs)] opacity-60">original</span>
            </button>

            <div className="h-px bg-[var(--color-border)] my-1" />

            {alternativas.map((alt) => (
              <button
                key={alt.valor}
                type="button"
                role="option"
                aria-selected={selected?.valor === alt.valor}
                onClick={() => handleSelect(alt)}
                className={cn(
                  'w-full flex items-center justify-between gap-3 px-3 py-2',
                  'rounded-[var(--radius-md)] text-left',
                  'text-[var(--text-sm)] transition-colors',
                  selected?.valor === alt.valor
                    ? 'bg-[var(--color-jade-subtle)] text-[var(--color-jade)]'
                    : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]',
                )}
              >
                <span className="font-['Noto_Sans_SC_Variable'] font-medium">{alt.valor}</span>
                <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{alt.representacion}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
