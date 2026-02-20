// src/components/primitives/Slider.tsx
// Tier 0 Primitive — Interactive slider/range component

import React, { memo, useCallback, useRef } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, runOnJS } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';
import { Text } from './Text';

export interface SliderProps {
  value: number;
  min?: number;
  max?: number;
  onValueChange?: (value: number) => void;
  label?: string;
  step?: number;
  disabled?: boolean;
}

function SliderComponent({
  value,
  min = 0,
  max = 100,
  onValueChange,
  label,
  step,
  disabled = false,
}: SliderProps): React.JSX.Element {
  const trackWidth = useRef(0);
  const pct = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const thumbX = useSharedValue(0);

  const handleLayout = useCallback(
    (e: LayoutChangeEvent) => {
      trackWidth.current = e.nativeEvent.layout.width;
      thumbX.value = pct * trackWidth.current;
    },
    [pct, thumbX],
  );

  const clampAndStep = useCallback(
    (raw: number) => {
      let clamped = Math.min(max, Math.max(min, raw));
      if (step) {
        clamped = Math.round((clamped - min) / step) * step + min;
      }
      onValueChange?.(clamped);
    },
    [min, max, step, onValueChange],
  );

  const pan = Gesture.Pan()
    .enabled(!disabled)
    .onUpdate((e) => {
      const w = trackWidth.current;
      if (w <= 0) return;
      const ratio = Math.min(1, Math.max(0, e.x / w));
      thumbX.value = ratio * w;
      const raw = min + ratio * (max - min);
      runOnJS(clampAndStep)(raw);
    });

  const tap = Gesture.Tap()
    .enabled(!disabled)
    .onEnd((e) => {
      const w = trackWidth.current;
      if (w <= 0) return;
      const ratio = Math.min(1, Math.max(0, e.x / w));
      thumbX.value = ratio * w;
      const raw = min + ratio * (max - min);
      runOnJS(clampAndStep)(raw);
    });

  const gesture = Gesture.Race(pan, tap);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: thumbX.value - 10 }],
  }));

  return (
    <View
      style={[styles.container, disabled && styles.disabled]}
      accessibilityRole="adjustable"
      accessibilityLabel={label ?? 'Slider'}
      accessibilityValue={{ min, max, now: value }}
    >
      {label && (
        <Text variant="caption1" style={styles.label}>
          {label}
        </Text>
      )}
      <GestureDetector gesture={gesture}>
        <View style={styles.trackContainer} onLayout={handleLayout}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${pct * 100}%` }]} />
          </View>
          <Animated.View style={[styles.thumb, thumbStyle]} />
        </View>
      </GestureDetector>
    </View>
  );
}

SliderComponent.displayName = 'Slider';

export const Slider = memo(SliderComponent);

const styles = StyleSheet.create((theme) => ({
  container: { gap: theme.spacing.p1 },
  disabled: { opacity: 0.5 },
  label: { color: theme.colors.secondaryLabel },
  trackContainer: {
    height: sizes.iconLg + 4,
    justifyContent: 'center',
  },
  track: {
    height: sizes.progressBar - 2,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
  },
  fill: {
    height: sizes.progressBar - 2,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.full,
  },
  thumb: {
    position: 'absolute',
    width: sizes.iconMd,
    height: sizes.iconMd,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accent,
    top: 4,
    ...theme.shadows.sm,
  },
}));
