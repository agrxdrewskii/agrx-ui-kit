// src/components/composites/StreakCounter.tsx
// Tier 1 Composite — Flame icon + streak count with best-streak caption

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

export interface StreakCounterProps {
  streak: number;
  bestStreak?: number;
  style?: ViewStyle;
}

function StreakCounterComponent({
  streak,
  bestStreak,
  style,
}: StreakCounterProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const flameColor = useMemo(
    () => (streak > 0 ? theme.colors.warn : theme.colors.tertiaryLabel),
    [streak, theme.colors.warn, theme.colors.tertiaryLabel],
  );

  const flameSize = useMemo(() => (streak >= 7 ? 28 : 22), [streak]);

  return (
    <GlassCard style={[styles.card, style]}>
      <View
        style={styles.row}
        accessibilityLabel={`${streak} day streak${bestStreak ? `, best ${bestStreak} days` : ''}`}
        accessibilityRole="text"
      >
        <Ionicons name="flame" size={flameSize} color={flameColor} />

        <Text variant="title1" style={styles.count}>
          {streak}
        </Text>

        <Text variant="caption1" style={styles.label}>
          day streak
        </Text>
      </View>

      {bestStreak !== undefined && (
        <Text variant="caption2" style={styles.bestCaption}>
          Best: {bestStreak} days
        </Text>
      )}
    </GlassCard>
  );
}

StreakCounterComponent.displayName = 'StreakCounter';

export const StreakCounter = memo(StreakCounterComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  count: {
    color: theme.colors.label,
    ...theme.typography.title1,
    fontFamily: theme.fontFamily.mono,
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  bestCaption: {
    color: theme.colors.tertiaryLabel,
  },
}));
