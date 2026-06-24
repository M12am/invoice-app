import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500',
        variant === 'default' && 'border-transparent bg-blue-600 text-white shadow',
        variant === 'secondary' && 'border-transparent bg-gray-100 text-gray-900',
        variant === 'destructive' && 'border-transparent bg-red-100 text-red-800 border-red-200',
        variant === 'success' && 'border-transparent bg-green-100 text-green-800 border-green-200',
        variant === 'warning' && 'border-transparent bg-amber-100 text-amber-800 border-amber-200',
        variant === 'outline' && 'text-gray-900 border-gray-300',
        className
      )}
      {...props}
    />
  );
}

export { Badge };
