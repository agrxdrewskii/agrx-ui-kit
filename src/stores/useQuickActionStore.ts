// src/stores/useQuickActionStore.ts
// Controls the quick-action sheet triggered by the center FAB in the tab bar

import { create } from 'zustand';

interface QuickActionState {
  isOpen: boolean;
}

interface QuickActionActions {
  open: () => void;
  close: () => void;
  toggle: () => void;
}

type QuickActionStore = QuickActionState & QuickActionActions;

export const useQuickActionStore = create<QuickActionStore>()((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
}));
