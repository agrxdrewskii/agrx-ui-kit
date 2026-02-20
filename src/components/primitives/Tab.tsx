// src/components/primitives/Tab.tsx
// Tier 0 Primitive — Tab button with active/inactive states

import React, { memo } from 'react';
import { Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface TabProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress: () => void;
  active?: boolean;
}

function TabComponent({ children, style, onPress, active = false }: TabProps): React.JSX.Element {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container(active),
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Text variant="headline" style={styles.text(active)}>
        {children}
      </Text>
    </Pressable>
  );
}

TabComponent.displayName = 'Tab';

export const Tab = memo(TabComponent);

const styles = StyleSheet.create((theme) => ({
  container: (isActive: boolean) => ({
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: isActive ? theme.colors.secondaryBackground : 'transparent',
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
  }),
  text: (isActive: boolean) => ({
    color: isActive ? theme.colors.label : theme.colors.secondaryLabel,
    textAlign: 'center' as const,
  }),
  pressed: {
    opacity: 0.7,
  },
}));
