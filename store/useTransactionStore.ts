import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction } from '@/types';
import { mockTransactions } from '@/lib/mock-data';

interface TransactionStore {
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, updates: Partial<Transaction>) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;
  deleteTransactions: (ids: string[]) => void;
}

export const useTransactionStore = create<TransactionStore>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      addTransaction: (t) => set((s) => ({
        transactions: [{ ...t, id: crypto.randomUUID() }, ...s.transactions]
      })),
      editTransaction: (id, updates) => set((s) => ({
        transactions: s.transactions.map(t => t.id === id ? { ...t, ...updates } : t)
      })),
      updateTransaction: (t) => set((s) => ({
        transactions: s.transactions.map(tx => tx.id === t.id ? t : tx)
      })),
      deleteTransaction: (id) => set((s) => ({
        transactions: s.transactions.filter(t => t.id !== id)
      })),
      deleteTransactions: (ids) => set((s) => ({
        transactions: s.transactions.filter(t => !ids.includes(t.id))
      })),
    }),
    { name: 'transactions' }
  )
);
