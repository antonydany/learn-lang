import { useState, useCallback, useMemo } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/cn';
import { VariableChip } from './VariableChip';
import { DesgloseLine } from './DesgloseLine';
import type { Oracion, Alternativa } from '@/types/lesson';

interface SentenceCardProps {
  oracion: Oracion;
  index: number;
}

function getOriginalWordPinyin(oracion: Oracion, valorOriginal: string): string | null {
  const seg = oracion.desglose.find((s) => s.segmento === valorOriginal);
  return seg?.pinyin ?? null;
}

function replacePinyin(sentencePinyin: string, originalPinyin: string, newPinyin: string): string {
  return sentencePinyin.replace(originalPinyin, newPinyin);
}

function buildActiveDesglose(
  oracion: Oracion,
  selectedVars: Record<number, Alternativa>,
): Oracion['desglose'] {
  return oracion.desglose.map((seg) => {
    for (const ev of oracion.elementos_variables) {
      if (seg.segmento === ev.valor_original) {
        const sel = selectedVars[ev.posicion];
        if (sel && sel.valor !== ev.valor_original) {
          return {
            segmento: sel.valor,
            pinyin: sel.pinyin ?? seg.pinyin,
            significado: sel.significado ?? seg.significado,
          };
        }
      }
    }
    return seg;
  });
}

export function SentenceCard({ oracion, index }: SentenceCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedVars, setSelectedVars] = useState<Record<number, Alternativa>>({});

  const activePinyin = useMemo(() => {
    let pinyin = oracion.pinyin;
    for (const ev of oracion.elementos_variables) {
      const sel = selectedVars[ev.posicion];
      if (sel && sel.valor !== ev.valor_original && sel.pinyin) {
        const origPinyin = getOriginalWordPinyin(oracion, ev.valor_original);
        if (origPinyin) {
          pinyin = replacePinyin(pinyin, origPinyin, sel.pinyin);
        }
      }
    }
    return pinyin;
  }, [oracion, selectedVars]);

  const hasPinyinOverride = useMemo(
    () => Object.values(selectedVars).some((s) => s?.pinyin && s.valor),
    [selectedVars],
  );

  const activeTraduccion = useMemo(() => {
    let hasOverride = false;
    let result = oracion.traduccion ?? '';
    for (const ev of oracion.elementos_variables) {
      const sel = selectedVars[ev.posicion];
      if (sel && sel.valor !== ev.valor_original && sel.traduccion) {
        result = sel.traduccion;
        hasOverride = true;
      }
    }
    return hasOverride ? result : oracion.traduccion;
  }, [oracion, selectedVars]);

  const activeDesglose = useMemo(
    () => buildActiveDesglose(oracion, selectedVars),
    [oracion, selectedVars],
  );

  const renderFrase = useCallback(() => {
    if (!oracion.elementos_variables?.length) {
      return <span className="font-['Noto_Sans_SC_Variable']">{oracion.frase}</span>;
    }

    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    const sortedVars = [...oracion.elementos_variables].sort((a, b) => a.posicion - b.posicion);

    sortedVars.forEach((el, vi) => {
      const varIndex = oracion.frase.indexOf(el.valor_original, lastIndex);
      const textBefore = oracion.frase.slice(lastIndex, varIndex);

      if (textBefore) {
        parts.push(
          <span key={`text-${vi}`} className="font-['Noto_Sans_SC_Variable']">{textBefore}</span>
        );
      }

      parts.push(
        <VariableChip
          key={`var-${vi}`}
          valorOriginal={el.valor_original}
          alternativas={el.alternativas}
          onSelect={(alt) => setSelectedVars((prev) => ({ ...prev, [el.posicion]: alt }))}
        />
      );

      lastIndex = varIndex + el.valor_original.length;
    });

    const remaining = oracion.frase.slice(lastIndex);
    if (remaining) {
      parts.push(<span key="text-end" className="font-['Noto_Sans_SC_Variable']">{remaining}</span>);
    }

    return parts;
  }, [oracion, selectedVars]);

  const displayPinyin = hasPinyinOverride ? activePinyin : oracion.pinyin;

  return (
    <div className={cn(
      'rounded-[var(--radius-xl)] border',
      'bg-[var(--color-bg-surface)] border-[var(--color-border)]',
      'transition-all duration-[var(--duration-normal)]',
      expanded && 'border-[var(--color-border-strong)]',
    )}>
      <div className="flex items-center gap-2 px-4 pt-3 pb-1">
        <span className="text-[var(--text-xs)] text-[var(--color-text-muted)] tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="px-4 pb-2">
        <div className="text-[var(--text-hanzi-md)] leading-snug flex flex-wrap items-baseline gap-0.5">
          {renderFrase()}
        </div>
      </div>

      <div className="px-4 pb-3">
        <p className="text-[var(--text-sm)] text-[var(--color-gold)] font-medium tracking-wide">
          {displayPinyin}
        </p>
      </div>

      {activeTraduccion && (
        <div className="px-4 pb-3">
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed italic">
            {activeTraduccion}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={cn(
          'w-full flex items-center justify-between px-4 py-2.5',
          'border-t border-[var(--color-border)]',
          'text-[var(--text-xs)] text-[var(--color-text-muted)]',
          'hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-secondary)]',
          'transition-colors duration-[var(--duration-fast)]',
        )}
        aria-expanded={expanded}
      >
        <span className="flex items-center gap-1.5 uppercase tracking-widest">
          <Info size={11} />
          {expanded ? 'Ocultar desglose' : 'Ver desglose'}
        </span>
        <ChevronDown
          size={13}
          className={cn('transition-transform duration-[var(--duration-normal)]', expanded && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4">
              <DesgloseLine segments={activeDesglose} />

              {oracion.justificacion && (
                <div className="p-3 rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
                  <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-widest mb-1.5">
                    Contexto
                  </p>
                  <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed">
                    {oracion.justificacion}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
