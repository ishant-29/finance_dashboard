'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTransactionStore } from '@/store/useTransactionStore';

interface HeatmapCell {
  day: number;
  month: number;
  amount: number;
  date: string;
}

export function SparklineHeatmap() {
  const transactions = useTransactionStore((s) => s.transactions);

  const heatmapData = useMemo(() => {
    const cells: HeatmapCell[] = [];
    const now = new Date();
    
    for (let month = 0; month < 12; month++) {
      for (let day = 0; day < 7; day++) {
        const monthDate = new Date(now.getFullYear(), month, day + 1);
        const monthTransactions = transactions.filter(t => {
          const tDate = new Date(t.date);
          return t.type === 'expense' && 
                 tDate.getMonth() === month && 
                 tDate.getFullYear() === now.getFullYear() &&
                 tDate.getDate() === day + 1;
        });
        
        const amount = monthTransactions.reduce((sum, t) => sum + t.amount, 0);
        cells.push({ day, month, amount, date: monthDate.toISOString() });
      }
    }
    
    return cells;
  }, [transactions]);

  const maxAmount = useMemo(() => Math.max(...heatmapData.map(c => c.amount), 1), [heatmapData]);

  const getColor = (amount: number) => {
    const intensity = amount / maxAmount;
    if (intensity === 0) return 'bg-emerald-500/10';
    if (intensity < 0.25) return 'bg-emerald-500/20';
    if (intensity < 0.5) return 'bg-emerald-500/40';
    if (intensity < 0.75) return 'bg-emerald-500/60';
    return 'bg-emerald-500/80';
  };

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-medium text-white/80 mb-3">Spending Heatmap</h3>
      <div className="flex gap-1">
        <div className="flex flex-col gap-1 text-xs text-white/40 mr-2">
          {dayLabels.map((label) => (
            <div key={label} className="h-3 flex items-center">{label}</div>
          ))}
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 12 }).map((_, monthIdx) => (
            <div key={monthIdx} className="flex flex-col gap-1">
              {Array.from({ length: 7 }).map((_, dayIdx) => {
                const cell = heatmapData.find(c => c.month === monthIdx && c.day === dayIdx);
                return (
                  <motion.div
                    key={`${monthIdx}-${dayIdx}`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (monthIdx * 7 + dayIdx) * 0.008 }}
                    className={`w-3 h-3 rounded-sm ${getColor(cell?.amount || 0)} cursor-pointer hover:ring-1 hover:ring-white/30`}
                    title={cell?.amount ? `₹${cell.amount.toLocaleString('en-IN')}` : 'No spending'}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 mt-3">
        <span className="text-xs text-white/40">Less</span>
        <div className="flex gap-1">
          {['bg-emerald-500/10', 'bg-emerald-500/20', 'bg-emerald-500/40', 'bg-emerald-500/60', 'bg-emerald-500/80'].map((c) => (
            <div key={c} className={`w-3 h-3 rounded-sm ${c}`} />
          ))}
        </div>
        <span className="text-xs text-white/40">More</span>
      </div>
    </div>
  );
}