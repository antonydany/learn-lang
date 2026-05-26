import { ArrowLeft, Settings } from 'lucide-react';
import { cn } from '@/lib/cn';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  onSettings?: () => void;
  actions?: React.ReactNode;
  className?: string;
}

export function Header({ title, subtitle, showBack, onBack, onSettings, actions, className }: HeaderProps) {
  return (
    <header className={cn(
      'flex items-center gap-3 px-5 h-14',
      'bg-[var(--color-bg-base)]/80 backdrop-blur-md',
      'border-b border-[var(--color-border)]',
      'sticky top-0 z-[var(--z-sticky)]',
      className,
    )}>
      {showBack && (
        <button
          type="button"
          onClick={onBack}
          className={cn(
            'w-8 h-8 -ml-1 rounded-[var(--radius-md)] flex items-center justify-center',
            'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
            'hover:bg-[var(--color-bg-subtle)]',
            'transition-colors duration-[var(--duration-fast)]',
          )}
          aria-label="Volver"
        >
          <ArrowLeft size={18} />
        </button>
      )}
      <div className="flex-1 min-w-0">
        {title && (
          <h1 className={cn(
            'text-[var(--text-md)] font-semibold text-[var(--color-text-primary)]',
            'truncate leading-tight',
          )}>
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] truncate">
            {subtitle}
          </p>
        )}
      </div>
      {onSettings && (
        <button
          type="button"
          onClick={onSettings}
          className={cn(
            'w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center',
            'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
            'hover:bg-[var(--color-bg-subtle)]',
            'transition-colors duration-[var(--duration-fast)]',
          )}
          aria-label="Ajustes"
        >
          <Settings size={18} />
        </button>
      )}
      {actions && <div className="flex items-center gap-1">{actions}</div>}
    </header>
  );
}
