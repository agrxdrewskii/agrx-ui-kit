// src/__tests__/stores/useModeStore.test.ts

import { act, renderHook } from '@testing-library/react-native';
import { useModeStore } from '@/stores/useModeStore';

beforeEach(() => {
  act(() => {
    useModeStore.getState().setMode('simple');
  });
});

describe('useModeStore', () => {
  describe('initial state', () => {
    it('defaults to simple mode', () => {
      const { result } = renderHook(() => useModeStore());
      expect(result.current.mode).toBe('simple');
    });
  });

  describe('setMode', () => {
    it('sets mode to advanced', () => {
      const { result } = renderHook(() => useModeStore());
      act(() => {
        result.current.setMode('advanced');
      });
      expect(result.current.mode).toBe('advanced');
    });

    it('sets mode to simple', () => {
      const { result } = renderHook(() => useModeStore());
      act(() => {
        result.current.setMode('advanced');
        result.current.setMode('simple');
      });
      expect(result.current.mode).toBe('simple');
    });
  });

  describe('toggleMode', () => {
    it('toggles from simple to advanced', () => {
      const { result } = renderHook(() => useModeStore());
      act(() => {
        result.current.toggleMode();
      });
      expect(result.current.mode).toBe('advanced');
    });

    it('toggles from advanced back to simple', () => {
      const { result } = renderHook(() => useModeStore());
      act(() => {
        result.current.setMode('advanced');
        result.current.toggleMode();
      });
      expect(result.current.mode).toBe('simple');
    });

    it('double-toggle returns to original mode', () => {
      const { result } = renderHook(() => useModeStore());
      const originalMode = result.current.mode;
      act(() => {
        result.current.toggleMode();
        result.current.toggleMode();
      });
      expect(result.current.mode).toBe(originalMode);
    });

    it('is idempotent over many cycles', () => {
      const { result } = renderHook(() => useModeStore());
      act(() => {
        for (let i = 0; i < 6; i++) result.current.toggleMode();
      });
      // 6 toggles from 'simple' → 'simple' (even number)
      expect(result.current.mode).toBe('simple');
    });
  });
});
