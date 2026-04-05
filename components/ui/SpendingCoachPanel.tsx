'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, X, RefreshCw } from 'lucide-react';
import { useTransactionStore } from '@/store/useTransactionStore';
import { useUIStore } from '@/store/useUIStore';
import { generateCoachInsights, CoachInsight } from '@/lib/spending-coach';

export function SpendingCoachPanel() {
  const { transactions } = useTransactionStore();
  const { spendingCoachOpen, closeSpendingCoach, toggleSpendingCoach } = useUIStore();
  const [insights, setInsights] = useState<CoachInsight[]>([]);
  const [loading, setLoading] = useState(false);
  const [typedText, setTypedText] = useState<Record<number, string>>({});

  const refreshInsights = () => {
    setLoading(true);
    setTimeout(() => {
      const newInsights = generateCoachInsights(transactions);
      setInsights(newInsights);
      setTypedText({});
      setLoading(false);
      
      newInsights.forEach((insight, index) => {
        let charIndex = 0;
        const interval = setInterval(() => {
          if (charIndex <= insight.body.length) {
            setTypedText(prev => ({
              ...prev,
              [index]: insight.body.slice(0, charIndex)
            }));
            charIndex += 2;
          } else {
            clearInterval(interval);
          }
        }, 15);
      });
    }, 500);
  };

  useEffect(() => {
    if (spendingCoachOpen && transactions.length > 0) {
      refreshInsights();
    }
  }, [spendingCoachOpen, transactions]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'warning': return 'border-l-red-500';
      case 'success': return 'border-l-emerald-500';
      case 'tip': return 'border-l-amber-500';
      case 'prediction': return 'border-l-purple-500';
      default: return 'border-l-white/20';
    }
  };

  return (
    <AnimatePresence>
      {spendingCoachOpen && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed right-0 top-0 h-full w-90 glass-card z-40 flex flex-col"
          style={{ maxWidth: '360px' }}
        >
          <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-[var(--accent-purple)]" />
              <span className="font-semibold">Spending Coach</span>
            </div>
            <button
              onClick={closeSpendingCoach}
              className="p-1 hover:bg-white/10 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin text-[var(--accent-purple)]" />
              </div>
            ) : insights.length === 0 ? (
              <p className="text-white/50 text-center py-8">No insights available</p>
            ) : (
              insights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass-card p-3 border-l-4 ${getTypeColor(insight.type)}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{insight.icon}</span>
                    <span className="font-medium text-sm">{insight.title}</span>
                  </div>
                  <p className="text-sm text-white/70">
                    {typedText[index] || insight.body}
                  </p>
                </motion.div>
              ))
            )}
          </div>

          <div className="p-4 border-t border-[var(--glass-border)]">
            <button
              onClick={refreshInsights}
              disabled={loading}
              className="w-full py-2 px-4 glass-button flex items-center justify-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh insights
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}