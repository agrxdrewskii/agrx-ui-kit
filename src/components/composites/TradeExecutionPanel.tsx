// src/components/composites/TradeExecutionPanel.tsx
// Tier 1 Composite - Trade execution panel for demo mode

import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { memo, useState, useCallback } from 'react';
import { Text } from '../primitives';
import { Card } from '../primitives/Card';
import { Button } from '../primitives/Button';
import { useUnistyles } from 'react-native-unistyles';
import { SwipeToConfirmButton } from './SwipeToConfirmButton';
import { ModeAwareLabel } from './ModeAwareLabel';
import { useModeStore } from '../../stores/useModeStore';

export interface DemoTrade {
  symbol: string;
  type: 'long' | 'short';
  quantity: number;
  price: number;
  orderType: 'market' | 'limit';
}

export interface TradeExecutionPanelProps {
  symbol: string;
  currentPrice: number;
  onTradeExecute: (trade: DemoTrade) => void;
}

function TradeExecutionPanelComponent({
  symbol,
  currentPrice,
  onTradeExecute,
}: TradeExecutionPanelProps): React.JSX.Element {
  useUnistyles();
  const mode = useModeStore((s) => s.mode);
  const [side, setSide] = useState<'long' | 'short'>('long');
  const [quantity, setQuantity] = useState<number>(1);
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [isExecuting, setIsExecuting] = useState(false);

  const handleExecuteTrade = useCallback(() => {
    if (!quantity || quantity < 1) return;

    setIsExecuting(true);
    onTradeExecute({
      symbol,
      type: side,
      quantity,
      price: currentPrice,
      orderType,
    });

    setTimeout(() => {
      setIsExecuting(false);
    }, 1000);
  }, [quantity, symbol, side, currentPrice, orderType, onTradeExecute]);

  const handleSelectLong = useCallback(() => setSide('long'), []);
  const handleSelectShort = useCallback(() => setSide('short'), []);
  const handleSelectMarket = useCallback(() => setOrderType('market'), []);
  const handleSelectLimit = useCallback(() => setOrderType('limit'), []);
  const handleDecrementQuantity = useCallback(() => setQuantity((prev) => Math.max(1, prev - 1)), []);
  const handleIncrementQuantity = useCallback(() => setQuantity((prev) => prev + 1), []);

  const isLong = side === 'long';
  const buttonText = isLong
    ? mode === 'simple' ? 'Swipe to Buy' : 'Swipe to Go Long'
    : mode === 'simple' ? 'Swipe to Sell' : 'Swipe to Short';

  return (
    <View style={styles.container}>
      {/* Side Selector */}
      <Card style={styles.section}>
        <Text variant="headline" style={styles.sectionTitle}>
          Position Direction
        </Text>
        <View style={styles.sideSelector}>
          <Pressable
            style={[styles.sideButton, side === 'long' && styles.sideButtonActive]}
            onPress={handleSelectLong}
            accessibilityRole="button"
            accessibilityLabel="Select long position"
            accessibilityState={{ selected: side === 'long' }}
          >
            <Text variant="title3" style={side === 'long' ? styles.sideTextActive : styles.sideText}>
              <ModeAwareLabel simple="Buy" advanced="Long" />
            </Text>
          </Pressable>
          <Pressable
            style={[styles.sideButton, side === 'short' && styles.sideButtonActive]}
            onPress={handleSelectShort}
            accessibilityRole="button"
            accessibilityLabel="Select short position"
            accessibilityState={{ selected: side === 'short' }}
          >
            <Text variant="title3" style={side === 'short' ? styles.sideTextActive : styles.sideText}>
              <ModeAwareLabel simple="Sell" advanced="Short" />
            </Text>
          </Pressable>
        </View>
      </Card>

      {/* Order Type - Advanced Mode Only */}
      {mode === 'advanced' && (
        <Card style={styles.section}>
          <Text variant="headline" style={styles.sectionTitle}>
            Order Type
          </Text>
          <View style={styles.orderTypeSelector}>
            <Pressable
              style={[styles.orderTypeButton, orderType === 'market' && styles.orderTypeButtonActive]}
              onPress={handleSelectMarket}
              accessibilityRole="button"
              accessibilityLabel="Select market order"
              accessibilityState={{ selected: orderType === 'market' }}
            >
              <Text variant="headline" style={orderType === 'market' ? styles.orderTypeTextActive : styles.orderTypeText}>
                Market
              </Text>
            </Pressable>
            <Pressable
              style={[styles.orderTypeButton, orderType === 'limit' && styles.orderTypeButtonActive]}
              onPress={handleSelectLimit}
              accessibilityRole="button"
              accessibilityLabel="Select limit order"
              accessibilityState={{ selected: orderType === 'limit' }}
            >
              <Text variant="headline" style={orderType === 'limit' ? styles.orderTypeTextActive : styles.orderTypeText}>
                Limit
              </Text>
            </Pressable>
          </View>
        </Card>
      )}

      {/* Quantity Selector */}
      <Card style={styles.section}>
        <Text variant="headline" style={styles.sectionTitle}>
          Quantity
        </Text>
        <View style={styles.quantityContainer}>
          <Button
            variant="outline"
            size="sm"
            onPress={handleDecrementQuantity}
          >
            <Text variant="headline">-</Text>
          </Button>
          <Text variant="title3" style={styles.quantityDisplay}>
            {quantity}
          </Text>
          <Button
            variant="outline"
            size="sm"
            onPress={handleIncrementQuantity}
          >
            <Text variant="headline">+</Text>
          </Button>
        </View>
      </Card>

      {/* Price Info */}
      <Card style={styles.section}>
        <View style={styles.priceRow}>
          <View style={styles.priceItem}>
            <Text variant="caption1" style={styles.priceLabel}>
              Last
            </Text>
            <Text variant="headline" style={styles.priceValue}>
              €{currentPrice.toFixed(2)}
            </Text>
          </View>
          <View style={styles.priceItem}>
            <Text variant="caption1" style={styles.priceLabel}>
              Est. Total
            </Text>
            <Text variant="headline" style={styles.priceValue}>
              €{(currentPrice * quantity).toFixed(2)}
            </Text>
          </View>
        </View>
      </Card>

      {/* Swipe to Execute Button */}
      <View style={styles.executeContainer}>
        <SwipeToConfirmButton
          text={buttonText}
          onConfirm={handleExecuteTrade}
          disabled={isExecuting}
          variant={isLong ? 'buy' : 'sell'}
        />
      </View>
    </View>
  );
}

TradeExecutionPanelComponent.displayName = 'TradeExecutionPanel';
export const TradeExecutionPanel = memo(TradeExecutionPanelComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  section: {
    gap: theme.spacing.p3,
  },
  sectionTitle: {
    ...theme.typography.headline,
    color: theme.colors.secondaryLabel,
    marginBottom: theme.spacing.p2,
  },
  sideSelector: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  sideButton: {
    flex: 1,
    paddingVertical: theme.spacing.p2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    minHeight: 48,
  },
  sideButtonActive: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accent,
  },
  sideText: {
    ...theme.typography.title3,
    color: theme.colors.label,
  },
  sideTextActive: {
    ...theme.typography.title3,
    color: theme.colors.accentButtonText,
  },
  orderTypeSelector: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  orderTypeButton: {
    flex: 1,
    paddingVertical: theme.spacing.p2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    minHeight: 44,
  },
  orderTypeButtonActive: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accent,
  },
  orderTypeText: {
    ...theme.typography.headline,
    color: theme.colors.secondaryLabel,
  },
  orderTypeTextActive: {
    ...theme.typography.bodyMedium,
    color: theme.colors.accentButtonText,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p3,
  },
  quantityDisplay: {
    ...theme.typography.title3,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
    paddingHorizontal: theme.spacing.p4,
  },
  priceRow: {
    gap: theme.spacing.p3,
  },
  priceItem: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  priceLabel: {
    ...theme.typography.caption1,
    color: theme.colors.secondaryLabel,
  },
  priceValue: {
    ...theme.typography.headline,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  executeContainer: {
    paddingTop: theme.spacing.p3,
  },
}));
