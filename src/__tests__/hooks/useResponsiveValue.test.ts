// src/__tests__/hooks/useResponsiveValue.test.ts

import { renderHook } from '@testing-library/react-native';
import { useResponsiveValue, useBreakpoint } from '@/hooks/useResponsiveValue';
import type { ResponsiveValue } from '@/theme/responsive';

// jest-expo runs in jsdom; useWindowDimensions always returns the window size.
// We mock the module directly so we can control the width in each test.
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  default: jest.fn(),
}));

import useWindowDimensions from 'react-native/Libraries/Utilities/useWindowDimensions';

const mockUWD = useWindowDimensions as jest.Mock;

function mockWidth(width: number) {
  mockUWD.mockReturnValue({ width, height: 844, scale: 2, fontScale: 1 });
}

const map: ResponsiveValue<string> = {
  compact: 'phone-value',
  regular: 'tablet-value',
  expanded: 'desktop-value',
};

describe('useResponsiveValue', () => {
  it('returns compact value when width < 768', () => {
    mockWidth(375);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('phone-value');
  });

  it('returns regular value when width >= 768 and < 1024', () => {
    mockWidth(768);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('tablet-value');
  });

  it('returns regular value at 1023 (just below expanded threshold)', () => {
    mockWidth(1023);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('tablet-value');
  });

  it('returns expanded value when width >= 1024', () => {
    mockWidth(1024);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('desktop-value');
  });

  it('returns expanded value at large desktop widths', () => {
    mockWidth(2560);
    const { result } = renderHook(() => useResponsiveValue(map));
    expect(result.current).toBe('desktop-value');
  });

  it('works with numeric values', () => {
    mockWidth(375);
    const numMap: ResponsiveValue<number> = { compact: 20, regular: 32, expanded: 48 };
    const { result } = renderHook(() => useResponsiveValue(numMap));
    expect(result.current).toBe(20);
  });
});

describe('useBreakpoint', () => {
  it('returns "compact" for phone widths', () => {
    mockWidth(390);
    const { result } = renderHook(() => useBreakpoint());
    expect(result.current).toBe('compact');
  });

  it('returns "regular" for tablet widths', () => {
    mockWidth(820);
    const { result } = renderHook(() => useBreakpoint());
    expect(result.current).toBe('regular');
  });

  it('returns "expanded" for desktop widths', () => {
    mockWidth(1440);
    const { result } = renderHook(() => useBreakpoint());
    expect(result.current).toBe('expanded');
  });
});
