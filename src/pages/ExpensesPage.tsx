import { useState, useMemo } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import SearchInput from '@/components/ui/SearchInput';
import MonthFilter from '@/components/ui/MonthFilter';
import TransactionItem from '@/components/transactions/TransactionItem';
import ExpenseDetailModal from '@/components/modals/ExpenseDetailModal';
import { expenseData, Expense, formatCurrency } from '@/data/dummyData';
import { ArrowUpCircle } from 'lucide-react';

const ExpensesPage = () => {
  const [search, setSearch] = useState('');
  const [monthFilter, setMonthFilter] = useState('all');
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

  const filteredData = useMemo(() => {
    return expenseData.filter((item) => {
      const matchesSearch =
        item.item.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      
      const matchesMonth =
        monthFilter === 'all' || item.date.startsWith(monthFilter);
      
      return matchesSearch && matchesMonth;
    });
  }, [search, monthFilter]);

  const totalFiltered = useMemo(() => {
    return filteredData.reduce((sum, item) => sum + item.amount, 0);
  }, [filteredData]);

  return (
    <PageLayout title="Pengeluaran">
      <div className="space-y-4">
        {/* Summary */}
        <div className="flex items-center justify-between rounded-xl border border-expense/20 bg-expense-muted p-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-expense/10">
              <ArrowUpCircle className="h-5 w-5 text-expense" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Ditampilkan</p>
              <p className="text-lg font-bold text-expense">
                {formatCurrency(totalFiltered)}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {filteredData.length} transaksi
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 md:flex-row animate-fade-in">
          <div className="flex-1">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Cari item, kategori, atau keterangan..."
            />
          </div>
          <MonthFilter value={monthFilter} onChange={setMonthFilter} />
        </div>

        {/* Transaction List */}
        <div className="space-y-3">
          {filteredData.length === 0 ? (
            <div className="rounded-xl border bg-card p-8 text-center">
              <p className="text-muted-foreground">Tidak ada data ditemukan</p>
            </div>
          ) : (
            filteredData.map((expense) => (
              <TransactionItem
                key={expense.id}
                date={expense.date}
                title={expense.item}
                subtitle={`${expense.personInCharge} • ${expense.description}`}
                amount={expense.amount}
                badge={expense.category}
                type="expense"
                onClick={() => setSelectedExpense(expense)}
              />
            ))
          )}
        </div>
      </div>

      <ExpenseDetailModal
        expense={selectedExpense}
        open={!!selectedExpense}
        onClose={() => setSelectedExpense(null)}
      />
    </PageLayout>
  );
};

export default ExpensesPage;
