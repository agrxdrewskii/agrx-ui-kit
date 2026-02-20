// src/components/composites/GreeksDisplay.tsx
// Tier 1 Composite — Horizontal row showing the four Greeks

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';
import { useModeStore } from '../../stores/useModeStore';

export interface GreeksDisplayProps {
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
}

interface GreekColumn {
  simpleLabel: string;
  advancedLabel: string;
  value: number;
}

function GreeksDisplayComponent({
  delta,
  gamma,
  theta,
  vega,
}: GreeksDisplayProps): React.JSX.Element {
  const mode = useModeStore((s) => s.mode);
  const isAdvanced = mode === 'advanced';

  const columns: GreekColumn[] = [
    { simpleLabel: 'Direction', advancedLabel: 'Delta', value: delta },
    { simpleLabel: 'Acceleration', advancedLabel: 'Gamma', value: gamma },
    { simpleLabel: 'Time Decay', advancedLabel: 'Theta', value: theta },
    { simpleLabel: 'Volatility', advancedLabel: 'Vega', value: vega },
  ];

  return (
    <View style={styles.container}>
      {columns.map((col) => (
        <View key={col.advancedLabel} style={styles.column}>
          <Text variant="caption2" style={styles.label}>
            {isAdvanced ? col.advancedLabel : col.simpleLabel}
          </Text>
          <Text variant="caption1" style={styles.value}>
            {col.value < 0 ? '−' : ''}{Math.abs(col.value).toFixed(4)}
          </Text>
        </View>
      ))}
    </View>
  );
}

GreeksDisplayComponent.displayName = 'GreeksDisplay';

export const GreeksDisplay = memo(GreeksDisplayComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  value: {
    color: theme.colors.label,
    ...theme.typography.bodySemiBold,
    fontFamily: theme.fontFamily.mono,
  },
}));
