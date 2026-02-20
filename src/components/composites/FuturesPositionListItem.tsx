// src/components/composites/FuturesPositionListItem.tsx
// Tier 1 Composite — Futures position card with margin health

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';
import { MarginHealthBar } from '../primitives/MarginHealthBar';
import { usePress } from '../../hooks/usePress';
import { useModeStore } from '../../stores/useModeStore';
import type { FuturesContract } from './ContractCard';

export interface FuturesPosition {
  contract: FuturesContract;
  side: 'long' | 'short';
  quantity: number;
  entryPrice: number;
  markPrice: number;
  unrealizedPL: number;
  marginUsed: number;
  marginHealth: number;
  liquidationPrice: number;
}

export interface FuturesPositionListItemProps {
  position: FuturesPosition;
  onPress?: () => void;
}

function FuturesPositionListItemComponent({
  position,
  onPress,
}: FuturesPositionListItemProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);
  const { animatedStyle, pressHandlers } = usePress('chip');

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const isLong = position.side === 'long';
  const isProfit = position.unrealizedPL >= 0;
  const plColor = isProfit ? theme.colors.gain : theme.colors.loss;
  const plSign = isProfit ? '+' : '';

  const content = (
    <GlassCard style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="headline" style={styles.symbol}>
            {position.contract.symbol}
          </Text>
          <Badge variant={isLong ? 'gain' : 'loss'}>
            {isLong ? 'LONG' : 'SHORT'}
          </Badge>
        </View>
        <Text variant="headlineBold" style={{ color: plColor, fontFamily: theme.fontFamily.mono }}>
          {plSign}€{Math.abs(position.unrealizedPL).toFixed(2)}
        </Text>
      </View>

      {/* Price row */}
      <View style={styles.priceRow}>
        <View style={styles.priceCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            Entry
          </Text>
          <Text variant="body" style={styles.metricValue}>
            {position.entryPrice.toFixed(2)}
          </Text>
        </View>
        <View style={styles.priceCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            Mark
          </Text>
          <Text variant="body" style={styles.metricValue}>
            {position.markPrice.toFixed(2)}
          </Text>
        </View>
        <View style={styles.priceCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            Qty
          </Text>
          <Text variant="body" style={styles.metricValue}>
            {position.quantity}
          </Text>
        </View>
      </View>

      {/* Margin & Liquidation */}
      <View style={styles.marginRow}>
        <View style={styles.marginCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            {mode === 'simple' ? 'Deposit' : 'Margin'}
          </Text>
          <Text variant="body" style={styles.metricValue}>
            €{position.marginUsed.toLocaleString()}
          </Text>
        </View>
        <View style={styles.marginCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            {mode === 'simple' ? 'Danger Price' : 'Liquidation'}
          </Text>
          <Text variant="body" style={styles.metricValue}>
            {position.liquidationPrice.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Margin health bar */}
      <MarginHealthBar health={position.marginHealth} height={6} />
    </GlassCard>
  );

  if (onPress) {
    return (
      <Animated.View style={animatedStyle}>
        <Pressable
          onPress={handlePress}
          {...pressHandlers}
          accessibilityLabel={`${isLong ? 'Long' : 'Short'} position ${position.contract.symbol}, P&L ${plSign}${Math.abs(position.unrealizedPL).toFixed(2)}`}
          accessibilityRole="button"
        >
          {content}
        </Pressable>
      </Animated.View>
    );
  }

  return content;
}

FuturesPositionListItemComponent.displayName = 'FuturesPositionListItem';

export const FuturesPositionListItem = memo(FuturesPositionListItemComponent);
export default FuturesPositionListItem;

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  symbol: {
    color: theme.colors.label,
  },
  priceRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  priceCol: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  marginRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  marginCol: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  metricLabel: {
    color: theme.colors.secondaryLabel,
  },
  metricValue: {
    ...theme.typography.bodyMedium,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },

}));
