import { cn } from '@/lib/cn';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center text-center py-16 px-6 gap-4',
      className,
    )}>
      {icon && (
        <div className="w-14 h-14 rounded-[var(--radius-xl)] bg-[var(--color-bg-subtle)] flex items-center justify-center text-[var(--color-text-muted)]">
          {icon}
        </div>
      )}
      <div className="space-y-1">
        <h3 className="text-[var(--text-md)] font-semibold text-[var(--color-text-primary)]">{title}</h3>
        {description && (
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] max-w-xs">{description}</p>
        )}
      </div>
      {action && (
        <Button variant="secondary" size="sm" onClick={action.onClick}>{action.label}</Button>
      )}
    </div>
  );
}
