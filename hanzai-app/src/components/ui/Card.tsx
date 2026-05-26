import { cn } from '@/lib/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, interactive, onClick }: CardProps) {
  const Comp = interactive ? 'button' : 'div';
  return (
    <Comp
      onClick={onClick}
      className={cn(
        'bg-[var(--color-bg-surface)] border border-[var(--color-border)]',
        'rounded-[var(--radius-xl)] overflow-hidden',
        interactive && [
          'cursor-pointer text-left',
          'hover:border-[var(--color-border-strong)]',
          'hover:shadow-[var(--shadow-md)]',
          'active:scale-[0.99]',
          'transition-all duration-[var(--duration-fast)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
        ],
        className,
      )}
    >
      {children}
    </Comp>
  );
}
