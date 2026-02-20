// src/components/composites/OptionsPositionListItem.tsx
// Tier 1 Composite — Portfolio position card for an open options position

import React, { memo } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';
import { useModeStore } from '../../stores/useModeStore';

export interface OptionsPosition {
  underlying: string;
  type: 'call' | 'put';
  strike: number;
  expirationDate: string;
  quantity: number;
  costBasis: number;
  currentPrice: number;
  greeks: {
    delta: number;
    gamma: number;
    theta: number;
    vega: number;
  };
  dte: number;
}

export interface OptionsPositionListItemProps {
  position: OptionsPosition;
  onPress?: () => void;
}

function OptionsPositionListItemComponent({
  position,
  onPress,
}: OptionsPositionListItemProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);
  const isAdvanced = mode === 'advanced';

  const isCall = position.type === 'call';
  const unrealizedPnl =
    (position.currentPrice - position.costBasis) * position.quantity * 100;
  const isProfit = unrealizedPnl >= 0;

  const expiryLabel = new Date(position.expirationDate).toLocaleDateString(
    'en-US',
    { month: 'short', day: 'numeric' },
  );

  const content = (
    <GlassCard style={styles.card}>
      {/* Top row: badge + underlying + strike + expiry */}
      <View style={styles.topRow}>
        <Badge variant={isCall ? 'gain' : 'loss'}>
          {position.type.toUpperCase()}
        </Badge>
        <Text variant="headline" style={styles.underlying}>
          {position.underlying}
        </Text>
        <Text variant="caption1" style={styles.contractInfo}>
          €{position.strike.toFixed(0)} · {expiryLabel}
        </Text>
      </View>

      {/* Metrics row: quantity, cost basis, current price, P&L */}
      <View style={styles.metricsRow}>
        <View style={styles.metric}>
          <Text variant="caption2" style={styles.metricLabel}>Qty</Text>
          <Text variant="caption1" style={styles.metricValue}>
            {position.quantity}
          </Text>
        </View>
        <View style={styles.metric}>
          <Text variant="caption2" style={styles.metricLabel}>Cost</Text>
          <Text variant="caption1" style={styles.metricValue}>
            €{position.costBasis.toFixed(2)}
          </Text>
        </View>
        <View style={styles.metric}>
          <Text variant="caption2" style={styles.metricLabel}>Current</Text>
          <Text variant="caption1" style={styles.metricValue}>
            €{position.currentPrice.toFixed(2)}
          </Text>
        </View>
        <View style={styles.metric}>
          <Text variant="caption2" style={styles.metricLabel}>P&L</Text>
          <Text
            variant="caption1"
            style={{
              ...styles.metricValue,
              color: isProfit ? theme.colors.gain : theme.colors.loss,
            }}
          >
            {isProfit ? '+' : '−'}€{Math.abs(unrealizedPnl).toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Advanced mode: Greeks row + DTE */}
      {isAdvanced && (
        <View style={styles.greeksRow}>
          <View style={styles.greekItem}>
            <Text variant="caption2" style={styles.greekLabel}>Delta</Text>
            <Text variant="caption2" style={styles.greekValue}>
              {position.greeks.delta.toFixed(4)}
            </Text>
          </View>
          <View style={styles.greekItem}>
            <Text variant="caption2" style={styles.greekLabel}>Gamma</Text>
            <Text variant="caption2" style={styles.greekValue}>
              {position.greeks.gamma.toFixed(4)}
            </Text>
          </View>
          <View style={styles.greekItem}>
            <Text variant="caption2" style={styles.greekLabel}>Theta</Text>
            <Text variant="caption2" style={styles.greekValue}>
              {position.greeks.theta.toFixed(4)}
            </Text>
          </View>
          <View style={styles.greekItem}>
            <Text variant="caption2" style={styles.greekLabel}>Vega</Text>
            <Text variant="caption2" style={styles.greekValue}>
              {position.greeks.vega.toFixed(4)}
            </Text>
          </View>
          <View style={styles.dteItem}>
            <Text variant="caption2" style={styles.greekLabel}>DTE</Text>
            <Text
              variant="caption2"
              style={{
                ...styles.greekValue,
                color:
                  position.dte <= 5
                    ? theme.colors.warn
                    : theme.colors.label,
              }}
            >
              {position.dte}d
            </Text>
          </View>
        </View>
      )}
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityLabel={`${position.underlying} ${position.type} ${position.strike} position`}
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

OptionsPositionListItemComponent.displayName = 'OptionsPositionListItem';

export const OptionsPositionListItem = memo(OptionsPositionListItemComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  underlying: {
    color: theme.colors.label,
  },
  contractInfo: {
    color: theme.colors.secondaryLabel,
    marginLeft: 'auto',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  metricLabel: {
    color: theme.colors.tertiaryLabel,
  },
  metricValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  greeksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p2,
  },
  greekItem: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  greekLabel: {
    color: theme.colors.secondaryLabel,
  },
  greekValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  dteItem: {
    alignItems: 'center',
    gap: theme.spacing.p1,
    borderLeftWidth: 1,
    borderLeftColor: theme.colors.separator,
    paddingLeft: theme.spacing.p2,
  },
}));
