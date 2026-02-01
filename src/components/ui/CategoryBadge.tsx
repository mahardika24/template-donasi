import { Badge } from './badge';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  category: string;
  variant?: 'default' | 'income' | 'expense';
}

const categoryColors: Record<string, string> = {
  'Transfer Bank': 'bg-blue-100 text-blue-700 hover:bg-blue-100',
  'E-Wallet': 'bg-purple-100 text-purple-700 hover:bg-purple-100',
  'Tunai': 'bg-amber-100 text-amber-700 hover:bg-amber-100',
  'Pembangunan': 'bg-orange-100 text-orange-700 hover:bg-orange-100',
  'Pendidikan': 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100',
  'Sosial': 'bg-pink-100 text-pink-700 hover:bg-pink-100',
  'Kesehatan': 'bg-red-100 text-red-700 hover:bg-red-100',
  'Operasional': 'bg-slate-100 text-slate-700 hover:bg-slate-100',
};

const CategoryBadge = ({ category }: CategoryBadgeProps) => {
  const colorClass = categoryColors[category] || 'bg-secondary text-secondary-foreground';
  
  return (
    <Badge variant="secondary" className={cn('text-xs font-medium', colorClass)}>
      {category}
    </Badge>
  );
};

export default CategoryBadge;
