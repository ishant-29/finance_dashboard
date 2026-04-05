import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category, TransactionType, Role } from '@/types';

interface FilterStore {
  search: string;
  category: Category | 'All';
  type: TransactionType | 'all';
  dateFrom: string | null;
  dateTo: string | null;
  sortBy: 'date' | 'amount' | 'category';
  sortDir: 'asc' | 'desc';
  setSearch: (v: string) => void;
  setCategory: (v: Category | 'All') => void;
  setType: (v: TransactionType | 'all') => void;
  setDateFrom: (v: string | null) => void;
  setDateTo: (v: string | null) => void;
  setSortBy: (v: 'date' | 'amount' | 'category') => void;
  setSortDir: (v: 'asc' | 'desc') => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      search: '',
      category: 'All',
      type: 'all',
      dateFrom: null,
      dateTo: null,
      sortBy: 'date',
      sortDir: 'desc',
      setSearch: (search) => set({ search }),
      setCategory: (category) => set({ category }),
      setType: (type) => set({ type }),
      setDateFrom: (dateFrom) => set({ dateFrom }),
      setDateTo: (dateTo) => set({ dateTo }),
      setSortBy: (sortBy) => set({ sortBy }),
      setSortDir: (sortDir) => set({ sortDir }),
      resetFilters: () => set({
        search: '',
        category: 'All',
        type: 'all',
        dateFrom: null,
        dateTo: null,
        sortBy: 'date',
        sortDir: 'desc',
      }),
    }),
    { name: 'filters' }
  )
);
