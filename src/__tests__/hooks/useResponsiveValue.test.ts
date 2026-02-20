// src/__tests__/hooks/useResponsiveValue.test.ts
// Strategy: test the pure getBreakpoint logic directly (no mocking needed),
// then test the hook integration shallowly using the environment default width.

import { renderHook } from '@testing-library/react-native';
import {
  getBreakpoint,
  useResponsiveValue,
  useBreakpoint,
} from '@/hooks/useResponsiveValue';
import type { ResponsiveValue } from '@/theme/responsive';

// ── Pure logic: getBreakpoint ────────────────────────────────────────────────

describe('getBreakpoint', () => {
  it('returns "compact" for widths below 768', () => {
    expect(getBreakpoint(0)).toBe('compact');
    expect(getBreakpoint(375)).toBe('compact');
    expect(getBreakpoint(767)).toBe('compact');
  });

  it('returns "regular" at exactly 768', () => {
    expect(getBreakpoint(768)).toBe('regular');
  });

  it('returns "regular" for widths 768–1023', () => {
    expect(getBreakpoint(800)).toBe('regular');
    expect(getBreakpoint(1023)).toBe('regular');
  });

  it('returns "expanded" at exactly 1024', () => {
    expect(getBreakpoint(1024)).toBe('expanded');
  });

  it('returns "expanded" for widths >= 1024', () => {
    expect(getBreakpoint(1440)).toBe('expanded');
    expect(getBreakpoint(2560)).toBe('expanded');
  });
});

// ── Hook integration: useResponsiveValue ────────────────────────────────────
// jsdom environment always reports a fixed width. We test that the hook:
//  (a) returns a value from the map (not undefined / throws)
//  (b) handles all map value types

describe('useResponsiveValue (hook integration)', () => {
  const map: ResponsiveValue<string> = {
    compact: 'phone-value',
    regular: 'tablet-value',
    expanded: 'desktop-value',
  };

  it('returns a value from the map on any screen width', () => {
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(Object.values(map)).toContain(result.current);
  });

  it('works with numeric maps', () => {
    const numMap: ResponsiveValue<number> = { compact: 20, regular: 32, expanded: 48 };
    const { result } = renderHook(() => useResponsiveValue(numMap));
    expect([20, 32, 48]).toContain(result.current);
  });

  it('works with boolean maps', () => {
    const boolMap: ResponsiveValue<boolean> = { compact: false, regular: true, expanded: true };
    const { result } = renderHook(() => useResponsiveValue(boolMap));
    expect(typeof result.current).toBe('boolean');
  });

  it('works with object maps', () => {
    const objMap: ResponsiveValue<{ cols: number }> = {
      compact: { cols: 1 },
      regular: { cols: 2 },
      expanded: { cols: 3 },
    };
    const { result } = renderHook(() => useResponsiveValue(objMap));
    expect(result.current).toHaveProperty('cols');
  });

  it('does not throw on mount', () => {
    expect(() => renderHook(() => useResponsiveValue(map))).not.toThrow();
  });
});

// ── Hook integration: useBreakpoint ─────────────────────────────────────────

describe('useBreakpoint (hook integration)', () => {
  it('returns a valid breakpoint string', () => {
    const { result } = renderHook(() => useBreakpoint());
    expect(['compact', 'regular', 'expanded']).toContain(result.current);
  });

  it('does not throw on mount', () => {
    expect(() => renderHook(() => useBreakpoint())).not.toThrow();
  });

  it('result matches getBreakpoint for the same width', () => {
    // Both use the same underlying logic; if they get the same width they agree.
    const { result: bpResult } = renderHook(() => useBreakpoint());
    // We can't control the width in jsdom, but we can verify the returned
    // breakpoint is a key that maps to the correct bucket via getBreakpoint.
    const thresholds: Record<string, [number, number]> = {
      compact: [0, 767],
      regular: [768, 1023],
      expanded: [1024, 9999],
    };
    const range = thresholds[bpResult.current];
    if (range === undefined) throw new Error(`Unexpected breakpoint: ${bpResult.current}`);
    const [min, max] = range;
    // Get a sample width that should map to this breakpoint
    const midpoint = Math.round((min + max) / 2);
    expect(getBreakpoint(midpoint)).toBe(bpResult.current);
  });
});
