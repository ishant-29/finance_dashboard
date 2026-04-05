'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTransactionStore } from '@/store/useTransactionStore';

export function SavingsRing() {
  const transactions = useTransactionStore((s) => s.transactions);
  const [animatedPercent, setAnimatedPercent] = useState(0);
  
  const now = new Date();
  const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  
  const currentMonthTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d >= currentMonth;
  });
  
  const income = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedPercent(savingsRate), 300);
    return () => clearTimeout(timer);
  }, [savingsRate]);
  
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedPercent / 100) * circumference;
  
  const getColor = (rate: number) => {
    if (rate >= 20) return '#4ade80';
    if (rate >= 10) return '#fbbf24';
    return '#f87171';
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg width="180" height="180" className="rotate-[-90deg]">
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="12"
        />
        <motion.circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke={getColor(savingsRate)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <motion.span
          className="text-3xl font-bold text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {animatedPercent.toFixed(0)}%
        </motion.span>
        <span className="text-sm text-white/50">Savings Rate</span>
      </div>
    </div>
  );
}
