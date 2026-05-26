import * as RadixTooltip from '@radix-ui/react-tooltip';
import { cn } from '@/lib/cn';

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
}

export function Tooltip({ content, children, side = 'top', delay = 400 }: TooltipProps) {
  return (
    <RadixTooltip.Provider delayDuration={delay}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side={side}
            sideOffset={6}
            className={cn(
              'z-[var(--z-tooltip)] px-2.5 py-1.5',
              'bg-[var(--color-bg-elevated)] border border-[var(--color-border)]',
              'text-[var(--text-sm)] text-[var(--color-text-primary)]',
              'rounded-[var(--radius-md)] shadow-[var(--shadow-md)]',
              'animate-in fade-in-0 zoom-in-95',
              'data-[state=closed]:animate-out data-[state=closed]:fade-out-0',
            )}
          >
            {content}
            <RadixTooltip.Arrow className="fill-[var(--color-bg-elevated)]" />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
