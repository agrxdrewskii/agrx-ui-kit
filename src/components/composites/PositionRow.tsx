// src/components/layouts/PositionRow.tsx
// Tier 2 Layout - Row component for futures position in portfolio

import { memo } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';
import { Card } from '../primitives/Card';
import { useUnistyles } from 'react-native-unistyles';
import { useColorPalette } from '../../hooks/useColorPalette';
import { MarginHealthBar } from '../primitives/MarginHealthBar';
import type { FuturesContract } from '../composites/ContractCard';
import type { OrderSide } from '../composites/OrderHistoryItem';

export interface PositionRowProps {
  contract: FuturesContract;
  type: OrderSide;
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  unrealizedPnl: number;
  margin: number;
  liquidationPrice: number;
  onPress?: () => void;
}

function PositionRowComponent({
  contract,
  type,
  quantity,
  entryPrice,
  currentPrice,
  unrealizedPnl,
  margin,
  liquidationPrice,
  onPress,
}: PositionRowProps): React.JSX.Element {
  useUnistyles();
  const { gain, loss } = useColorPalette();

  const isLong = type === 'buy';
  const isProfit = unrealizedPnl > 0;

  const formatPercentage = (value: number) => {
    return (value * 100).toFixed(2) + '%';
  };

  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${contract.symbol} position`}>
    <Card style={styles.container}>
      <View style={styles.symbolContainer}>
        <Text variant="title3" style={styles.symbol}>
          {contract.symbol}
        </Text>
        <View style={[styles.badge, { backgroundColor: isLong ? gain : loss }]}>
          <Text variant="caption1" style={styles.badgeText}>
            {isLong ? 'LONG' : 'SHORT'}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detail}>
          <Text variant="caption1" style={styles.detailLabel}>
            Type
          </Text>
          <Text variant="headline" style={styles.detailValue}>
            {isLong ? 'Buy' : 'Sell'}
          </Text>
        </View>

        <View style={styles.detail}>
          <Text variant="caption1" style={styles.detailLabel}>
            Quantity
          </Text>
          <Text variant="headline" style={styles.detailValue}>
            {quantity.toLocaleString()}
          </Text>
        </View>

        <View style={styles.detail}>
          <Text variant="caption1" style={styles.detailLabel}>
            Entry
          </Text>
          <Text variant="headline" style={styles.detailValue}>
            €{entryPrice.toFixed(2)}
          </Text>
        </View>

        <View style={styles.detail}>
          <Text variant="caption1" style={styles.detailLabel}>
            Current
          </Text>
          <Text variant="headline" style={styles.detailValue}>
            €{currentPrice.toFixed(2)}
          </Text>
        </View>

        <View style={styles.detail}>
          <Text variant="caption1" style={styles.detailLabel}>
            Unrealized P&L
          </Text>
          <Text variant="headline" style={{ ...styles.detailValue, color: isProfit ? gain : loss }}>
            {isProfit ? '+' : '−'}€{Math.abs(unrealizedPnl).toFixed(2)}
          </Text>
        </View>

        <View style={styles.marginSection}>
          <View style={styles.marginDetail}>
            <Text variant="caption1" style={styles.marginLabel}>
              Margin
            </Text>
            <Text variant="headline" style={styles.marginValue}>
              {formatPercentage(margin)}
            </Text>
          </View>
          <View style={styles.marginDetail}>
            <Text variant="caption1" style={styles.marginLabel}>
              Margin Health
            </Text>
          </View>
          <View style={styles.marginBar}>
            <MarginHealthBar health={margin * 100} height={16} />
          </View>
        </View>

        <View style={styles.detail}>
          <Text variant="caption1" style={styles.detailLabel}>
            Liquidation Price
          </Text>
          <Text variant="headline" style={styles.detailValue}>
            €{liquidationPrice.toFixed(2)}
          </Text>
        </View>
      </View>
    </Card>
    </Pressable>
  );
}

PositionRowComponent.displayName = 'PositionRow';
export const PositionRow = memo(PositionRowComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    padding: theme.spacing.p3,
    gap: theme.spacing.p3,
  },
  symbolContainer: {
    flex: 1,
    alignItems: 'center',
  },
  symbol: {
    ...theme.typography.title3,
    color: theme.colors.label,
  },
  badge: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
  },
  badgeText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  details: {
    flex: 2,
    flexWrap: 'wrap',
    gap: theme.spacing.p2,
  },
  detail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minWidth: 120,
  },
  detailLabel: {
    ...theme.typography.caption1,
    color: theme.colors.secondaryLabel,
  },
  detailValue: {
    ...theme.typography.headline,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  marginSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.p2,
  },
  marginDetail: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  marginLabel: {
    ...theme.typography.caption1,
    color: theme.colors.secondaryLabel,
  },
  marginValue: {
    ...theme.typography.headline,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  marginBar: {
    flex: 1,
  },
}));
