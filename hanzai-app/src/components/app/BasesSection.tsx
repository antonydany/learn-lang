import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/cn';

interface BasesSectionProps {
  content: string;
  className?: string;
}

export function BasesSection({ content, className }: BasesSectionProps) {
  return (
    <div className={cn(
      'p-4 rounded-[var(--radius-xl)]',
      'bg-[var(--color-gold-subtle)] border border-[var(--color-gold)]/20',
      className,
    )}>
      <div className="flex items-center gap-2 mb-3">
        <BookOpen size={14} className="text-[var(--color-gold)]" />
        <h2 className="text-[var(--text-sm)] font-semibold text-[var(--color-gold)] uppercase tracking-widest">
          Bases
        </h2>
      </div>
      <div
        className={cn(
          'text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed',
          'whitespace-pre-wrap',
          '[&_.hanzi]:font-["Noto_Sans_SC_Variable"] [&_.hanzi]:text-[var(--color-text-primary)] [&_.hanzi]:text-[var(--text-md)]',
          '[&_.pinyin]:text-[var(--color-gold)] [&_.pinyin]:font-medium',
        )}
      >
        {content}
      </div>
    </div>
  );
}
