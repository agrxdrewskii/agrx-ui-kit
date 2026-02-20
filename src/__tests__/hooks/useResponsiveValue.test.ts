// src/__tests__/hooks/useResponsiveValue.test.ts

import { renderHook } from '@testing-library/react-native';
import { useResponsiveValue, useBreakpoint } from '@/hooks/useResponsiveValue';
import type { ResponsiveValue } from '@/theme/responsive';

// We need to control useWindowDimensions to test breakpoint logic.
// The cleanest approach in jest-expo is to spy on the hook after import.
let mockWidth = 375;

jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    useWindowDimensions: () => ({ width: mockWidth, height: 844, scale: 2, fontScale: 1 }),
  };
});

function setWidth(width: number) {
  mockWidth = width;
}

const map: ResponsiveValue<string> = {
  compact: 'phone-value',
  regular: 'tablet-value',
  expanded: 'desktop-value',
};

describe('useResponsiveValue', () => {
  it('returns compact value when width < 768', () => {
    setWidth(375);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('phone-value');
  });

  it('returns regular value when width >= 768 and < 1024', () => {
    setWidth(768);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('tablet-value');
  });

  it('returns regular value at 1023 (just below expanded threshold)', () => {
    setWidth(1023);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('tablet-value');
  });

  it('returns expanded value when width >= 1024', () => {
    setWidth(1024);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('desktop-value');
  });

  it('returns expanded value at large desktop widths', () => {
    setWidth(2560);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('desktop-value');
  });

  it('works with numeric values', () => {
    setWidth(375);
    const numMap: ResponsiveValue<number> = { compact: 20, regular: 32, expanded: 48 };
    const { result } = renderHook(() => useResponsiveValue(numMap));
    expect(result.current).toBe(20);
  });
});

describe('useBreakpoint', () => {
  it('returns "compact" for phone widths', () => {
    setWidth(390);
    const { result } = renderHook(() => useBreakpoint());
    expect(result.current).toBe('compact');
  });

  it('returns "regular" for tablet widths', () => {
    setWidth(820);
    const { result } = renderHook(() => useBreakpoint());
    expect(result.current).toBe('regular');
  });

  it('returns "expanded" for desktop widths', () => {
    setWidth(1440);
    const { result } = renderHook(() => useBreakpoint());
    expect(result.current).toBe('expanded');
  });
});
