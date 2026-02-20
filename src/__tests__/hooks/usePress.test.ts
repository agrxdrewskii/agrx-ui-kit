// src/__tests__/hooks/usePress.test.ts

import { renderHook, act } from '@testing-library/react-native';
import { usePress } from '@/hooks/usePress';
import type { PressPreset } from '@/theme/tokens/animations';

describe('usePress', () => {
  describe('return shape', () => {
    it('returns animatedStyle and pressHandlers', () => {
      const { result } = renderHook(() => usePress());
      expect(result.current.animatedStyle).toBeDefined();
      expect(result.current.pressHandlers).toBeDefined();
      expect(typeof result.current.pressHandlers.onPressIn).toBe('function');
      expect(typeof result.current.pressHandlers.onPressOut).toBe('function');
    });
  });

  describe('presets', () => {
    const presets: PressPreset[] = [
      'primaryCta', 'button', 'ghost', 'card', 'tabIcon', 'iconButton', 'chip',
    ];

    it.each(presets)('"%s" preset initialises without throwing', (preset) => {
      expect(() => renderHook(() => usePress(preset))).not.toThrow();
    });
  });

  describe('pressHandlers stability', () => {
    it('pressHandlers reference is stable across re-renders', () => {
      const { result, rerender } = renderHook(() => usePress('button'));
      const firstRef = result.current.pressHandlers;
      rerender({});
      expect(result.current.pressHandlers).toBe(firstRef);
    });

    it('onPressIn and onPressOut are stable across re-renders', () => {
      const { result, rerender } = renderHook(() => usePress('card'));
      const { onPressIn, onPressOut } = result.current.pressHandlers;
      rerender({});
      expect(result.current.pressHandlers.onPressIn).toBe(onPressIn);
      expect(result.current.pressHandlers.onPressOut).toBe(onPressOut);
    });
  });

  describe('interaction', () => {
    it('onPressIn and onPressOut can be called without throwing', () => {
      const { result } = renderHook(() => usePress('button'));
      expect(() => {
        act(() => {
          result.current.pressHandlers.onPressIn();
        });
        act(() => {
          result.current.pressHandlers.onPressOut();
        });
      }).not.toThrow();
    });
  });
});
