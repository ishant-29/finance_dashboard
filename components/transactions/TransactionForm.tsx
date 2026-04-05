'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTransactionStore } from '@/store/useTransactionStore';
import { useUIStore } from '@/store/useUIStore';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassButton } from '@/components/ui/GlassButton';
import { Transaction } from '@/types';
import { Category } from '@/types';
import { Check } from 'lucide-react';

const transactionSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  amount: z.number().min(1, 'Amount must be positive'),
  category: z.string(),
  type: z.enum(['income', 'expense']),
  date: z.string().min(1, 'Date is required'),
  merchant: z.string().optional(),
});

type TransactionFormData = z.infer<typeof transactionSchema>;

const categories: Category[] = [
  'Food & Dining', 'Transport', 'Shopping', 'Entertainment',
  'Healthcare', 'Housing', 'Utilities', 'Salary', 'Freelance', 'Investment'
];

export function TransactionForm() {
  const { activeModal, editingId, closeModal, addToast } = useUIStore();
  const { transactions, addTransaction, editTransaction } = useTransactionStore();
  
  const editing = editingId ? transactions.find(t => t.id === editingId) : null;
  
  const { register, handleSubmit, reset, watch, setValue } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      description: '',
      amount: 0,
      category: 'Food & Dining',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      merchant: '',
    },
  });

  const selectedType = watch('type');
  const selectedCategory = watch('category');

  useEffect(() => {
    if (editing) {
      reset({
        description: editing.description,
        amount: editing.amount,
        category: editing.category,
        type: editing.type,
        date: editing.date.split('T')[0],
        merchant: editing.merchant || '',
      });
    } else {
      reset({
        description: '',
        amount: 0,
        category: 'Food & Dining',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        merchant: '',
      });
    }
  }, [editing, reset]);

  const onSubmit = (data: TransactionFormData) => {
    const transactionData = {
      ...data,
      category: data.category as Transaction['category'],
    };
    if (activeModal === 'add') {
      addTransaction(transactionData);
      addToast({ type: 'success', message: 'Transaction added successfully!' });
    } else if (activeModal === 'edit' && editingId) {
      editTransaction(editingId, transactionData);
      addToast({ type: 'success', message: 'Transaction updated!' });
    }
    closeModal();
  };

  const isOpen = activeModal === 'add' || activeModal === 'edit';

  return (
    <GlassModal
      isOpen={isOpen}
      onClose={closeModal}
      title={activeModal === 'add' ? 'Add Transaction' : 'Edit Transaction'}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex rounded-xl bg-white/5 p-1">
          {(['expense', 'income'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setValue('type', t)}
              className={`flex-1 rounded-lg py-2 text-sm capitalize transition-all ${
                selectedType === t ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <GlassInput {...register('description')} placeholder="Description" />
        
        <GlassInput
          {...register('amount', { valueAsNumber: true })}
          type="number"
          placeholder="Amount"
        />
        
        <GlassInput {...register('date')} type="date" />
        
        <GlassInput {...register('merchant')} placeholder="Merchant (optional)" />

        <div>
          <label className="mb-2 block text-sm text-white/70">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setValue('category', cat)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-all ${
                  selectedCategory === cat
                    ? 'bg-purple-500/50 text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {selectedCategory === cat && <Check size={14} />}
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <GlassButton type="button" variant="secondary" onClick={closeModal} className="flex-1">
            Cancel
          </GlassButton>
          <GlassButton type="submit" className="flex-1">
            {activeModal === 'add' ? 'Add' : 'Save'}
          </GlassButton>
        </div>
      </form>
    </GlassModal>
  );
}
