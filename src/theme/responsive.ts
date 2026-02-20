// src/theme/responsive.ts
// AGRX Responsive Layout Constants v1
//
// Breakpoint-aware overrides for spacing and layout values.
// Used by ScreenContainer, ContentPadding, and useResponsiveValue.
//
// These are NOT theme tokens (they don't change per theme).
// They change per BREAKPOINT (screen width).

import { spacing } from './tokens/spacing';
import { sizes } from './tokens/sizes';

/**
 * Screen horizontal padding per breakpoint.
 * compact  = phone (tight)
 * regular  = tablet (breathing room)
 * expanded = desktop (generous margins, centered content)
 */
export const responsiveScreenPx = {
  compact:  spacing.screenPx,   // 20
  regular:  spacing.p8,         // 32
  expanded: spacing.p12,        // 48
} as const;

/**
 * Section gap per breakpoint.
 */
export const responsiveSectionGap = {
  compact:  spacing.sectionGap,  // 32
  regular:  spacing.p10,         // 40
  expanded: spacing.p12,         // 48
} as const;

/**
 * Max content width — constrains content on wide screens.
 * On compact, content fills the screen. On regular+, it's centered.
 */
export const responsiveMaxWidth = {
  compact:  undefined as number | undefined,
  regular:  sizes.maxContentWidth,   // 600
  expanded: 720,
} as const;

/**
 * Card padding per breakpoint.
 */
export const responsiveCardPadding = {
  compact:  spacing.cardPadding,  // 16
  regular:  spacing.p5,           // 20
  expanded: spacing.p6,           // 24
} as const;

export type Breakpoint = 'compact' | 'regular' | 'expanded';

/**
 * Generic responsive value map type.
 */
export type ResponsiveValue<T> = Record<Breakpoint, T>;
