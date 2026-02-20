// src/components/index.ts
// Top-level barrel — re-exports all component tiers
//
// Charts are exported under a namespace to avoid name collisions
// with composites (e.g., IndicatorSelector, TimeframeSelector exist in both).

export * from './primitives';
export * from './composites';
export * from './layouts';

// Charts exported as namespace to avoid collisions
export * as Charts from './charts';
