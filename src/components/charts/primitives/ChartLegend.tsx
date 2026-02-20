// src/components/charts/primitives/ChartLegend.tsx
// Horizontal row of indicator badges — colored dot + label text.

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../../primitives/Text';

export interface ChartLegendItem {
  label: string;
  color: string;
}

export interface ChartLegendProps {
  items: ChartLegendItem[];
}

function ChartLegendComponent({ items }: ChartLegendProps): React.JSX.Element | null {
  if (items.length === 0) return null;

  return (
    <View style={styles.container} accessibilityRole="list" accessibilityLabel="Chart indicators">
      {items.map((item) => (
        <View key={item.label} style={styles.item}>
          <View style={[styles.dot, { backgroundColor: item.color }]} />
          <Text variant="caption2" style={styles.label}>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

ChartLegendComponent.displayName = 'ChartLegend';

export const ChartLegend = memo(ChartLegendComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: theme.radii.full,
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
}));
