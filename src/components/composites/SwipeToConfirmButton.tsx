// src/components/composites/SwipeToConfirmButton.tsx
// Tier 1 Composite — Swipe-to-confirm button for trade execution
//
// Production-grade implementation:
//   - Reanimated 3 + Gesture Handler (native thread animations)
//   - Haptic feedback at threshold + confirmation
//   - Glassmorphism track with gain/loss color variants
//   - Measures container width dynamically (no hardcoded maxSwipe)
//   - Accessible with swipe hint

import React, { memo, useState, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

export interface SwipeToConfirmButtonProps {
  /** Label text (e.g., "Swipe to Buy OPAP") */
  text: string;
  /** Called when swipe completes */
  onConfirm: () => void;
  /** Disable interaction */
  disabled?: boolean;
  /** Color variant: buy = gain (green), sell = loss (red) */
  variant?: 'buy' | 'sell';
}

const THUMB_SIZE = 48;
const THUMB_MARGIN = 4;
const CONFIRM_THRESHOLD = 0.75;

const SPRING_CONFIG = {
  damping: 20,
  stiffness: 200,
  mass: 0.8,
};

function SwipeToConfirmButtonComponent({
  text,
  onConfirm,
  disabled = false,
  variant = 'buy',
}: SwipeToConfirmButtonProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [confirmed, setConfirmed] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);

  const translateX = useSharedValue(0);
  const hasPassedThreshold = useSharedValue(false);

  const maxSwipe = containerWidth - THUMB_SIZE - THUMB_MARGIN * 2;
  const thumbColor = variant === 'buy' ? theme.colors.gain : theme.colors.loss;
  const _thumbColorPressed = variant === 'buy' ? theme.colors.gainPressed : theme.colors.lossPressed;
  const trackTint = variant === 'buy' ? theme.colors.gainSoft : theme.colors.lossSoft;

  const handleConfirm = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setConfirmed(true);
    onConfirm();
  }, [onConfirm]);

  const handleThresholdHaptic = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const handleMeasure = useCallback(
    (e: { nativeEvent: { layout: { width: number } } }) => {
      setContainerWidth(e.nativeEvent.layout.width);
    },
    [],
  );

  const panGesture = Gesture.Pan()
    .enabled(!disabled && !confirmed && maxSwipe > 0)
    .onStart(() => {
      'worklet';
      hasPassedThreshold.value = false;
    })
    .onUpdate((e) => {
      'worklet';
      const clamped = Math.max(0, Math.min(e.translationX, maxSwipe));
      translateX.value = clamped;

      // Haptic at threshold crossing
      const progress = clamped / maxSwipe;
      if (progress >= CONFIRM_THRESHOLD && !hasPassedThreshold.value) {
        hasPassedThreshold.value = true;
        runOnJS(handleThresholdHaptic)();
      } else if (progress < CONFIRM_THRESHOLD && hasPassedThreshold.value) {
        hasPassedThreshold.value = false;
      }
    })
    .onEnd(() => {
      'worklet';
      const progress = translateX.value / maxSwipe;
      if (progress >= CONFIRM_THRESHOLD) {
        translateX.value = withSpring(maxSwipe, SPRING_CONFIG);
        runOnJS(handleConfirm)();
      } else {
        translateX.value = withSpring(0, SPRING_CONFIG);
      }
    });

  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const progressFillStyle = useAnimatedStyle(() => ({
    width: translateX.value + THUMB_SIZE + THUMB_MARGIN,
    backgroundColor: trackTint,
  }));

  const textOpacityStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, maxSwipe * 0.4],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const chevronStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, maxSwipe * 0.3, maxSwipe],
      [1, 0.3, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const checkStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [maxSwipe * 0.7, maxSwipe],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  if (confirmed) {
    return (
      <View
        style={[styles.container, { backgroundColor: thumbColor }]}
        accessibilityLabel={`Order confirmed: ${text}`}
        accessibilityRole="text"
      >
        <Ionicons name="checkmark" size={20} color={theme.colors.accentButtonText} />
        <Text variant="headline" style={styles.confirmedText}>
          Confirmed
        </Text>
      </View>
    );
  }

  return (
    <View
      style={styles.container}
      onLayout={handleMeasure}
      accessibilityLabel={`Swipe to confirm: ${text}`}
      accessibilityRole="button"
      accessibilityHint="Swipe right to confirm this order"
    >
      {/* Progress fill */}
      <Animated.View style={[styles.progressFill, progressFillStyle]} />

      {/* Track border for glass effect */}
      <View style={styles.trackBorder} />

      {/* Thumb */}
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.thumb,
            { backgroundColor: thumbColor },
            thumbAnimatedStyle,
          ]}
        >
          <Animated.View style={chevronStyle}>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={theme.colors.accentButtonText}
            />
          </Animated.View>
          <Animated.View style={[styles.checkIcon, checkStyle]}>
            <Ionicons
              name="checkmark"
              size={20}
              color={theme.colors.accentButtonText}
            />
          </Animated.View>
        </Animated.View>
      </GestureDetector>

      {/* Label */}
      <Animated.View style={[styles.textContainer, textOpacityStyle]} pointerEvents="none">
        <Text
          variant="body"
          style={disabled ? styles.disabledText : styles.sliderText}
        >
          {disabled ? 'Enter amount first' : text}
        </Text>
      </Animated.View>
    </View>
  );
}

SwipeToConfirmButtonComponent.displayName = 'SwipeToConfirmButton';
export const SwipeToConfirmButton = memo(SwipeToConfirmButtonComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    height: theme.sizes.buttonHeightLg,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.lg,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  trackBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  progressFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: theme.radii.lg,
  },
  confirmedText: {
    color: theme.colors.accentButtonText,
  },
  thumb: {
    position: 'absolute',
    left: theme.spacing.p1,
    width: theme.sizes.buttonHeight,
    height: theme.sizes.buttonHeight,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    ...theme.shadows.sm,
  },
  checkIcon: {
    position: 'absolute',
  },
  textContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderText: {
    color: theme.colors.label,
  },
  disabledText: {
    color: theme.colors.tertiaryLabel,
  },
}));
