// src/components/composites/ContractCard.tsx
// Tier 1 Composite — Futures contract details card with Buy/Sell actions

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';
import { usePress } from '../../hooks/usePress';
import { useModeStore } from '../../stores/useModeStore';

export interface FuturesContract {
  id: string;
  symbol: string;
  name: string;
  lastPrice: number;
  change: number;
  bid: number;
  ask: number;
  volume: number;
  openInterest: number;
  tickSize: number;
  multiplier: number;
  marginRequired: number;
  expiry: string;
}

export interface ContractCardProps {
  contract: FuturesContract;
  onBuy?: () => void;
  onSell?: () => void;
}

function ContractCardComponent({
  contract,
  onBuy,
  onSell,
}: ContractCardProps): React.JSX.Element {
  useUnistyles();
  const mode = useModeStore((s) => s.mode);
  const { animatedStyle: buyAnimatedStyle, pressHandlers: buyPressHandlers } = usePress('chip');
  const { animatedStyle: sellAnimatedStyle, pressHandlers: sellPressHandlers } = usePress('chip');

  const handleBuy = useCallback(() => {
    onBuy?.();
  }, [onBuy]);

  const handleSell = useCallback(() => {
    onSell?.();
  }, [onSell]);

  const expiryLabel = useMemo(() => {
    const d = new Date(contract.expiry);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }, [contract.expiry]);

  const changeVariant = contract.change >= 0 ? 'gain' : 'loss';
  const changeText = `${contract.change >= 0 ? '+' : '−'}${Math.abs(contract.change).toFixed(2)}%`;

  return (
    <GlassCard style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="title3" style={styles.symbol}>
            {contract.symbol}
          </Text>
          <Text variant="caption1" style={styles.expiry}>
            Expires {expiryLabel}
          </Text>
        </View>
        <Badge variant={changeVariant} mono>{changeText}</Badge>
      </View>

      {/* Price row */}
      <View style={styles.priceRow}>
        <View style={styles.priceCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            Last
          </Text>
          <Text variant="headline" style={styles.priceValue}>
            {contract.lastPrice.toFixed(2)}
          </Text>
        </View>
        <View style={styles.priceCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            Bid
          </Text>
          <Text variant="headline" style={styles.priceValue}>
            {contract.bid.toFixed(2)}
          </Text>
        </View>
        <View style={styles.priceCol}>
          <Text variant="caption1" style={styles.metricLabel}>
            Ask
          </Text>
          <Text variant="headline" style={styles.priceValue}>
            {contract.ask.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Metrics row */}
      <View style={styles.metricsRow}>
        <View style={styles.metricItem}>
          <Text variant="caption1" style={styles.metricLabel}>
            Volume
          </Text>
          <Text variant="caption1" style={styles.metricValue}>
            {contract.volume.toLocaleString()}
          </Text>
        </View>
        <View style={styles.metricItem}>
          <Text variant="caption1" style={styles.metricLabel}>
            OI
          </Text>
          <Text variant="caption1" style={styles.metricValue}>
            {contract.openInterest.toLocaleString()}
          </Text>
        </View>
        <View style={styles.metricItem}>
          <Text variant="caption1" style={styles.metricLabel}>
            Tick
          </Text>
          <Text variant="caption1" style={styles.metricValue}>
            {contract.tickSize}
          </Text>
        </View>
      </View>

      {/* Margin section */}
      <View style={styles.marginSection}>
        <Text variant="caption1" style={styles.metricLabel}>
          {mode === 'simple' ? 'Deposit Required' : 'Initial Margin'}
        </Text>
        <Text variant="headline" style={styles.marginValue}>
          €{contract.marginRequired.toLocaleString()}
        </Text>
      </View>

      {/* Action buttons */}
      <View style={styles.actions}>
        <Animated.View style={[{ flex: 1 }, buyAnimatedStyle]}>
          <Pressable
            onPress={handleBuy}
            {...buyPressHandlers}
            style={[styles.actionButton, styles.buyButton]}
            accessibilityLabel={`Buy ${contract.symbol}`}
            accessibilityRole="button"
          >
            <Text variant="headline" style={styles.buyText}>
              Buy
            </Text>
          </Pressable>
        </Animated.View>
        <Animated.View style={[{ flex: 1 }, sellAnimatedStyle]}>
          <Pressable
            onPress={handleSell}
            {...sellPressHandlers}
            style={[styles.actionButton, styles.sellButton]}
            accessibilityLabel={`Sell ${contract.symbol}`}
            accessibilityRole="button"
          >
            <Text variant="headline" style={styles.sellText}>
              Sell
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </GlassCard>
  );
}

ContractCardComponent.displayName = 'ContractCard';

export const ContractCard = memo(ContractCardComponent);
export default ContractCard;

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  symbol: {
    color: theme.colors.label,
  },
  expiry: {
    color: theme.colors.tertiaryLabel,
  },
  priceRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  priceCol: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  priceValue: {
    color: theme.colors.label,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  metricItem: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  metricLabel: {
    color: theme.colors.secondaryLabel,
  },
  metricValue: {
    ...theme.typography.caption1Medium,
    color: theme.colors.label,
  },
  marginSection: {
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    gap: theme.spacing.p1,
  },
  marginValue: {
    color: theme.colors.label,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    paddingTop: theme.spacing.p2,
  },
  actionButton: {
    height: 48,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyButton: {
    backgroundColor: theme.colors.gain,
  },
  sellButton: {
    backgroundColor: theme.colors.loss,
  },
  buyText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
  sellText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },

}));
