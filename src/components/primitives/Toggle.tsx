// src/components/primitives/Toggle.tsx
// Tier 0 Primitive — Toggle button with active/inactive states

import React, { memo } from 'react';
import { Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface ToggleProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress: () => void;
  active?: boolean;
}

function ToggleComponent({ children, style, onPress, active = false }: ToggleProps): React.JSX.Element {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container(active),
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={typeof children === 'string' ? children : undefined}
    >
      <Text variant="headline" style={styles.text(active)}>
        {children}
      </Text>
    </Pressable>
  );
}

ToggleComponent.displayName = 'Toggle';

export const Toggle = memo(ToggleComponent);

const styles = StyleSheet.create((theme) => ({
  container: (isActive: boolean) => ({
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    backgroundColor: isActive ? theme.colors.accent : theme.colors.secondaryBackground,
    borderWidth: 0.5,
    borderColor: isActive ? theme.colors.accent : theme.colors.separator,
    minHeight: 48,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  }),
  text: (isActive: boolean) => ({
    color: isActive ? theme.colors.accentButtonText : theme.colors.label,
    textAlign: 'center' as const,
  }),
  pressed: {
    opacity: 0.7,
  },
}));
