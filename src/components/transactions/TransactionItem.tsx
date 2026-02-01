import { formatCurrency, formatDate } from '@/data/dummyData';
import CategoryBadge from '@/components/ui/CategoryBadge';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TransactionItemProps {
  date: string;
  title: string;
  subtitle: string;
  amount: number;
  badge: string;
  type: 'income' | 'expense';
  onClick: () => void;
}

const TransactionItem = ({
  date,
  title,
  subtitle,
  amount,
  badge,
  type,
  onClick,
}: TransactionItemProps) => {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-xl border border-border bg-card p-4 text-left transition-all hover:bg-accent/50 hover:shadow-sm active:scale-[0.99] animate-fade-in"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <CategoryBadge category={badge} />
            <span className="text-xs text-muted-foreground">{formatDate(date)}</span>
          </div>
          <p className="font-medium text-foreground truncate">{title}</p>
          <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            className={cn(
              'text-base font-semibold',
              type === 'income' ? 'text-income' : 'text-expense'
            )}
          >
            {type === 'income' ? '+' : '-'}
            {formatCurrency(amount)}
          </span>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </button>
  );
};

export default TransactionItem;
