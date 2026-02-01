import { useState, useMemo } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import SearchInput from '@/components/ui/SearchInput';
import MonthFilter from '@/components/ui/MonthFilter';
import TransactionItem from '@/components/transactions/TransactionItem';
import IncomeDetailModal from '@/components/modals/IncomeDetailModal';
import { incomeData, Income, formatCurrency } from '@/data/dummyData';
import { ArrowDownCircle } from 'lucide-react';

const IncomePage = () => {
  const [search, setSearch] = useState('');
  const [monthFilter, setMonthFilter] = useState('all');
  const [selectedIncome, setSelectedIncome] = useState<Income | null>(null);

  const filteredData = useMemo(() => {
    return incomeData.filter((item) => {
      const matchesSearch =
        item.donorName.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      
      const matchesMonth =
        monthFilter === 'all' || item.date.startsWith(monthFilter);
      
      return matchesSearch && matchesMonth;
    });
  }, [search, monthFilter]);

  const totalFiltered = useMemo(() => {
    return filteredData.reduce((sum, item) => sum + item.amount, 0);
  }, [filteredData]);

  return (
    <PageLayout title="Uang Masuk">
      <div className="space-y-4">
        {/* Summary */}
        <div className="flex items-center justify-between rounded-xl border border-income/20 bg-income-muted p-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-income/10">
              <ArrowDownCircle className="h-5 w-5 text-income" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Ditampilkan</p>
              <p className="text-lg font-bold text-income">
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
              placeholder="Cari nama donatur atau keterangan..."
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
            filteredData.map((income) => (
              <TransactionItem
                key={income.id}
                date={income.date}
                title={income.donorName}
                subtitle={income.description}
                amount={income.amount}
                badge={income.method}
                type="income"
                onClick={() => setSelectedIncome(income)}
              />
            ))
          )}
        </div>
      </div>

      <IncomeDetailModal
        income={selectedIncome}
        open={!!selectedIncome}
        onClose={() => setSelectedIncome(null)}
      />
    </PageLayout>
  );
};

export default IncomePage;
