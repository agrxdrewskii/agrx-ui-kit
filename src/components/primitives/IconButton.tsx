// src/components/primitives/IconButton.tsx
// Tier 0 Primitive — Circular icon button for header/toolbar actions
// States: default, pressed, disabled

import React, { memo } from 'react';
import { Pressable, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { usePress } from '../../hooks/usePress';

export interface IconButtonProps {
  name: React.ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
  size?: number;
  color?: string;
  disabled?: boolean;
  variant?: 'default' | 'filled' | 'ghost';
  accessibilityLabel?: string;
  style?: ViewStyle;
}

function IconButtonComponent({
  name,
  onPress,
  size = 20,
  color,
  disabled = false,
  variant = 'default',
  accessibilityLabel,
  style,
}: IconButtonProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const { animatedStyle, pressHandlers } = usePress('iconButton');
  const iconColor = color ?? theme.colors.label;

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        {...pressHandlers}
        style={[styles.container(variant), disabled && styles.disabled, style]}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? name}
        accessibilityState={{ disabled }}
      >
        <Ionicons name={name} size={size} color={iconColor} />
      </Pressable>
    </Animated.View>
  );
}

IconButtonComponent.displayName = 'IconButton';

export const IconButton = memo(IconButtonComponent);

const styles = StyleSheet.create((theme) => ({
  container: (variant: 'default' | 'filled' | 'ghost') => ({
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    ...(variant === 'default' && {
      backgroundColor: theme.colors.tertiaryBackground,
    }),
    ...(variant === 'filled' && {
      backgroundColor: theme.colors.accent,
    }),
    ...(variant === 'ghost' && {
      backgroundColor: 'transparent',
    }),
  }),

  disabled: {
    opacity: 0.35,
  },
}));
