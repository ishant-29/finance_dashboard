'use client';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useTransactionStore } from '@/store/useTransactionStore';
import { SummaryCard } from '@/components/dashboard/SummaryCard';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { AreaTrendChart } from '@/components/charts/AreaTrendChart';
import { SpendingDonut } from '@/components/charts/SpendingDonut';
import { GlassCard } from '@/components/ui/GlassCard';
import { monthlyData } from '@/lib/mock-data';

export default function Dashboard() {
  const transactions = useTransactionStore((s) => s.transactions);
  
  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    
    const currentTx = transactions.filter(t => new Date(t.date) >= currentMonth);
    const lastTx = transactions.filter(t => {
      const d = new Date(t.date);
      return d >= lastMonth && d < currentMonth;
    });
    
    const currentIncome = currentTx.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const currentExpenses = currentTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const lastIncome = lastTx.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const lastExpenses = lastTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    
    const incomeTrend = lastIncome > 0 ? ((currentIncome - lastIncome) / lastIncome) * 100 : 0;
    const expenseTrend = lastExpenses > 0 ? ((currentExpenses - lastExpenses) / lastExpenses) * 100 : 0;
    
    return {
      balance: currentIncome - currentExpenses,
      income: currentIncome,
      expenses: currentExpenses,
      incomeTrend,
      expenseTrend,
    };
  }, [transactions]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <h1 className="mb-1 text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-white/50">Welcome back! Here&apos;s your financial overview.</p>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SummaryCard
          label="Total Balance"
          value={stats.balance}
          trend={stats.incomeTrend - stats.expenseTrend}
          icon={Wallet}
          iconColor="#a78bfa"
        />
        <SummaryCard
          label="Income"
          value={stats.income}
          trend={stats.incomeTrend}
          icon={TrendingUp}
          iconColor="#2dd4bf"
        />
        <SummaryCard
          label="Expenses"
          value={stats.expenses}
          trend={stats.expenseTrend}
          icon={TrendingDown}
          iconColor="#f87171"
        />
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <GlassCard className="col-span-3 p-5">
          <h3 className="mb-4 text-lg font-semibold text-white">Balance Trend</h3>
          <AreaTrendChart data={monthlyData} />
        </GlassCard>
        
        <GlassCard className="col-span-2 p-5">
          <h3 className="mb-4 text-lg font-semibold text-white">Spending by Category</h3>
          <SpendingDonut />
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants}>
        <RecentTransactions />
      </motion.div>
    </motion.div>
  );
}
