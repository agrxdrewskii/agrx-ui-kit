// src/components/composites/HoldingsListItem.tsx
// Tier 1 Composite — Stock holding row with symbol, value, and unrealized P&L

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';
import { SparklineChart } from '../charts/composites/SparklineChart';
import type { TimeSeriesPoint } from '../charts/core/chartTypes';

export interface StockHolding {
  symbol: string;
  name: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  unrealizedPL: number;
  unrealizedPLPercent: number;
  sparkline?: TimeSeriesPoint[];
}

export interface HoldingsListItemProps {
  holding: StockHolding;
  onPress?: () => void;
}

// Deterministic color per symbol (cycles through palette)
const ACCENT_COLORS = [
  '#00A9CD',
  '#AB78F7',
  '#1DB46A',
  '#D18501',
  '#CA70D0',
  '#008BC1',
];

function symbolAccentColor(symbol: string): string {
  let hash = 0;
  for (let i = 0; i < symbol.length; i++) hash = (hash * 31 + symbol.charCodeAt(i)) & 0xffff;
  return ACCENT_COLORS[hash % ACCENT_COLORS.length] as string;
}

function HoldingsListItemComponent({
  holding,
  onPress,
}: HoldingsListItemProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const isProfit = holding.unrealizedPL >= 0;
  const accentColor = symbolAccentColor(holding.symbol);

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const currentValue = holding.quantity * holding.currentPrice;
  const plSign = isProfit ? '+' : '−';

  const content = (
    <GlassCard style={styles.card}>
      {/* ── Top row ─────────────────────────────────────────────── */}
      <View style={styles.topRow}>
        {/* Symbol avatar */}
        <View style={[styles.symbolCircle, { backgroundColor: `${accentColor}22` }]}>
          <Text variant="headline" style={{ fontFamily: theme.fontFamily.bold, color: accentColor }}>
            {holding.symbol.charAt(0)}
          </Text>
        </View>

        {/* Name + ticker */}
        <View style={styles.nameCol}>
          <Text variant="headline" style={styles.symbol}>{holding.symbol}</Text>
          <Text variant="caption1" style={styles.name} numberOfLines={1}>{holding.name}</Text>
        </View>

        {/* Sparkline */}
        {holding.sparkline && holding.sparkline.length > 1 && (
          <View style={styles.sparklineCell}>
            <SparklineChart data={holding.sparkline} height={32} strokeWidth={1.5} />
          </View>
        )}

        {/* Value + P&L % */}
        <View style={styles.rightSection}>
          <Text variant="headline" style={styles.value}>
            €{currentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
          <View style={styles.plRow}>
            <Ionicons
              name={isProfit ? 'caret-up' : 'caret-down'}
              size={10}
              color={isProfit ? theme.colors.gain : theme.colors.loss}
            />
            <Text variant="caption2" style={isProfit ? styles.plGain : styles.plLoss}>
              {plSign}{Math.abs(holding.unrealizedPLPercent).toFixed(2)}%
            </Text>
          </View>
        </View>
      </View>

      {/* ── Bottom metrics ───────────────────────────────────────── */}
      <View style={styles.metricsRow}>
        <View style={styles.metricItem}>
          <Text variant="caption2" style={styles.metricLabel}>Qty</Text>
          <Text variant="caption1" style={styles.metricValue}>{holding.quantity}</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metricItem}>
          <Text variant="caption2" style={styles.metricLabel}>Avg Price</Text>
          <Text variant="caption1" style={styles.metricValue}>€{holding.averagePrice.toFixed(2)}</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metricItem}>
          <Text variant="caption2" style={styles.metricLabel}>P&L</Text>
          <Text variant="caption1" style={isProfit ? styles.plGain : styles.plLoss}>
            {plSign}€{Math.abs(holding.unrealizedPL).toFixed(2)}
          </Text>
        </View>
      </View>
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`${holding.symbol} ${holding.name}, value €${currentValue.toFixed(2)}`}
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

HoldingsListItemComponent.displayName = 'HoldingsListItem';

export const HoldingsListItem = memo(HoldingsListItemComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  symbolCircle: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  nameCol: {
    flex: 1,
    gap: theme.spacing.p0_5,
    minWidth: 0,
  },
  symbol: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.semiBold,
  },
  name: {
    color: theme.colors.secondaryLabel,
  },
  sparklineCell: {
    width: theme.sizes.sparklineWidth,
    flexShrink: 0,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  value: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  plRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  plGain: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  plLoss: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  // Metrics bottom row
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p0_5,
  },
  metricDivider: {
    width: 1,
    height: 20,
    backgroundColor: theme.colors.separator,
  },
  metricLabel: {
    color: theme.colors.tertiaryLabel,
  },
  metricValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
}));
