// src/stores/useModeStore.ts
// Zustand store for Simple/Advanced mode state
// NOTE: MMKV persistence removed — requires native rebuild (pod install) to work.
// Using plain zustand for now. Re-enable MMKV after running: npx expo prebuild --clean && npx expo run:ios

import { create } from 'zustand';

interface ModeState {
  mode: 'simple' | 'advanced';
}

interface ModeActions {
  setMode: (mode: ModeState['mode']) => void;
  toggleMode: () => void;
}

type ModeStore = ModeState & ModeActions;

export const useModeStore = create<ModeStore>()((set) => ({
  mode: 'simple', // Default to simple for new users (AC-1.3)
  setMode: (mode) => set({ mode }),
  toggleMode: () =>
    set((state) => ({
      mode: state.mode === 'simple' ? 'advanced' : 'simple',
    })),
}));
