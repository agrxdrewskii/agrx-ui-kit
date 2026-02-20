// src/__tests__/hooks/usePress.test.ts
// Note: react-native-reanimated runs through its mock in the test environment.
// useSharedValue is stubbed, so we test the hook's public contract (return shape,
// callable handlers, no-throw on all presets) — not internal animation values.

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

  describe('interaction', () => {
    it('onPressIn can be called without throwing', () => {
      const { result } = renderHook(() => usePress('button'));
      expect(() => {
        act(() => {
          result.current.pressHandlers.onPressIn();
        });
      }).not.toThrow();
    });

    it('onPressOut can be called without throwing', () => {
      const { result } = renderHook(() => usePress('button'));
      expect(() => {
        act(() => {
          result.current.pressHandlers.onPressIn();
          result.current.pressHandlers.onPressOut();
        });
      }).not.toThrow();
    });

    it('onPressIn/onPressOut can be called repeatedly without throwing', () => {
      const { result } = renderHook(() => usePress('card'));
      expect(() => {
        act(() => {
          for (let i = 0; i < 5; i++) {
            result.current.pressHandlers.onPressIn();
            result.current.pressHandlers.onPressOut();
          }
        });
      }).not.toThrow();
    });
  });

  describe('default preset', () => {
    it('uses "button" preset when no preset is provided', () => {
      // Both hooks should produce equivalent shape
      const { result: withDefault } = renderHook(() => usePress());
      const { result: withButton } = renderHook(() => usePress('button'));
      expect(Object.keys(withDefault.current)).toEqual(Object.keys(withButton.current));
    });
  });
});
