import { cn } from '@/lib/cn';
import { X } from 'lucide-react';

interface ChipProps {
  label: string;
  selected?: boolean;
  removable?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}

export function Chip({ label, selected, removable, onClick, onRemove, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5',
        'h-7 px-3 rounded-[var(--radius-full)]',
        'text-[var(--text-sm)] font-medium',
        'border transition-all duration-[var(--duration-fast)]',
        'focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] outline-none',
        selected
          ? 'bg-[var(--color-accent-subtle)] border-[var(--color-accent)]/40 text-[var(--color-accent)]'
          : 'bg-[var(--color-bg-subtle)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]',
        className,
      )}
    >
      {label}
      {removable && (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => { e.stopPropagation(); onRemove?.(); }}
          className="ml-0.5 opacity-60 hover:opacity-100 transition-opacity"
        >
          <X size={11} />
        </span>
      )}
    </button>
  );
}
