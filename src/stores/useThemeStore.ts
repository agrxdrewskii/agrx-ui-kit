// src/stores/useThemeStore.ts
// Zustand store for theme management

import { create } from 'zustand';
import { UnistylesRuntime } from 'react-native-unistyles';

interface ThemeState {
  themeName: 'light' | 'dark' | 'oled';
}

interface ThemeActions {
  setTheme: (themeName: ThemeState['themeName']) => void;
}

export const useThemeStore = create<ThemeState & ThemeActions>()((set) => ({
  themeName: 'dark',
  setTheme: (themeName) => {
    set({ themeName });
    UnistylesRuntime.setTheme(themeName);
  },
}));
