import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SummaryCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  variant?: 'default' | 'income' | 'expense';
  className?: string;
}

const SummaryCard = ({ title, value, icon, variant = 'default', className }: SummaryCardProps) => {
  return (
    <div
      className={cn(
        'rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md animate-fade-in',
        variant === 'income' && 'border-income/20 bg-income-muted',
        variant === 'expense' && 'border-expense/20 bg-expense-muted',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p
            className={cn(
              'text-xl font-bold',
              variant === 'income' && 'text-income',
              variant === 'expense' && 'text-expense',
              variant === 'default' && 'text-foreground'
            )}
          >
            {value}
          </p>
        </div>
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full',
            variant === 'income' && 'bg-income/10 text-income',
            variant === 'expense' && 'bg-expense/10 text-expense',
            variant === 'default' && 'bg-primary/10 text-primary'
          )}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
