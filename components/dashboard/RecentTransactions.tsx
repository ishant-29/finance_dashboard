'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTransactionStore } from '@/store/useTransactionStore';
import { categoryConfig } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { GlassCard } from '@/components/ui/GlassCard';

export function RecentTransactions() {
  const transactions = useTransactionStore((s) => s.transactions);
  const recent = transactions.slice(0, 5);

  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
        <Link
          href="/transactions"
          className="text-sm text-purple-400 hover:text-purple-300"
        >
          View all →
        </Link>
      </div>
      <div className="space-y-3">
        {recent.map((t, i) => {
          const config = categoryConfig[t.category];
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-lg"
                  style={{ backgroundColor: `${config.color}20` }}
                >
                  {config.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.description}</p>
                  <p className="text-xs text-white/50">{formatDate(t.date)}</p>
                </div>
              </div>
              <span
                className={cn(
                  'text-sm font-medium',
                  t.type === 'income' ? 'text-teal-400' : 'text-red-400'
                )}
              >
                {t.type === 'income' ? '+' : '-'}
                {formatCurrency(t.amount)}
              </span>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
