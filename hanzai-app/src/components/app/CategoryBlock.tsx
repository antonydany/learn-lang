import { cn } from '@/lib/cn';

interface CategoryBlockProps {
  label: string;
  hanzi: string;
  emoji: string;
  onClick: () => void;
  className?: string;
}

export function CategoryBlock({ label, hanzi, emoji, onClick, className }: CategoryBlockProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full flex flex-col gap-2 p-4',
        'bg-[var(--color-bg-surface)] border border-[var(--color-border)]',
        'rounded-[var(--radius-xl)] text-left',
        'hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-elevated)]',
        'active:scale-[0.97]',
        'transition-all duration-[var(--duration-fast)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
        className,
      )}
    >
      <span className="text-2xl">{emoji}</span>
      <div>
        <p className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] leading-tight">
          {label}
        </p>
        <p className="text-[var(--text-sm)] text-[var(--color-gold)] font-['Noto_Sans_SC_Variable'] mt-0.5">
          {hanzi}
        </p>
      </div>
    </button>
  );
}
