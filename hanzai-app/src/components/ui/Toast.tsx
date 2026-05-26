import * as RadixToast from '@radix-ui/react-toast';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type?: ToastType;
  title: string;
  description?: string;
}

const icons = {
  success: <CheckCircle size={16} className="text-[var(--color-jade)]" />,
  error:   <AlertCircle size={16} className="text-[var(--color-error)]" />,
  info:    <Info        size={16} className="text-[var(--color-info)]" />,
};

export function Toast({ open, onOpenChange, type = 'info', title, description }: ToastProps) {
  return (
    <RadixToast.Provider swipeDirection="right">
      <RadixToast.Root
        open={open}
        onOpenChange={onOpenChange}
        className={cn(
          'fixed bottom-20 left-4 right-4 z-[var(--z-toast)]',
          'flex items-start gap-3 p-4',
          'bg-[var(--color-bg-elevated)] border border-[var(--color-border)]',
          'rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)]',
          'data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-4',
          'data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right',
          'transition-all duration-[var(--duration-normal)]',
        )}
      >
        <div className="mt-0.5 flex-shrink-0">{icons[type]}</div>
        <div className="flex-1 min-w-0">
          <RadixToast.Title className="text-[var(--text-sm)] font-semibold text-[var(--color-text-primary)]">
            {title}
          </RadixToast.Title>
          {description && (
            <RadixToast.Description className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mt-0.5">
              {description}
            </RadixToast.Description>
          )}
        </div>
        <RadixToast.Close className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
          <X size={14} />
        </RadixToast.Close>
      </RadixToast.Root>
      <RadixToast.Viewport />
    </RadixToast.Provider>
  );
}
