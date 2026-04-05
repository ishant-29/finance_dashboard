'use client';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTransactionStore } from '@/store/useTransactionStore';
import { generateInsights } from '@/lib/insights';
import { monthlyData } from '@/lib/mock-data';
import { InsightCard } from '@/components/insights/InsightCard';
import { MonthlyBarChart } from '@/components/charts/MonthlyBarChart';
import { CategoryStackedArea } from '@/components/charts/CategoryStackedArea';
import { SavingsRing } from '@/components/charts/SavingsRing';
import { GlassCard } from '@/components/ui/GlassCard';

export default function InsightsPage() {
  const transactions = useTransactionStore((s) => s.transactions);
  
  const insights = useMemo(() => generateInsights(transactions), [transactions]);

  const now = new Date();
  const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const currentTx = transactions.filter(t => new Date(t.date) >= currentMonth);
  
  const income = currentTx.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = currentTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  const categorySpending = useMemo(() => {
    const totals: Record<string, number> = {};
    currentTx.filter(t => t.type === 'expense').forEach(t => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });
    const sorted = Object.entries(totals).sort(([, a], [, b]) => b - a);
    return sorted.length > 0 ? sorted[0] : null;
  }, [currentTx]);

  const biggestTransaction = useMemo(() => {
    const expenses = currentTx.filter(t => t.type === 'expense');
    return expenses.length > 0 
      ? expenses.reduce((max, t) => t.amount > max.amount ? t : max, expenses[0])
      : null;
  }, [currentTx]);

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
        <h1 className="mb-1 text-2xl font-bold text-white">Insights</h1>
        <p className="text-white/50">Analytics and financial insights</p>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <GlassCard className="p-5">
          <h3 className="mb-3 text-sm text-white/50">Highest Spending Category</h3>
          {categorySpending ? (
            <>
              <div className="mb-2 text-2xl font-bold text-white">{categorySpending[0]}</div>
              <div className="text-lg text-white/70">₹{categorySpending[1].toLocaleString()}</div>
              <div className="mt-2 h-2 w-full rounded-full bg-white/10">
                <div 
                  className="h-2 rounded-full bg-orange-500" 
                  style={{ width: `${(categorySpending[1] / expenses) * 100}%` }}
                />
              </div>
            </>
          ) : (
            <p className="text-white/50">No data</p>
          )}
        </GlassCard>

        <GlassCard className="flex flex-col items-center justify-center p-5">
          <h3 className="mb-3 w-full text-left text-sm text-white/50">Savings Rate</h3>
          <SavingsRing />
        </GlassCard>

        <GlassCard className="p-5" tilt>
          <h3 className="mb-3 text-sm text-white/50">Biggest Transaction</h3>
          {biggestTransaction ? (
            <>
              <div className="mb-1 text-lg font-semibold text-white">{biggestTransaction.description}</div>
              <div className="mb-1 text-xl font-bold text-red-400">₹{biggestTransaction.amount.toLocaleString()}</div>
              <div className="text-sm text-white/50">{biggestTransaction.category}</div>
            </>
          ) : (
            <p className="text-white/50">No data</p>
          )}
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants}>
        <GlassCard className="p-5">
          <h3 className="mb-4 text-lg font-semibold text-white">Monthly Income vs Expenses</h3>
          <MonthlyBarChart data={monthlyData} />
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants}>
        <GlassCard className="p-5">
          <h3 className="mb-4 text-lg font-semibold text-white">Spending by Category</h3>
          <CategoryStackedArea data={monthlyData} />
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants}>
        <h3 className="mb-4 text-lg font-semibold text-white">AI Insights</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {insights.map((insight, i) => (
            <InsightCard
              key={insight.id}
              title={insight.title}
              description={insight.description}
              type={insight.type}
              icon={insight.icon}
              delay={i * 0.1}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
