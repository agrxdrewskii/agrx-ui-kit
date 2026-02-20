// src/components/primitives/MarginHealthBar.tsx
// Tier 0 Primitive — Margin health indicator bar with color-coded fill

import React, { memo, useMemo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';

export interface MarginHealthBarProps {
  health: number;
  height?: number;
  style?: ViewStyle;
}

function MarginHealthBarComponent({
  health,
  height = 8,
  style,
}: MarginHealthBarProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const clampedHealth = useMemo(
    () => Math.max(0, Math.min(100, health)),
    [health],
  );

  const fillColor = useMemo(() => {
    if (clampedHealth >= 75) return theme.colors.gain;
    if (clampedHealth >= 30) return theme.colors.warn;
    return theme.colors.loss;
  }, [clampedHealth, theme.colors.gain, theme.colors.warn, theme.colors.loss]);

  const label = useMemo(() => `${Math.round(clampedHealth)}%`, [clampedHealth]);

  return (
    <View
      style={[styles.wrapper, style]}
      accessibilityLabel={`Margin health ${label}`}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: clampedHealth }}
    >
      <View style={[styles.track, { height }]}>
        <View
          style={[
            styles.fill,
            {
              width: `${clampedHealth}%` as unknown as number,
              backgroundColor: fillColor,
              height,
            },
          ]}
        />
      </View>
      <Text variant="caption2" style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

MarginHealthBarComponent.displayName = 'MarginHealthBar';

export const MarginHealthBar = memo(MarginHealthBarComponent);

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  track: {
    flex: 1,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: theme.radii.full,
  },
  label: {
    ...theme.typography.caption2SemiBold,
    color: theme.colors.secondaryLabel,
    minWidth: 32,
    textAlign: 'right',
  },
}));
