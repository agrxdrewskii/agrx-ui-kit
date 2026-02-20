// src/components/primitives/Pill.tsx
// Tier 0 Primitive — Small pill/chip component

import React, { memo } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface PillProps {
  label: string;
  active?: boolean;
  selected?: boolean;
  color?: string;
  onPress?: () => void;
}

function PillComponent({ label, active, selected, color, onPress }: PillProps): React.JSX.Element {
  const isActive = active ?? selected ?? false;
  const content = (
    <View style={[styles.pill, isActive && styles.activePill, color ? { backgroundColor: color } : undefined]}>
      <Text variant="caption1" style={isActive ? styles.activeText : styles.text}>{label}</Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected: isActive }}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

PillComponent.displayName = 'Pill';

export const Pill = memo(PillComponent);

const styles = StyleSheet.create((theme) => ({
  pill: {
    paddingHorizontal: theme.spacing.chipPx,
    paddingVertical: theme.spacing.chipPy,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
  },
  activePill: { backgroundColor: theme.colors.accent },
  text: { color: theme.colors.secondaryLabel },
  activeText: { color: theme.colors.accentButtonText },
}));
