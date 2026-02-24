// src/components/composites/GreeksDisplay.tsx
// Tier 1 Composite — Horizontal row: Delta, Gamma, Theta, Vega, IV, DTE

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
  iv?: number;    // 0–1 ratio
  dte?: number;   // days to expiration
}

interface GreekCol {
  label: string;
  advLabel: string;
  value: string;
  valueColor?: 'warn' | 'default';
}

function GreeksDisplayComponent({
  delta,
  gamma,
  theta,
  vega,
  iv,
  dte,
}: GreeksDisplayProps): React.JSX.Element {
  const mode = useModeStore((s) => s.mode);
  const isAdvanced = mode === 'advanced';

  const columns: GreekCol[] = [
    {
      label: 'Direction',
      advLabel: 'Delta',
      value: delta < 0 ? `−${Math.abs(delta).toFixed(2)}` : delta.toFixed(2),
    },
    {
      label: 'Accel',
      advLabel: 'Gamma',
      value: gamma.toFixed(4),
    },
    {
      label: 'Decay',
      advLabel: 'Theta',
      value: theta < 0 ? `−${Math.abs(theta).toFixed(4)}` : theta.toFixed(4),
    },
    {
      label: 'Vol',
      advLabel: 'Vega',
      value: vega.toFixed(4),
    },
  ];

  if (iv !== undefined) {
    columns.push({
      label: 'IV',
      advLabel: 'IV',
      value: `${(iv * 100).toFixed(1)}%`,
    });
  }

  if (dte !== undefined) {
    columns.push({
      label: 'DTE',
      advLabel: 'DTE',
      value: `${dte}d`,
      valueColor: dte <= 7 ? 'warn' : 'default',
    });
  }

  return (
    <View style={styles.container}>
      {columns.map((col, idx) => (
        <React.Fragment key={col.advLabel}>
          <View style={styles.column}>
            <Text variant="caption2" style={styles.label}>
              {isAdvanced ? col.advLabel : col.label}
            </Text>
            <Text
              variant="caption1"
              style={col.valueColor === 'warn' ? styles.valueWarn : styles.value}
            >
              {col.value}
            </Text>
          </View>
          {idx < columns.length - 1 && <View style={styles.divider} />}
        </React.Fragment>
      ))}
    </View>
  );
}

GreeksDisplayComponent.displayName = 'GreeksDisplay';
export const GreeksDisplay = memo(GreeksDisplayComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  label: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
  value: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
    textAlign: 'center',
  },
  valueWarn: {
    color: theme.colors.warn,
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    height: 28,
    backgroundColor: theme.colors.separator,
  },
}));
