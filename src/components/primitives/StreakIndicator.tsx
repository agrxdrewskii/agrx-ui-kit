// src/components/primitives/Streakindicator.tsx
// Tier 0 Primitive - Streak indicator component

import { memo } from 'react';
import { View, Text, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export type StreakDirection = 'up' | 'down';

export interface StreakindicatorProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  direction?: StreakDirection;
  value?: number;
}

export const Streakindicator = memo(function Streakindicator({ children, style, direction = 'up', value }: StreakindicatorProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const isUp = direction === 'up';
  const color = value !== undefined
    ? (value >= 0 ? theme.colors.gain : theme.colors.loss)
    : theme.colors.tertiaryLabel;

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.text, { color }]}>{isUp ? '↗' : '↘'}</Text>
      {children}
    </View>
  );
});
Streakindicator.displayName = 'Streakindicator';

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  text: {
    ...theme.typography.title2,
  },
}));
