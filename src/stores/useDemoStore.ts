// src/stores/useDemoStore.ts
// Zustand store for Demo Mode state (PRD 09)

import { create } from 'zustand';

interface DemoState {
  /** Whether the app is in demo mode */
  isDemo: boolean;
  /** Virtual cash balance for paper trading */
  virtualBalance: number;
  /** Virtual P&L for the session */
  virtualPnl: number;
}

interface DemoActions {
  enableDemo: () => void;
  disableDemo: () => void;
  toggleDemo: () => void;
  setVirtualBalance: (balance: number) => void;
  addVirtualPnl: (amount: number) => void;
  resetDemo: () => void;
}

const INITIAL_VIRTUAL_BALANCE = 100_000;

export const useDemoStore = create<DemoState & DemoActions>()((set) => ({
  isDemo: false,
  virtualBalance: INITIAL_VIRTUAL_BALANCE,
  virtualPnl: 0,

  enableDemo: () => set({ isDemo: true }),
  disableDemo: () => set({ isDemo: false }),
  toggleDemo: () => set((s) => ({ isDemo: !s.isDemo })),

  setVirtualBalance: (balance) => set({ virtualBalance: balance }),
  addVirtualPnl: (amount) =>
    set((s) => ({
      virtualPnl: s.virtualPnl + amount,
      virtualBalance: s.virtualBalance + amount,
    })),
  resetDemo: () =>
    set({
      isDemo: false,
      virtualBalance: INITIAL_VIRTUAL_BALANCE,
      virtualPnl: 0,
    }),
}));
