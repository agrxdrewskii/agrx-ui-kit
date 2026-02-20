// src/components/primitives/ProgressBar.tsx
// Tier 0 Primitive — Progress bar for XP, challenges, and levels

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export interface ProgressBarProps {
  progress: number; // 0-100
  height?: number;
  width?: number;
  color?: string;
  backgroundColor?: string;
  accessibilityLabel?: string;
}

function ProgressBarComponent({
  progress,
  height = 8,
  width,
  color,
  backgroundColor,
  accessibilityLabel = 'Progress',
}: ProgressBarProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <View
      style={[
        styles.container,
        {
          height,
          width,
          backgroundColor: backgroundColor || theme.colors.separator,
        },
      ]}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: clampedProgress }}
    >
      <View
        style={[
          styles.fill,
          {
            width: `${clampedProgress}%`,
            backgroundColor: color || theme.colors.accent,
          },
        ]}
      />
    </View>
  );
}

ProgressBarComponent.displayName = 'ProgressBar';

export const ProgressBar = memo(ProgressBarComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: theme.radii.full,
  },
}));
