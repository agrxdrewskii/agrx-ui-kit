// src/components/composites/AssetDetails.tsx
// Tier 1 Composite — Asset detail metrics grid (market cap, volume, P/E, etc.)

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export interface AssetMetric {
  label: string;
  value: string;
}

export interface AssetDetailsProps {
  metrics: AssetMetric[];
}

function AssetDetailsComponent({
  metrics,
}: AssetDetailsProps): React.JSX.Element {
  return (
    <GlassCard>
      <Text variant="headline" style={styles.title}>
        Key Statistics
      </Text>
      <View
        style={styles.grid}
        accessibilityLabel="Asset key statistics"
        accessibilityRole="list"
      >
        {metrics.map((metric) => (
          <View
            key={metric.label}
            style={styles.metricItem}
            accessibilityLabel={`${metric.label}: ${metric.value}`}
            accessibilityRole="text"
          >
            <Text variant="caption1" style={styles.metricLabel}>
              {metric.label}
            </Text>
            <Text variant="body" style={styles.metricValue}>
              {metric.value}
            </Text>
          </View>
        ))}
      </View>
    </GlassCard>
  );
}

AssetDetailsComponent.displayName = 'AssetDetails';

export const AssetDetails = memo(AssetDetailsComponent);

const styles = StyleSheet.create((theme) => ({
  title: {
    color: theme.colors.label,
    marginBottom: theme.spacing.p3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p1,
  },
  metricItem: {
    width: '48%',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    gap: theme.spacing.p1,
  },
  metricLabel: {
    color: theme.colors.secondaryLabel,
  },
  metricValue: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
}));
