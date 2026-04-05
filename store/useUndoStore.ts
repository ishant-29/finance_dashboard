import { create } from 'zustand';
import { Transaction } from '@/types';

interface Action {
  id: string;
  type: 'delete' | 'add' | 'update';
  transaction: Transaction;
  previousState?: Transaction;
}

interface UndoStore {
  history: Action[];
  canUndo: boolean;
  pushAction: (action: Action) => void;
  popAction: () => Action | undefined;
  clearHistory: () => void;
}

export const useUndoStore = create<UndoStore>((set, get) => ({
  history: [],
  canUndo: false,
  pushAction: (action) => set((s) => ({
    history: [...s.history.slice(-9), action],
    canUndo: true,
  })),
  popAction: () => {
    const actions = get().history;
    const lastAction = actions[actions.length - 1];
    if (lastAction) {
      set((s) => ({
        history: s.history.slice(0, -1),
        canUndo: s.history.length > 1,
      }));
    }
    return lastAction;
  },
  clearHistory: () => set({ history: [], canUndo: false }),
}));