import PageLayout from '@/components/layout/PageLayout';
import SummaryCard from '@/components/ui/SummaryCard';
import { incomeData, expenseData, formatCurrency } from '@/data/dummyData';
import { Wallet, ArrowDownCircle, ArrowUpCircle, TrendingUp } from 'lucide-react';
import { useMemo } from 'react';

const Dashboard = () => {
  const totals = useMemo(() => {
    const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalIncome - totalExpense;
    
    return { totalIncome, totalExpense, balance };
  }, []);

  const recentTransactions = useMemo(() => {
    const allTransactions = [
      ...incomeData.map(item => ({ ...item, type: 'income' as const })),
      ...expenseData.map(item => ({ ...item, type: 'expense' as const })),
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return allTransactions.slice(0, 5);
  }, []);

  return (
    <PageLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center md:text-left animate-fade-in">
          <h1 className="text-2xl font-bold text-foreground">Transparansi Donasi</h1>
          <p className="text-muted-foreground">Laporan keuangan periode Januari 2025</p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <SummaryCard
            title="Total Uang Masuk"
            value={formatCurrency(totals.totalIncome)}
            icon={<ArrowDownCircle className="h-5 w-5" />}
            variant="income"
          />
          <SummaryCard
            title="Total Pengeluaran"
            value={formatCurrency(totals.totalExpense)}
            icon={<ArrowUpCircle className="h-5 w-5" />}
            variant="expense"
          />
          <SummaryCard
            title="Saldo Saat Ini"
            value={formatCurrency(totals.balance)}
            icon={<Wallet className="h-5 w-5" />}
          />
        </div>

        {/* Quick Stats */}
        <div className="rounded-xl border bg-card p-4 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
            <h2 className="font-semibold">Ringkasan Cepat</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="rounded-lg bg-muted/50 p-3">
              <p className="text-2xl font-bold text-foreground">{incomeData.length}</p>
              <p className="text-sm text-muted-foreground">Total Donasi</p>
            </div>
            <div className="rounded-lg bg-muted/50 p-3">
              <p className="text-2xl font-bold text-foreground">{expenseData.length}</p>
              <p className="text-sm text-muted-foreground">Total Pengeluaran</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border bg-card p-4 animate-slide-up">
          <h2 className="font-semibold mb-4">Aktivitas Terbaru</h2>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-lg bg-muted/30 p-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      transaction.type === 'income'
                        ? 'bg-income/10 text-income'
                        : 'bg-expense/10 text-expense'
                    }`}
                  >
                    {transaction.type === 'income' ? (
                      <ArrowDownCircle className="h-4 w-4" />
                    ) : (
                      <ArrowUpCircle className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      {transaction.type === 'income'
                        ? (transaction as typeof incomeData[0]).donorName
                        : (transaction as typeof expenseData[0]).item}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(transaction.date).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-semibold ${
                    transaction.type === 'income' ? 'text-income' : 'text-expense'
                  }`}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Dashboard;
