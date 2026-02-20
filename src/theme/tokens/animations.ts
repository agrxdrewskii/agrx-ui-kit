// src/theme/tokens/animations.ts
// AGRX Animation Language — Crisp timing curves, zero bounce
//
// Philosophy: Fast, subtle, elegant. Like iOS system animations —
// you feel the response but never see a bounce or overshoot.
// All curves use Easing (no springs).

import { Easing } from 'react-native-reanimated';

// ── Timing Presets ──────────────────────────────────────────────────────────
// Each preset defines a duration + easing curve for a specific speed tier.

export const timing = {
  /** 80ms — near-instant. Press-in, toggle snap, micro state changes. */
  micro: { duration: 80, easing: Easing.out(Easing.cubic) },

  /** 150ms — quick but perceivable. Press-out, tab indicator, button state. */
  fast:  { duration: 150, easing: Easing.out(Easing.cubic) },

  /** 250ms — Apple system curve. Modal enter, card reveal, content crossfade. */
  normal: { duration: 250, easing: Easing.bezier(0.25, 0.1, 0.25, 1) },

  /** 400ms — deliberate entrance. Staggered reveals, celebrations, first-load. */
  slow: { duration: 400, easing: Easing.bezier(0.16, 1, 0.3, 1) },
} as const;

// ── Press Interaction Presets ───────────────────────────────────────────────
// Standardized scale + opacity values for every interactive element type.
// Press-in uses `timing.micro` (80ms), press-out uses `timing.fast` (150ms).

export const press = {
  /** Primary CTA (GradientButton) — scale only, surface provides feedback */
  primaryCta:  { scale: 0.97, opacity: 1.0 },

  /** Standard button (filled, soft) */
  button:      { scale: 0.97, opacity: 1.0 },

  /** Ghost/outline button — lighter scale + opacity */
  ghost:       { scale: 0.98, opacity: 0.7 },

  /** Card / list item — slight depress, no opacity change */
  card:        { scale: 0.98, opacity: 1.0 },

  /** Tab bar icon — scale-only, no opacity dim */
  tabIcon:     { scale: 0.92, opacity: 1.0 },

  /** Small icon button */
  iconButton:  { scale: 0.92, opacity: 0.6 },

  /** Chip / pill / tag — small dense target */
  chip:        { scale: 0.96, opacity: 0.8 },
} as const;

// ── Entering/Exiting Presets (duration + initial offset) ────────────────────
// Used with Reanimated's `entering` / `exiting` props on Animated.View.

export const entering = {
  /** Simple opacity fade */
  fadeIn:    { duration: 250, easing: timing.normal.easing },

  /** Fade + slide up 12px — cards, sections */
  fadeInUp:  { duration: 250, easing: timing.normal.easing, translateY: 12 },

  /** Stagger delay between items (ms per index) */
  staggerDelay: 50,

  /** Bottom sheet / modal content slide up */
  slideUp:   { duration: 300, easing: timing.normal.easing },

  /** Popover / tooltip scale in */
  scaleIn:   { duration: 200, easing: timing.fast.easing, initialScale: 0.92 },
} as const;

export type PressPreset = keyof typeof press;
