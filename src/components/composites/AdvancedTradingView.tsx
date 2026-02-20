// src/components/composites/AdvancedTradingView.tsx
// Tier 1 Composite — Advanced trading view for experienced users

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { PriceTicker } from '../primitives/PriceTicker';
import { OrderTypeSelector, type OrderType } from './OrderTypeSelector';
import { PriceInput } from './PriceInput';
import { DurationPicker, type OrderDuration } from './DurationPicker';
import { OrderBook, type OrderBookLevel } from './OrderBook';
import { SwipeToConfirmButton } from './SwipeToConfirmButton';
import { GlassCard, Text, Input } from '../primitives';

export interface AdvancedTradingViewProps {
  symbol?: string;
  name?: string;
  price?: number;
  change?: number;
  changePercent?: number;
  onOrderPlace?: (order: {
    type: OrderType;
    side: 'buy' | 'sell';
    quantity: number;
    price?: number;
    duration: OrderDuration;
  }) => void;
}

const MOCK_BIDS: OrderBookLevel[] = [
  { price: 16.60, quantity: 1200 },
  { price: 16.58, quantity: 850 },
  { price: 16.55, quantity: 2100 },
  { price: 16.52, quantity: 600 },
  { price: 16.50, quantity: 3400 },
];

const MOCK_ASKS: OrderBookLevel[] = [
  { price: 16.64, quantity: 900 },
  { price: 16.66, quantity: 1500 },
  { price: 16.68, quantity: 700 },
  { price: 16.70, quantity: 2800 },
  { price: 16.72, quantity: 1100 },
];

function AdvancedTradingViewComponent({
  symbol = 'OPAP',
  name = 'OPAP S.A.',
  price = 16.62,
  change = 0.24,
  changePercent = 1.47,
  onOrderPlace,
}: AdvancedTradingViewProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [quantity, setQuantity] = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [duration, setDuration] = useState<OrderDuration>('day');

  const handleSideBuy = useCallback(() => {
    setSide('buy');
  }, []);

  const handleSideSell = useCallback(() => {
    setSide('sell');
  }, []);

  const handleOrderTypeSelect = useCallback((type: OrderType) => {
    setOrderType(type);
  }, []);

  const handleQuantityChange = useCallback((text: string) => {
    // Allow only numeric input
    const cleaned = text.replace(/[^0-9]/g, '');
    setQuantity(cleaned);
  }, []);

  const handleLimitPriceChange = useCallback((value: string) => {
    setLimitPrice(value);
  }, []);

  const handleDurationSelect = useCallback((dur: OrderDuration) => {
    setDuration(dur);
  }, []);

  const parsedQuantity = useMemo(() => {
    const n = parseInt(quantity, 10);
    return isNaN(n) ? 0 : n;
  }, [quantity]);

  const handleConfirm = useCallback(() => {
    if (parsedQuantity <= 0 || !onOrderPlace) return;
    onOrderPlace({
      type: orderType,
      side,
      quantity: parsedQuantity,
      price: orderType !== 'market' ? parseFloat(limitPrice) || undefined : undefined,
      duration,
    });
  }, [parsedQuantity, onOrderPlace, orderType, side, limitPrice, duration]);

  const isBuy = side === 'buy';
  const buttonText = `Swipe to ${isBuy ? 'Buy' : 'Sell'} ${symbol}`;
  const showPriceInput = orderType === 'limit' || orderType === 'stopLoss';
  const showDuration = orderType === 'limit';

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      {/* Price Ticker */}
      <PriceTicker
        symbol={symbol}
        name={name}
        price={price}
        change={change}
        changePercent={changePercent}
      />

      {/* Buy / Sell Toggle */}
      <GlassCard>
        <Text variant="headline" style={styles.sectionLabel}>
          Side
        </Text>
        <View style={styles.sideToggle}>
          <Pressable
            onPress={handleSideBuy}
            style={({ pressed }) => [
              styles.sideButton,
              {
                backgroundColor: isBuy
                  ? theme.colors.gain
                  : theme.colors.tertiaryBackground,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            accessibilityLabel="Buy"
            accessibilityRole="button"
            accessibilityState={{ selected: isBuy }}
          >
            <Text
              variant="title3"
              style={{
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
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            accessibilityLabel="Sell"
            accessibilityRole="button"
            accessibilityState={{ selected: !isBuy }}
          >
            <Text
              variant="title3"
              style={{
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

      {/* Order Type */}
      <GlassCard>
        <Text variant="headline" style={styles.sectionLabel}>
          Order Type
        </Text>
        <OrderTypeSelector
          selected={orderType}
          onSelect={handleOrderTypeSelect}
          side={side}
        />
      </GlassCard>

      {/* Quantity Input */}
      <GlassCard>
        <Text variant="headline" style={styles.sectionLabel}>
          Quantity
        </Text>
        <Input
          value={quantity}
          onChangeText={handleQuantityChange}
          placeholder="Number of shares"
          keyboardType="numeric"
        />
      </GlassCard>

      {/* Price Input (conditional) */}
      {showPriceInput && (
        <GlassCard>
          <Text variant="headline" style={styles.sectionLabel}>
            {orderType === 'limit' ? 'Limit Price' : 'Stop Price'}
          </Text>
          <PriceInput
            value={limitPrice}
            onChange={handleLimitPriceChange}
            placeholder={price.toFixed(2)}
          />
        </GlassCard>
      )}

      {/* Duration Picker (conditional) */}
      {showDuration && (
        <GlassCard>
          <Text variant="headline" style={styles.sectionLabel}>
            Duration
          </Text>
          <DurationPicker selected={duration} onSelect={handleDurationSelect} />
        </GlassCard>
      )}

      {/* Order Book */}
      <OrderBook bids={MOCK_BIDS} asks={MOCK_ASKS} />

      {/* Swipe to Confirm */}
      <View style={styles.confirmContainer}>
        <SwipeToConfirmButton
          text={buttonText}
          onConfirm={handleConfirm}
          disabled={parsedQuantity <= 0}
          variant={isBuy ? 'buy' : 'sell'}
        />
      </View>
    </ScrollView>
  );
}

AdvancedTradingViewComponent.displayName = 'AdvancedTradingView';

export const AdvancedTradingView = memo(AdvancedTradingViewComponent);

const styles = StyleSheet.create((theme) => ({
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.p4,
    gap: theme.spacing.p3,
    paddingBottom: theme.spacing.sectionGap,
  },
  sectionLabel: {
    color: theme.colors.secondaryLabel,
    marginBottom: theme.spacing.p2,
  },
  sideToggle: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  sideButton: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    minHeight: 48,
  },
  confirmContainer: {
    paddingTop: theme.spacing.p2,
  },
}));
