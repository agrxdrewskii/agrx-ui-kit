// src/components/primitives/Animation.tsx
// Tier 0 Primitive — Predefined animation effects (spring-free)
//
// Philosophy: Fast, subtle, satisfying. All curves use Easing via
// the AGRX Animation Language tokens — zero springs, zero bounce.
//
// Usage:
//   <Animation type="pulse" trigger={showFeedback} onComplete={reset}>
//     <SuccessIcon />
//   </Animation>

import { memo, useEffect, useRef } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import { timing } from '../../theme/tokens/animations';

// ── Types ───────────────────────────────────────────────────────────────────

export type AnimationType =
  | 'confetti'
  | 'glow'
  | 'pulse'
  | 'shake'
  | 'success';

export interface AnimationProps {
  type?: AnimationType;
  trigger?: boolean;
  onComplete?: () => void;
  children?: React.ReactNode;
}

// ── Configs — all timing-based, no springs ──────────────────────────────────
// Each effect is a pure function of the shared values + timing presets.
// Total durations kept short: 400-800ms range for snappy feel.

const EFFECT_DURATION: Record<AnimationType, number> = {
  confetti: 700,
  glow: 600,
  pulse: 400,
  shake: 350,
  success: 600,
};

// ── Hook ────────────────────────────────────────────────────────────────────

export function useAnimation(type: AnimationType = 'pulse') {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);

  const totalDuration = EFFECT_DURATION[type];

  const play = (onComplete?: () => void) => {
    // Reset before each play
    opacity.value = 0;
    scale.value = 1;
    translateX.value = 0;

    if (type === 'confetti') {
      // Fast burst scale-up → smooth fade-out. No bounce.
      opacity.value = withSequence(
        withTiming(1, { duration: totalDuration * 0.3, easing: timing.micro.easing }),
        withTiming(0, { duration: totalDuration * 0.7, easing: timing.slow.easing }),
      );
      scale.value = withSequence(
        withTiming(1.15, { duration: totalDuration * 0.3, easing: timing.micro.easing }),
        withTiming(0.9, { duration: totalDuration * 0.7, easing: timing.slow.easing }),
      );
    } else if (type === 'glow') {
      // Subtle opacity swell — breathe in, breathe out.
      scale.value = 1;
      opacity.value = withSequence(
        withTiming(0.55, { duration: totalDuration * 0.4, easing: timing.normal.easing }),
        withTiming(0, { duration: totalDuration * 0.6, easing: timing.normal.easing }),
      );
    } else if (type === 'pulse') {
      // Single crisp scale bump — the iOS "tap confirmed" feel.
      opacity.value = withTiming(1, { duration: 60, easing: timing.micro.easing });
      scale.value = withSequence(
        withTiming(1.08, { duration: totalDuration * 0.35, easing: timing.micro.easing }),
        withTiming(1, { duration: totalDuration * 0.65, easing: timing.normal.easing }),
      );
    } else if (type === 'shake') {
      // Rapid horizontal oscillation — error/rejection feedback.
      // 4 micro movements, each ~87ms, eased out to stillness.
      opacity.value = 1;
      const step = totalDuration / 4;
      const ease = timing.micro.easing;
      translateX.value = withSequence(
        withTiming(-6, { duration: step, easing: ease }),
        withTiming(5, { duration: step, easing: ease }),
        withTiming(-3, { duration: step, easing: ease }),
        withTiming(0, { duration: step, easing: Easing.out(Easing.quad) }),
      );
    } else if (type === 'success') {
      // Scale up slightly + hold briefly + fade out. Celebration-lite.
      opacity.value = withSequence(
        withTiming(1, { duration: totalDuration * 0.15, easing: timing.micro.easing }),
        withTiming(1, { duration: totalDuration * 0.45 }), // hold
        withTiming(0, { duration: totalDuration * 0.4, easing: timing.normal.easing }),
      );
      scale.value = withSequence(
        withTiming(1.1, { duration: totalDuration * 0.25, easing: timing.fast.easing }),
        withTiming(1.06, { duration: totalDuration * 0.75, easing: timing.normal.easing }),
      );
    }

    // Completion callback — fired after the total duration elapses.
    // Uses withDelay on a throwaway value to stay on the UI thread
    // until the right moment, then bridges to JS.
    if (onComplete) {
      opacity.value = withDelay(
        totalDuration,
        withTiming(0, { duration: 0 }, () => {
          'worklet';
          runOnJS(onComplete)();
        }),
      );
    }
  };

  return { play, opacity, scale, translateX, totalDuration };
}

// ── Component ───────────────────────────────────────────────────────────────

export const Animation = memo(function Animation({
  type = 'pulse',
  trigger,
  onComplete,
  children,
}: AnimationProps) {
  const { play, opacity, scale, translateX } = useAnimation(type);
  const hasTriggered = useRef(false);

  useEffect(() => {
    if (trigger && !hasTriggered.current) {
      hasTriggered.current = true;
      play(onComplete);
    }
    if (!trigger) {
      hasTriggered.current = false;
    }
  }, [trigger, play, onComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { scale: scale.value },
      { translateX: translateX.value },
    ],
  }));

  return (
    <Animated.View
      style={[styles.container, animatedStyle]}
      accessibilityLabel="Animation effect"
      accessibilityRole="none"
      pointerEvents="none"
    >
      {children}
    </Animated.View>
  );
});

Animation.displayName = 'Animation';

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create(() => ({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
    zIndex: 9999,
  },
}));
