// src/components/primitives/Skeleton.tsx
// Tier 0 Primitive — Loading placeholder with shimmer animation
// Compound component: Skeleton, Skeleton.Text, Skeleton.Circle

import React, { memo, useEffect } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing, interpolate } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

// ── Base shimmer ────────────────────────────────────────────────────────────

interface SkeletonBaseProps {
  width: number | `${number}%`;
  height: number;
  borderRadius?: number;
  style?: ViewStyle;
}

const SkeletonBase = memo(function SkeletonBase({ width, height, borderRadius, style }: SkeletonBaseProps): React.JSX.Element {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      -1,
      false,
    );
  }, [progress]);

  const { theme } = useUnistyles();
  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(progress.value, [0, 1], [-200, 200]) }],
  }));

  return (
    <View
      style={[
        styles.base,
        { width, height, borderRadius: borderRadius ?? styles.base.borderRadius },
        style,
      ]}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
    >
      <Animated.View style={[styles.shimmer, shimmerStyle]}>
        <LinearGradient
          colors={['transparent', theme.colors.separatorBold, 'transparent']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.gradient}
        />
      </Animated.View>
    </View>
  );
});
SkeletonBase.displayName = 'Skeleton';

// ── Skeleton.Text ───────────────────────────────────────────────────────────

interface SkeletonTextProps {
  lines?: number;
  lineHeight?: number;
  gap?: number;
  lastLineWidth?: `${number}%`;
  style?: ViewStyle;
}

const SkeletonText = memo(function SkeletonText({
  lines = 3,
  lineHeight = 14,
  gap = 10,
  lastLineWidth = '60%',
  style,
}: SkeletonTextProps): React.JSX.Element {
  return (
    <View style={[styles.textContainer, { gap }, style]}>
      {Array.from({ length: lines }, (_, i) => `line-${i}`).map((key, i) => (
        <SkeletonBase
          key={key}
          width={i === lines - 1 ? lastLineWidth : '100%'}
          height={lineHeight}
        />
      ))}
    </View>
  );
});
SkeletonText.displayName = 'Skeleton.Text';

// ── Skeleton.Circle ─────────────────────────────────────────────────────────

interface SkeletonCircleProps {
  size?: number;
  style?: ViewStyle;
}

const SkeletonCircle = memo(function SkeletonCircle({ size = 40, style }: SkeletonCircleProps): React.JSX.Element {
  return <SkeletonBase width={size} height={size} borderRadius={size / 2} style={style} />;
});
SkeletonCircle.displayName = 'Skeleton.Circle';

// ── Compound export ─────────────────────────────────────────────────────────

export const Skeleton = Object.assign(SkeletonBase, {
  Text: SkeletonText,
  Circle: SkeletonCircle,
});

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  base: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.sm,
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 200,
  },
  gradient: {
    flex: 1,
  },
  textContainer: {
    width: '100%',
  },
}));
