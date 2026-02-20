// src/components/primitives/Switch.tsx
// Tier 0 Primitive — Animated switch/toggle component

import React, { memo, useCallback, useEffect } from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolateColor,
} from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';

const THUMB_TRANSLATE_X = 18;

export interface SwitchProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: object;
}

function SwitchComponent({
  value = false,
  onValueChange,
  disabled = false,
  accessibilityLabel = 'Toggle',
  style,
}: SwitchProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(value ? 1 : 0, {
      duration: 150,
      easing: Easing.out(Easing.cubic),
    });
  }, [value, progress]);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * THUMB_TRANSLATE_X }],
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [theme.colors.separator, theme.colors.accent],
    ),
  }));

  const handlePress = useCallback(() => {
    if (!disabled) {
      onValueChange?.(!value);
    }
  }, [disabled, onValueChange, value]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[styles.container, style]}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      accessibilityLabel={accessibilityLabel}
    >
      <Animated.View style={[styles.thumb, thumbStyle]} />
    </Pressable>
  );
}

SwitchComponent.displayName = 'Switch';

export const Switch = memo(SwitchComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    width: sizes.touchTarget + 4,
    height: sizes.iconLg + 4,
    borderRadius: theme.radii.xl,
    padding: theme.spacing.p1,
    backgroundColor: theme.colors.primaryTint,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: {
    width: sizes.iconMd + 2,
    height: sizes.iconMd + 2,
    borderRadius: theme.radii.full,
  },
}));
