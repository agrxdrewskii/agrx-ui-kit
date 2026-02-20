// src/components/composites/MetricChip.tsx
// Tier 1 Composite — Compact metric display chip with optional trend indicator

import React, { memo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

// ── Types ────────────────────────────────────────────────────────
export interface MetricChipProps {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'flat';
  onPress?: () => void;
  style?: ViewStyle;
}

// ── Component ────────────────────────────────────────────────────
function MetricChipComponent({ label, value, trend, onPress, style }: MetricChipProps) {
  const { theme } = useUnistyles();

  const trendColor =
    trend === 'up' ? theme.colors.gain :
    trend === 'down' ? theme.colors.loss :
    theme.colors.tertiaryLabel;

  const trendIcon =
    trend === 'up' ? 'arrow-up' as const :
    trend === 'down' ? 'arrow-down' as const :
    undefined;

  const content = (
    <View style={[styles.container, style]}>
      <Text variant="caption1" style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text variant="body" style={styles.value}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </Text>
        {trend && trendIcon && (
          <Ionicons name={trendIcon} size={12} color={trendColor} />
        )}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityLabel={`${label}: ${value}`}
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

MetricChipComponent.displayName = 'MetricChip';

export const MetricChip = memo(MetricChipComponent);
export default MetricChip;

// ── Styles ───────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.sm,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    gap: theme.spacing.p1,
  },
  label: {
    color: theme.colors.tertiaryLabel,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  value: {
    color: theme.colors.label,
    ...theme.typography.bodyBold,
    fontFamily: theme.fontFamily.mono,
  },
}));
