'use client';

import { motion } from 'framer-motion';

interface BudgetGaugeProps {
  category: string;
  spent: number;
  budget: number;
  icon: string;
}

export function BudgetGauge({ category, spent, budget, icon }: BudgetGaugeProps) {
  const percent = Math.min(100, (spent / budget) * 100);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percent / 100) * circumference;
  
  const getColor = () => {
    if (percent >= 90) return '#ef4444';
    if (percent >= 70) return '#f59e0b';
    return '#10b981';
  };

  const color = getColor();
  const isOverBudget = percent >= 90;

  return (
    <div className="glass-card p-4 flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="transform -rotate-90">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{
              filter: isOverBudget ? `drop-shadow(0 0 8px ${color})` : 'none',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl">{icon}</span>
        </div>
      </div>
      <div className="mt-2 text-center">
        <div className="text-sm font-medium text-white/80">{category}</div>
        <div className="text-xs text-white/50">
          ₹{spent.toLocaleString('en-IN')} / ₹{budget.toLocaleString('en-IN')}
        </div>
        <div className="text-xs font-medium" style={{ color }}>
          {percent.toFixed(0)}%
        </div>
      </div>
      {isOverBudget && (
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"
        />
      )}
    </div>
  );
}