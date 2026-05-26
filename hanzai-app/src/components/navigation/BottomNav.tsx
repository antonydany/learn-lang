import { BookOpen, History } from 'lucide-react';
import { cn } from '@/lib/cn';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'learn',   label: 'Aprender', icon: BookOpen },
  { id: 'history', label: 'Historial', icon: History },
];

interface BottomNavProps {
  active: string;
  onChange: (id: string) => void;
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className={cn(
      'fixed bottom-0 inset-x-0 z-[var(--z-sticky)]',
      'bg-[var(--color-bg-surface)]/90 backdrop-blur-xl',
      'border-t border-[var(--color-border)]',
      'pb-[env(safe-area-inset-bottom)]',
    )}>
      <div className="flex items-center justify-around h-14 px-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={cn(
                'flex flex-col items-center gap-0.5 min-w-[56px] py-1',
                'transition-all duration-[var(--duration-fast)]',
                'rounded-[var(--radius-lg)]',
                isActive
                  ? 'text-[var(--color-accent)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
              )}
              aria-current={isActive ? 'page' : undefined}
              aria-label={label}
            >
              <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              <span className={cn(
                'text-[10px] font-medium tracking-wide',
                isActive ? 'opacity-100' : 'opacity-70',
              )}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
