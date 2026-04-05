import { create } from 'zustand';
import { Toast } from '@/types';

interface UIStore {
  sidebarOpen: boolean;
  activeModal: 'add' | 'edit' | null;
  editingId: string | null;
  toasts: Toast[];
  commandPaletteOpen: boolean;
  spendingCoachOpen: boolean;
  toggleSidebar: () => void;
  openModal: (type: 'add' | 'edit', id?: string) => void;
  closeModal: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  toggleCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleSpendingCoach: () => void;
  closeSpendingCoach: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  activeModal: null,
  editingId: null,
  toasts: [],
  commandPaletteOpen: false,
  spendingCoachOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  openModal: (type, id) => set({ activeModal: type, editingId: id || null }),
  closeModal: () => set({ activeModal: null, editingId: null }),
  addToast: (toast) => set((s) => ({
    toasts: [...s.toasts, { ...toast, id: crypto.randomUUID() }]
  })),
  removeToast: (id) => set((s) => ({
    toasts: s.toasts.filter(t => t.id !== id)
  })),
  toggleCommandPalette: () => set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),
  toggleSpendingCoach: () => set((s) => ({ spendingCoachOpen: !s.spendingCoachOpen })),
  closeSpendingCoach: () => set({ spendingCoachOpen: false }),
}));
