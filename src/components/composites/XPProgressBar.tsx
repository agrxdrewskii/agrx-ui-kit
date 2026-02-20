// src/components/composites/XPProgressBar.tsx
// Tier 1 Composite — XP level progress bar with total XP display

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export interface XPProgressBarProps {
  level: number;
  currentXP: number;
  nextLevelXP: number;
  totalXP: number;
  style?: ViewStyle;
}

function XPProgressBarComponent({
  level,
  currentXP,
  nextLevelXP,
  totalXP,
  style,
}: XPProgressBarProps): React.JSX.Element {
  const fillPercent = useMemo(
    () => Math.min(Math.round((currentXP / nextLevelXP) * 100), 100),
    [currentXP, nextLevelXP],
  );

  const formattedTotal = useMemo(
    () => totalXP.toLocaleString(),
    [totalXP],
  );

  const formattedNext = useMemo(
    () => nextLevelXP.toLocaleString(),
    [nextLevelXP],
  );

  const formattedCurrent = useMemo(
    () => currentXP.toLocaleString(),
    [currentXP],
  );

  return (
    <GlassCard
      style={[styles.card, style]}
    >
      {/* Header row */}
      <View
        style={styles.headerRow}
        accessibilityLabel={`Level ${level}, ${formattedCurrent} of ${formattedNext} XP to next level`}
        accessibilityRole="text"
      >
        <Text variant="title2" style={styles.levelText}>
          Level {level}
        </Text>
        <Text variant="caption1" style={styles.totalXP}>
          Total XP: {formattedTotal}
        </Text>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${fillPercent}%` as `${number}%` },
          ]}
        />
      </View>

      {/* Caption */}
      <Text variant="caption2" style={styles.caption}>
        {formattedCurrent} / {formattedNext} XP to next level
      </Text>
    </GlassCard>
  );
}

XPProgressBarComponent.displayName = 'XPProgressBar';

export const XPProgressBar = memo(XPProgressBarComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelText: {
    color: theme.colors.headingAccent,
  },
  totalXP: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  progressTrack: {
    height: 8,
    backgroundColor: theme.colors.accentMuted,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.full,
  },
  caption: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
}));
