// src/hooks/useResponsiveValue.ts
// Returns a value from a responsive map based on the current Unistyles breakpoint.
//
// Usage:
//   import { responsiveScreenPx } from '@/theme/responsive';
//   const screenPx = useResponsiveValue(responsiveScreenPx);
//   // → 20 on phone, 32 on tablet, 48 on desktop

import { useWindowDimensions } from 'react-native';
import { useMemo } from 'react';
import type { Breakpoint, ResponsiveValue } from '../theme/responsive';

// Breakpoint thresholds — must match src/theme/index.ts registration
const REGULAR_MIN = 768;
const EXPANDED_MIN = 1024;

export function getBreakpoint(width: number): Breakpoint {
  if (width >= EXPANDED_MIN) return 'expanded';
  if (width >= REGULAR_MIN) return 'regular';
  return 'compact';
}

/**
 * Returns the value from a responsive map that matches the current screen width.
 *
 * Re-renders only when the breakpoint actually changes (not on every pixel).
 */
export function useResponsiveValue<T>(map: ResponsiveValue<T>): T {
  const { width } = useWindowDimensions();
  const breakpoint = getBreakpoint(width);
  return useMemo(() => map[breakpoint], [map, breakpoint]);
}

/**
 * Returns the current breakpoint name.
 */
export function useBreakpoint(): Breakpoint {
  const { width } = useWindowDimensions();
  return getBreakpoint(width);
}
