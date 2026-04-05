'use client';

import { useState, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTransactionStore } from '@/store/useTransactionStore';
import { useFilterStore } from '@/store/useFilterStore';
import { useRoleStore } from '@/store/useRoleStore';
import { useUIStore } from '@/store/useUIStore';
import { useUndoStore } from '@/store/useUndoStore';
import { can } from '@/lib/permissions';
import { categoryConfig } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Category, Transaction } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { Search, Edit2, Trash2, Plus, GripVertical, Check } from 'lucide-react';

const categories: (Category | 'All')[] = [
  'All', 'Food & Dining', 'Transport', 'Shopping', 'Entertainment', 'Healthcare', 'Housing', 'Utilities', 'Salary', 'Freelance', 'Investment'
];

const categoryOptions: Category[] = [
  'Food & Dining', 'Transport', 'Shopping', 'Entertainment', 'Healthcare', 'Housing', 'Utilities', 'Salary', 'Freelance', 'Investment'
];

interface InlineEditState {
  description: string;
  amount: string;
  category: Category;
}

export function TransactionTable() {
  const transactions = useTransactionStore((s) => s.transactions);
  const { search, category, type, sortBy, sortDir, setSearch, setCategory, setType, setSortBy, setSortDir } = useFilterStore();
  const role = useRoleStore((s) => s.role);
  const { openModal, addToast } = useUIStore();
  const { pushAction } = useUndoStore();
  
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editState, setEditState] = useState<InlineEditState>({ description: '', amount: '', category: 'Food & Dining' });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showBulkBar, setShowBulkBar] = useState(false);

  const canEdit = can(role, 'canEdit');
  const canDelete = can(role, 'canDelete');

  const filtered = useMemo(() => {
    let result = [...transactions];
    
    if (search) {
      const lower = search.toLowerCase();
      result = result.filter(t => 
        t.description.toLowerCase().includes(lower) || 
        t.merchant?.toLowerCase().includes(lower) ||
        t.category.toLowerCase().includes(lower)
      );
    }
    
    if (category !== 'All') {
      result = result.filter(t => t.category === category);
    }
    
    if (type !== 'all') {
      result = result.filter(t => t.type === type);
    }
    
    result.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'date') {
        cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'amount') {
        cmp = a.amount - b.amount;
      } else if (sortBy === 'category') {
        cmp = a.category.localeCompare(b.category);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    
    return result;
  }, [transactions, search, category, type, sortBy, sortDir]);

  const handleSort = (col: 'date' | 'amount' | 'category') => {
    if (sortBy === col) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortDir('desc');
    }
  };

  const handleRowClick = (e: React.MouseEvent, id: string) => {
    if (e.shiftKey || e.ctrlKey || e.metaKey) {
      setSelectedIds(prev => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
        setShowBulkBar(newSet.size > 0);
        return newSet;
      });
    }
  };

  const handleDoubleClick = (t: Transaction) => {
    if (!canEdit) return;
    setEditingId(t.id);
    setEditState({
      description: t.description,
      amount: t.amount.toString(),
      category: t.category,
    });
  };

  const saveInlineEdit = (t: Transaction) => {
    const amount = parseFloat(editState.amount);
    if (isNaN(amount) || amount <= 0) {
      addToast({ type: 'error', title: 'Invalid amount' });
      return;
    }

    const oldTransaction = { ...t };
    const updatedTransaction = {
      ...t,
      description: editState.description,
      amount,
      category: editState.category,
    };

    useTransactionStore.getState().updateTransaction(updatedTransaction);
    pushAction({
      id: crypto.randomUUID(),
      type: 'update',
      transaction: updatedTransaction,
      previousState: oldTransaction,
    });

    setEditingId(null);
    addToast({ type: 'success', title: 'Transaction updated' });
  };

  const cancelInlineEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (t: Transaction) => {
    pushAction({
      id: crypto.randomUUID(),
      type: 'delete',
      transaction: t,
    });
    useTransactionStore.getState().deleteTransaction(t.id);
    addToast({ 
      type: 'warning', 
      title: 'Transaction deleted',
      action: { label: 'Undo', onClick: handleUndo }
    });
  };

  const handleUndo = () => {
    const action = useUndoStore.getState().popAction();
    if (action) {
      if (action.type === 'delete') {
        useTransactionStore.getState().addTransaction(action.transaction);
      } else if (action.type === 'add') {
        useTransactionStore.getState().deleteTransaction(action.transaction.id);
      } else if (action.type === 'update' && action.previousState) {
        useTransactionStore.getState().updateTransaction(action.previousState);
      }
      addToast({ type: 'success', title: 'Undo successful' });
    }
  };

  const handleBulkDelete = () => {
    selectedIds.forEach(id => {
      const t = transactions.find(tr => tr.id === id);
      if (t) {
        pushAction({
          id: crypto.randomUUID(),
          type: 'delete',
          transaction: t,
        });
      }
    });
    useTransactionStore.getState().deleteTransactions(Array.from(selectedIds));
    addToast({ type: 'success', title: `${selectedIds.size} transactions deleted` });
    setSelectedIds(new Set());
    setShowBulkBar(false);
  };

  const handleBulkExport = () => {
    const selected = transactions.filter(t => selectedIds.has(t.id));
    const csv = [
      ['Date', 'Description', 'Category', 'Amount', 'Type'].join(','),
      ...selected.map(t => [
        t.date,
        `"${t.description}"`,
        t.category,
        t.amount,
        t.type
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);

    addToast({ type: 'success', title: `${selected.length} transactions exported` });
    setSelectedIds(new Set());
    setShowBulkBar(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-[320px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-white placeholder-white/50 backdrop-blur-md focus:border-purple-500 focus:outline-none"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.slice(0, 9).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat as any)}
              className={`rounded-full px-3 py-1.5 text-sm transition-all ${
                category === cat
                  ? 'bg-white/20 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex rounded-xl bg-white/5 p-1">
          {(['all', 'expense', 'income'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-lg px-3 py-1.5 text-sm capitalize transition-all ${
                type === t ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="w-8 px-2 py-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === filtered.length && filtered.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedIds(new Set(filtered.map(t => t.id)));
                        setShowBulkBar(true);
                      } else {
                        setSelectedIds(new Set());
                        setShowBulkBar(false);
                      }
                    }}
                    className="rounded"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase text-white/50">Description</th>
                <th 
                  className="cursor-pointer px-4 py-3 text-left text-xs font-medium uppercase text-white/50 hover:text-white"
                  onClick={() => handleSort('category')}
                >
                  Category {sortBy === 'category' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="cursor-pointer px-4 py-3 text-left text-xs font-medium uppercase text-white/50 hover:text-white"
                  onClick={() => handleSort('date')}
                >
                  Date {sortBy === 'date' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="cursor-pointer px-4 py-3 text-right text-xs font-medium uppercase text-white/50 hover:text-white"
                  onClick={() => handleSort('amount')}
                >
                  Amount {sortBy === 'amount' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                {(canEdit || canDelete) && (
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase text-white/50">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-white/50">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filtered.map((t, i) => {
                    const config = categoryConfig[t.category];
                    const isEditing = editingId === t.id;
                    const isSelected = selectedIds.has(t.id);

                    return (
                      <motion.tr
                        key={t.id}
                        layout
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scaleY: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`group border-b border-white/5 bg-white/0 transition-colors hover:bg-white/5 cursor-pointer ${
                          isSelected ? 'bg-purple-500/10' : ''
                        }`}
                        onClick={(e) => handleRowClick(e, t.id)}
                        onDoubleClick={() => handleDoubleClick(t)}
                        onMouseEnter={() => setHoveredId(t.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        <td className="px-2 py-3">
                          <div className="flex items-center gap-2">
                            {role === 'admin' && (
                              <GripVertical className="w-4 h-4 text-white/30 cursor-grab" />
                            )}
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => {
                                setSelectedIds(prev => {
                                  const newSet = new Set(prev);
                                  if (newSet.has(t.id)) {
                                    newSet.delete(t.id);
                                  } else {
                                    newSet.add(t.id);
                                  }
                                  setShowBulkBar(newSet.size > 0);
                                  return newSet;
                                });
                              }}
                              className="rounded"
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editState.description}
                              onChange={(e) => setEditState(s => ({ ...s, description: e.target.value }))}
                              className="w-full bg-white/10 border border-purple-500 rounded px-2 py-1 text-white"
                              autoFocus
                              onClick={(e) => e.stopPropagation()}
                            />
                          ) : (
                            <div className="flex items-center gap-3">
                              <div
                                className="flex h-9 w-9 items-center justify-center rounded-full text-sm"
                                style={{ backgroundColor: `${config.color}20` }}
                              >
                                {config.icon}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-white">{t.description}</p>
                                <p className="text-xs text-white/50">{t.merchant}</p>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {isEditing ? (
                            <select
                              value={editState.category}
                              onChange={(e) => setEditState(s => ({ ...s, category: e.target.value as Category }))}
                              className="bg-white/10 border border-purple-500 rounded px-2 py-1 text-white text-sm"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {categoryOptions.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                              ))}
                            </select>
                          ) : (
                            <span
                              className="rounded-full px-2 py-1 text-xs font-medium"
                              style={{ 
                                backgroundColor: `${config.color}20`,
                                color: config.color
                              }}
                            >
                              {t.category}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-white/70">{formatDate(t.date)}</td>
                        <td className="px-4 py-3 text-right">
                          {isEditing ? (
                            <input
                              type="number"
                              value={editState.amount}
                              onChange={(e) => setEditState(s => ({ ...s, amount: e.target.value }))}
                              className="w-24 bg-white/10 border border-purple-500 rounded px-2 py-1 text-white text-right"
                              onClick={(e) => e.stopPropagation()}
                            />
                          ) : (
                            <span className={`text-sm font-medium ${
                              t.type === 'income' ? 'text-teal-400' : 'text-red-400'
                            }`}>
                              {t.type === 'income' ? '+' : '-'}
                              {formatCurrency(t.amount)}
                            </span>
                          )}
                        </td>
                        {(canEdit || canDelete) && (
                          <td className="px-4 py-3 text-right">
                            {isEditing ? (
                              <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                                <button
                                  onClick={() => saveInlineEdit(t)}
                                  className="rounded-lg p-1.5 text-emerald-400 hover:bg-emerald-500/20"
                                >
                                  <Check size={16} />
                                </button>
                                <button
                                  onClick={cancelInlineEdit}
                                  className="rounded-lg p-1.5 text-white/50 hover:bg-white/10"
                                >
                                  <X size={16} />
                                </button>
                              </div>
                            ) : (
                              <AnimatePresence>
                                {hoveredId === t.id && (
                                  <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex justify-end gap-1"
                                  >
                                    {canEdit && (
                                      <button
                                        onClick={(e) => { e.stopPropagation(); openModal('edit', t.id); }}
                                        className="rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
                                      >
                                        <Edit2 size={16} />
                                      </button>
                                    )}
                                    {canDelete && (
                                      <button
                                        onClick={(e) => { e.stopPropagation(); handleDelete(t); }}
                                        className="rounded-lg p-1.5 text-white/50 hover:bg-red-500/20 hover:text-red-400"
                                      >
                                        <Trash2 size={16} />
                                      </button>
                                    )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            )}
                          </td>
                        )}
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </GlassCard>

      <AnimatePresence>
        {showBulkBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 glass-card px-6 py-3 flex items-center gap-4 z-50"
          >
            <span className="text-sm font-medium">{selectedIds.size} selected</span>
            <div className="flex gap-2">
              <button
                onClick={handleBulkDelete}
                className="px-3 py-1.5 text-sm rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30"
              >
                Delete
              </button>
              <button
                onClick={handleBulkExport}
                className="px-3 py-1.5 text-sm rounded-lg bg-white/10 text-white/80 hover:bg-white/20"
              >
                Export
              </button>
            </div>
            <button
              onClick={() => { setSelectedIds(new Set()); setShowBulkBar(false); }}
              className="p-1 hover:bg-white/10 rounded"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { X } from 'lucide-react';