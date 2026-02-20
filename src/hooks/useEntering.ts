// src/hooks/useEntering.ts
// Reusable entering animation hook — consumes AGRX Animation Language entering presets
//
// Provides animated opacity, translateY, and scale for mount/reveal transitions.
// All timing-based (no springs). Supports staggered lists via `index` param.
//
// Usage:
//   const { animatedStyle } = useEntering('fadeInUp');
//   <Animated.View style={animatedStyle}>...</Animated.View>
//
// Staggered list:
//   const { animatedStyle } = useEntering('fadeInUp', { index: 2 });
//   // Delays 2 × 50ms = 100ms before entering

import { useEffect, useMemo } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { entering } from '../theme/tokens/animations';

// ── Types ───────────────────────────────────────────────────────────────────

/** Preset names that define an actual animation (excludes staggerDelay). */
export type EnteringPreset = 'fadeIn' | 'fadeInUp' | 'slideUp' | 'scaleIn';

export interface UseEnteringOptions {
  /** List index for staggered delay (0-based). Default 0 — no extra delay. */
  index?: number;
  /** Override the stagger delay per item (ms). Default: entering.staggerDelay (50ms). */
  staggerMs?: number;
  /** Skip the animation entirely (renders at final state). Useful for above-fold content. */
  skip?: boolean;
}

// ── Hook ────────────────────────────────────────────────────────────────────

export function useEntering(
  preset: EnteringPreset = 'fadeIn',
  options: UseEnteringOptions = {},
) {
  const { index = 0, staggerMs = entering.staggerDelay, skip = false } = options;

  const config = useMemo(() => entering[preset], [preset]);
  const delay = useMemo(() => index * staggerMs, [index, staggerMs]);

  // Shared values — start at "hidden" state
  const opacity = useSharedValue(skip ? 1 : 0);
  const translateY = useSharedValue(
    skip ? 0 : ('translateY' in config ? config.translateY : 0),
  );
  const scale = useSharedValue(
    skip ? 1 : ('initialScale' in config ? config.initialScale : 1),
  );

  useEffect(() => {
    if (skip) return;

    const timingConfig = { duration: config.duration, easing: config.easing };

    // Opacity always animates
    opacity.value = withDelay(delay, withTiming(1, timingConfig));

    // TranslateY — only for presets that define it (fadeInUp, slideUp)
    if ('translateY' in config) {
      translateY.value = withDelay(delay, withTiming(0, timingConfig));
    }

    // Scale — only for scaleIn
    if ('initialScale' in config) {
      scale.value = withDelay(delay, withTiming(1, timingConfig));
    }
  }, [skip, config, delay, opacity, translateY, scale]);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    return {
      opacity: opacity.value,
      transform: [
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  return { animatedStyle };
}
