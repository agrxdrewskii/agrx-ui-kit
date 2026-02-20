// src/components/composites/HoldingsListItem.tsx
// Tier 1 Composite — Stock holding row with symbol, value, and unrealized P&L

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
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
  /** Optional 20-point sparkline for inline chart */
  sparkline?: TimeSeriesPoint[];
}

export interface HoldingsListItemProps {
  holding: StockHolding;
  onPress?: () => void;
}

function HoldingsListItemComponent({
  holding,
  onPress,
}: HoldingsListItemProps): React.JSX.Element {
  useUnistyles();
  const isProfit = holding.unrealizedPL >= 0;

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const currentValue = holding.quantity * holding.currentPrice;
  const plSign = isProfit ? '+' : '−';

  const content = (
    <GlassCard style={styles.card}>
      {/* Top row: symbol circle + info + value */}
      <View style={styles.topRow}>
        <View style={styles.leftSection}>
          <View style={styles.symbolCircle}>
            <Text variant="headline" style={styles.symbolLetter}>
              {holding.symbol.charAt(0)}
            </Text>
          </View>
          <View style={styles.nameCol}>
            <Text variant="headline" style={styles.symbol}>
              {holding.symbol}
            </Text>
            <Text variant="caption1" style={styles.name}>
              {holding.name}
            </Text>
          </View>
        </View>

        {/* Inline sparkline */}
        {holding.sparkline && holding.sparkline.length > 1 && (
          <View style={styles.sparklineCell}>
            <SparklineChart data={holding.sparkline} height={28} strokeWidth={1.5} />
          </View>
        )}

        <View style={styles.rightSection}>
          <Text variant="headline" style={styles.value}>
            €{currentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
          <Text
            variant="caption1"
            style={isProfit ? styles.plGain : styles.plLoss}
          >
            {plSign}€{Math.abs(holding.unrealizedPL).toFixed(2)} ({plSign}{Math.abs(holding.unrealizedPLPercent).toFixed(2)}%)
          </Text>
        </View>
      </View>

      {/* Bottom row: quantity + avg price */}
      <View style={styles.bottomRow}>
        <Text variant="caption2" style={styles.metric}>
          Qty: {holding.quantity}
        </Text>
        <Text variant="caption2" style={styles.metric}>
          Avg: €{holding.averagePrice.toFixed(2)}
        </Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    flex: 1,
  },
  symbolCircle: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbolLetter: {
    ...theme.typography.headlineBold,
    color: theme.colors.accent,
  },
  nameCol: {
    gap: theme.spacing.p1,
  },
  symbol: {
    color: theme.colors.label,
  },
  name: {
    color: theme.colors.secondaryLabel,
  },
  sparklineCell: {
    width: theme.sizes.sparklineWidth,
    marginHorizontal: theme.spacing.p1,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  value: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  plGain: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  plLoss: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p2,
  },
  metric: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
}));
