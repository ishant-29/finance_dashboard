'use client';
import { motion } from 'framer-motion';
import { useRoleStore } from '@/store/useRoleStore';
import { can } from '@/lib/permissions';
import { TransactionTable } from '@/components/transactions/TransactionTable';
import { GlassButton } from '@/components/ui/GlassButton';
import { useUIStore } from '@/store/useUIStore';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion as motion婆 } from 'framer-motion';

export default function TransactionsPage() {
  const role = useRoleStore((s) => s.role);
  const { openModal } = useUIStore();
  const canAdd = can(role, 'canAdd');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-bold text-white">Transactions</h1>
          <p className="text-white/50">Manage your income and expenses</p>
        </div>
      </div>

      <TransactionTable />

      <AnimatePresence>
        {canAdd && (
          <motion婆.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 z-40"
          >
            <GlassButton
              onClick={() => openModal('add')}
              className="flex items-center gap-2 rounded-full px-6 py-3 shadow-lg"
            >
              <Plus size={20} />
              Add Transaction
            </GlassButton>
          </motion婆.div>
        )}
      </AnimatePresence>
    </div>
  );
}
