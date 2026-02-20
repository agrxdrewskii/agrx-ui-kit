// src/components/charts/primitives/OHLCDisplay.tsx
// Compact horizontal row showing Open / High / Low / Close values.
// JetBrains Mono for numeric values, gain/loss colored.

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../../primitives/Text';

export interface OHLCDisplayProps {
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

function OHLCDisplayComponent({
  open,
  high,
  low,
  close,
  volume,
}: OHLCDisplayProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const isGain = close >= open;
  const valueColor = isGain ? theme.colors.gain : theme.colors.loss;

  const fmt = useMemo(() => {
    const f = (v: number) => {
      if (Math.abs(v) >= 1000) return v.toFixed(2);
      if (Math.abs(v) >= 1) return v.toFixed(2);
      return v.toFixed(4);
    };
    return {
      o: f(open),
      h: f(high),
      l: f(low),
      c: f(close),
      v: volume != null ? formatVolume(volume) : undefined,
    };
  }, [open, high, low, close, volume]);

  return (
    <View style={styles.container} accessibilityLabel={`Open ${fmt.o}, High ${fmt.h}, Low ${fmt.l}, Close ${fmt.c}`}>
      <OHLCCell label="O" value={fmt.o} color={valueColor} monoFont={theme.fontFamily.mono} />
      <OHLCCell label="H" value={fmt.h} color={theme.colors.gain} monoFont={theme.fontFamily.mono} />
      <OHLCCell label="L" value={fmt.l} color={theme.colors.loss} monoFont={theme.fontFamily.mono} />
      <OHLCCell label="C" value={fmt.c} color={valueColor} monoFont={theme.fontFamily.mono} />
      {fmt.v != null && <OHLCCell label="V" value={fmt.v} color={theme.colors.tertiaryLabel} monoFont={theme.fontFamily.mono} />}
    </View>
  );
}

OHLCDisplayComponent.displayName = 'OHLCDisplay';

export const OHLCDisplay = memo(OHLCDisplayComponent);

// ── Cell ──

interface OHLCCellProps {
  label: string;
  value: string;
  color: string;
  monoFont: string;
}

const OHLCCell = memo(function OHLCCell({ label, value, color, monoFont }: OHLCCellProps) {
  return (
    <View style={styles.cell}>
      <Text variant="caption2" style={styles.cellLabel}>{label}</Text>
      <Text variant="caption1" style={{ fontFamily: monoFont, color }}>{value}</Text>
    </View>
  );
});

OHLCCell.displayName = 'OHLCCell';

// ── Helpers ──

function formatVolume(v: number): string {
  if (v >= 1_000_000_000) return `${(v / 1_000_000_000).toFixed(1)}B`;
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return v.toString();
}

// ── Styles ──

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
  },
  cell: {
    gap: theme.spacing.p0_5,
  },
  cellLabel: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.medium,
  },
}));
