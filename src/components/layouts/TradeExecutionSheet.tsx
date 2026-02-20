// src/components/layouts/TradeExecutionSheet.tsx
// Tier 2 Layout — Production-grade trade execution sheet for order placement

import React, { memo, useState, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';
import { useModeStore } from '../../stores/useModeStore';
import { SwipeToConfirmButton } from '../composites/SwipeToConfirmButton';
import { QuickAmountSelector } from '../composites/QuickAmountSelector';
import { OrderTypeSelector, type OrderType } from '../composites/OrderTypeSelector';
import { PriceInput } from '../composites/PriceInput';
import { DurationPicker, type OrderDuration } from '../composites/DurationPicker';
import { OrderBook } from '../composites/OrderBook';
import { ModeAwareLabel } from '../composites/ModeAwareLabel';
import type { OrderSide } from '../composites/OrderHistoryItem';

export interface TradeExecutionSheetProps {
  symbol: string;
  side: OrderSide;
  currentPrice: number;
  onClose: () => void;
  onOrderPlace: (order: {
    side: OrderSide;
    type: OrderType;
    quantity: number;
    price?: number;
    duration: OrderDuration;
  }) => void;
}

function TradeExecutionSheetComponent({
  symbol,
  side: initialSide,
  currentPrice,
  onClose,
  onOrderPlace,
}: TradeExecutionSheetProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);

  const [side, setSide] = useState<OrderSide>(initialSide);
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [quantity, setQuantity] = useState<number | null>(null);
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState<OrderDuration>('day');
  const [isPlacing, setIsPlacing] = useState(false);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleStopPropagation = useCallback((e: { stopPropagation: () => void }) => {
    e.stopPropagation();
  }, []);

  const handleSideBuy = useCallback(() => {
    setSide('buy');
  }, []);

  const handleSideSell = useCallback(() => {
    setSide('sell');
  }, []);

  const handleOrderTypeSelect = useCallback((type: OrderType) => {
    setOrderType(type);
  }, []);

  const handleQuantitySelect = useCallback((amount: number) => {
    setQuantity(amount);
  }, []);

  const handlePriceChange = useCallback((value: string) => {
    setPrice(value);
  }, []);

  const handleDurationSelect = useCallback((dur: OrderDuration) => {
    setDuration(dur);
  }, []);

  const handlePlaceOrder = useCallback(() => {
    if (!quantity) return;

    setIsPlacing(true);
    onOrderPlace({
      side,
      type: orderType,
      quantity,
      price: orderType !== 'market' ? parseFloat(price) : undefined,
      duration,
    });

    setTimeout(() => {
      setIsPlacing(false);
      setQuantity(null);
      setPrice('');
    }, 1000);
  }, [quantity, onOrderPlace, side, orderType, price, duration]);

  const isBuy = side === 'buy';
  const buttonText = isBuy
    ? mode === 'simple' ? 'Swipe to Buy' : `Swipe to Buy ${symbol}`
    : mode === 'simple' ? 'Swipe to Sell' : `Swipe to Sell ${symbol}`;

  return (
    <Pressable
      onPress={handleClose}
      style={styles.overlay}
      accessibilityLabel="Close trade sheet"
      accessibilityRole="button"
    >
      <Pressable
        onPress={handleStopPropagation}
        style={styles.sheetContainer}
        accessibilityRole="none"
      >
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <Text variant="title3">
              {isBuy ? 'Buy' : 'Sell'} {symbol}
            </Text>
          </View>

          {/* Side Selector */}
          <GlassCard style={styles.section}>
            <Text variant="headline" style={styles.sectionTitle}>
              Order Side
            </Text>
            <View style={styles.sideSelector}>
              <Pressable
                onPress={handleSideBuy}
                style={({ pressed }) => [
                  styles.sideButton,
                  {
                    backgroundColor: isBuy
                      ? theme.colors.gain
                      : theme.colors.tertiaryBackground,
                    borderColor: isBuy
                      ? theme.colors.gain
                      : theme.colors.separator,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
                accessibilityLabel="Buy side"
                accessibilityRole="button"
                accessibilityState={{ selected: isBuy }}
              >
                <Text
                  variant="title3"
                  style={{
                    ...theme.typography.title3,
                    color: isBuy
                      ? theme.colors.accentButtonText
                      : theme.colors.label,
                  }}
                >
                  Buy
                </Text>
              </Pressable>
              <Pressable
                onPress={handleSideSell}
                style={({ pressed }) => [
                  styles.sideButton,
                  {
                    backgroundColor: !isBuy
                      ? theme.colors.loss
                      : theme.colors.tertiaryBackground,
                    borderColor: !isBuy
                      ? theme.colors.loss
                      : theme.colors.separator,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
                accessibilityLabel="Sell side"
                accessibilityRole="button"
                accessibilityState={{ selected: !isBuy }}
              >
                <Text
                  variant="title3"
                  style={{
                    ...theme.typography.title3,
                    color: !isBuy
                      ? theme.colors.accentButtonText
                      : theme.colors.label,
                  }}
                >
                  Sell
                </Text>
              </Pressable>
            </View>
          </GlassCard>

          {/* Order Type Selector */}
          <GlassCard style={styles.section}>
            <Text variant="headline" style={styles.sectionTitle}>
              Order Type
            </Text>
            <OrderTypeSelector selected={orderType} onSelect={handleOrderTypeSelect} side={side} />
          </GlassCard>

          {/* Quick Amount Selector (for market orders) */}
          {orderType === 'market' && (
            <GlassCard style={styles.section}>
              <Text variant="headline" style={styles.sectionTitle}>
                <ModeAwareLabel simple="Amount" advanced="Quantity" />
              </Text>
              <QuickAmountSelector selected={quantity} onSelect={handleQuantitySelect} />
            </GlassCard>
          )}

          {/* Price Input (for limit/stop-loss) */}
          {(orderType === 'limit' || orderType === 'stopLoss') && (
            <GlassCard style={styles.section}>
              <Text variant="headline" style={styles.sectionTitle}>
                {orderType === 'limit' ? 'Limit Price' : 'Trigger Price'}
              </Text>
              <PriceInput
                value={price}
                onChange={handlePriceChange}
                placeholder={currentPrice.toFixed(2)}
              />
            </GlassCard>
          )}

          {/* Duration Picker (for limit orders) */}
          {orderType === 'limit' && (
            <GlassCard style={styles.section}>
              <Text variant="headline" style={styles.sectionTitle}>
                Duration
              </Text>
              <DurationPicker selected={duration} onSelect={handleDurationSelect} />
            </GlassCard>
          )}

          {/* Order Book (Advanced mode only) */}
          {mode === 'advanced' && (
            <GlassCard style={styles.section}>
              <Text variant="headline" style={styles.sectionTitle}>
                Level 2 Data
              </Text>
              <OrderBook bids={[]} asks={[]} />
            </GlassCard>
          )}

          {/* Swipe to Confirm Button */}
          <View style={styles.confirmContainer}>
            <SwipeToConfirmButton
              text={buttonText}
              onConfirm={handlePlaceOrder}
              disabled={isPlacing || !quantity}
              variant={isBuy ? 'buy' : 'sell'}
            />
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Pressable>
    </Pressable>
  );
}

TradeExecutionSheetComponent.displayName = 'TradeExecutionSheet';

export const TradeExecutionSheet = memo(TradeExecutionSheetComponent);

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.background,
    justifyContent: 'flex-end',
  } satisfies ViewStyle,
  sheetContainer: {
    backgroundColor: theme.colors.secondaryBackground,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    maxHeight: '90%',
  },
  content: {
    padding: theme.spacing.cardPadding,
  },
  header: {
    alignItems: 'center',
    paddingBottom: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
    marginBottom: theme.spacing.p3,
  },
  section: {
    padding: theme.spacing.p3,
    marginBottom: theme.spacing.p3,
  },
  sectionTitle: {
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
    borderWidth: 0.5,
    minHeight: 48,
  },
  confirmContainer: {
    paddingTop: theme.spacing.p3,
  },
  bottomSpacer: {
    height: theme.spacing.p6,
  },
}));
