// src/__tests__/stores/useThemeStore.test.ts

import { act, renderHook } from '@testing-library/react-native';
import { useThemeStore } from '@/stores/useThemeStore';
import { UnistylesRuntime } from 'react-native-unistyles';

beforeEach(() => {
  jest.clearAllMocks();
  // Reset to default theme
  act(() => {
    useThemeStore.getState().setTheme('dark');
  });
});

describe('useThemeStore', () => {
  describe('initial state', () => {
    it('defaults to dark theme', () => {
      const { result } = renderHook(() => useThemeStore());
      expect(result.current.themeName).toBe('dark');
    });
  });

  describe('setTheme', () => {
    it('updates themeName state to light', () => {
      const { result } = renderHook(() => useThemeStore());
      act(() => {
        result.current.setTheme('light');
      });
      expect(result.current.themeName).toBe('light');
    });

    it('updates themeName state to oled', () => {
      const { result } = renderHook(() => useThemeStore());
      act(() => {
        result.current.setTheme('oled');
      });
      expect(result.current.themeName).toBe('oled');
    });

    it('calls UnistylesRuntime.setTheme with the new theme name', () => {
      const { result } = renderHook(() => useThemeStore());
      act(() => {
        result.current.setTheme('light');
      });
      expect(UnistylesRuntime.setTheme).toHaveBeenCalledWith('light');
    });

    it('calls UnistylesRuntime.setTheme exactly once per setTheme call', () => {
      const { result } = renderHook(() => useThemeStore());
      act(() => {
        result.current.setTheme('oled');
        result.current.setTheme('dark');
      });
      expect(UnistylesRuntime.setTheme).toHaveBeenCalledTimes(3); // +1 from beforeEach reset
    });

    it('can cycle through all three themes', () => {
      const { result } = renderHook(() => useThemeStore());
      const themes = ['dark', 'light', 'oled', 'dark'] as const;
      themes.forEach((t) => {
        act(() => {
          result.current.setTheme(t);
        });
        expect(result.current.themeName).toBe(t);
      });
    });
  });
});
