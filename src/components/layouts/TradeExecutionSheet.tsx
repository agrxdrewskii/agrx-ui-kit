// src/components/layouts/TradeExecutionSheet.tsx
// Tier 2 Layout — Full-flow trade execution sheet (Phases 1–9)
//
// Phases implemented:
//   1  Trigger / entry — receives side + symbol from outside
//   2  Action selector — sticky Buy/Sell top bar with direction qualifier
//   3  Contract spec   — symbol header, live price, underlying info
//   4  Order config    — bid/ask display, limit price input, qty stepper, order type, TIF
//   5  Risk summary    — estimated cost/credit, max profit/loss, break-even, buying power effect
//   6  Review state    — read-only confirmation card before submit
//   7  Swipe submit    — SwipeToConfirmButton (gain/loss variant)
//   8  Post-submit     — Processing → Success → Partial Fill → Error states
//   9  State reset     — "Trade Again" / "Done" CTAs

import React, { memo, useState, useCallback, useRef } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives/Text';
import { GlassCard } from '../primitives/GlassCard';
import { SwipeToConfirmButton } from '../composites/SwipeToConfirmButton';
import { OrderTypeSelector, type OrderType } from '../composites/OrderTypeSelector';
import { PriceInput } from '../composites/PriceInput';
import { DurationPicker, type OrderDuration } from '../composites/DurationPicker';
import { ModeAwareLabel } from '../composites/ModeAwareLabel';
import { useModeStore } from '../../stores/useModeStore';
import type { OrderSide } from '../composites/OrderHistoryItem';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type SubmitState = 'idle' | 'processing' | 'success' | 'partialFill' | 'error';

export interface TradeOrderResult {
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price?: number;
  duration: OrderDuration;
}

export interface TradeExecutionSheetProps {
  symbol: string;
  companyName?: string;
  side: OrderSide;
  currentPrice: number;
  change?: number;
  changePercent?: number;
  bid?: number;
  ask?: number;
  buyingPower?: number;
  onClose: () => void;
  onOrderPlace: (order: TradeOrderResult) => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// ActionToggle
// ─────────────────────────────────────────────────────────────────────────────

interface ActionToggleProps {
  side: OrderSide;
  onBuy: () => void;
  onSell: () => void;
}

const ActionToggle = memo(function ActionToggle({ side, onBuy, onSell }: ActionToggleProps) {
  const { theme } = useUnistyles();
  const isBuy = side === 'buy';
  return (
    <View style={styles.toggleContainer}>
      <Pressable
        onPress={onBuy}
        style={[styles.toggleTab, { backgroundColor: isBuy ? theme.colors.gain : theme.colors.tertiaryBackground }]}
        accessibilityRole="button"
        accessibilityLabel="Buy"
        accessibilityState={{ selected: isBuy }}
      >
        <Text variant="subheadBold" style={{ color: isBuy ? theme.colors.accentButtonText : theme.colors.secondaryLabel }}>
          Buy
        </Text>
      </Pressable>
      <Pressable
        onPress={onSell}
        style={[styles.toggleTab, { backgroundColor: !isBuy ? theme.colors.loss : theme.colors.tertiaryBackground }]}
        accessibilityRole="button"
        accessibilityLabel="Sell"
        accessibilityState={{ selected: !isBuy }}
      >
        <Text variant="subheadBold" style={{ color: !isBuy ? theme.colors.accentButtonText : theme.colors.secondaryLabel }}>
          Sell
        </Text>
      </Pressable>
    </View>
  );
});
ActionToggle.displayName = 'ActionToggle';

// ─────────────────────────────────────────────────────────────────────────────
// BidAskRow
// ─────────────────────────────────────────────────────────────────────────────

interface BidAskRowProps {
  bid?: number;
  ask?: number;
  mark?: number;
}

const BidAskRow = memo(function BidAskRow({ bid, ask, mark }: BidAskRowProps) {
  const { theme } = useUnistyles();
  if (bid === undefined || ask === undefined) return null;
  const spread = (ask - bid).toFixed(2);
  return (
    <View style={styles.bidAskContainer}>
      <View style={styles.bidAskCol}>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>BID</Text>
        <Text variant="title3" style={{ color: theme.colors.loss, fontFamily: theme.fontFamily.monoSemiBold }}>
          {bid.toFixed(2)}
        </Text>
      </View>
      <View style={styles.bidAskMidCol}>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>SPREAD</Text>
        <Text variant="caption1" style={{ color: theme.colors.secondaryLabel, fontFamily: theme.fontFamily.mono }}>
          {spread}
        </Text>
        {mark !== undefined ? (
          <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>Mid {mark.toFixed(2)}</Text>
        ) : null}
      </View>
      <View style={styles.bidAskColRight}>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>ASK</Text>
        <Text variant="title3" style={{ color: theme.colors.gain, fontFamily: theme.fontFamily.monoSemiBold }}>
          {ask.toFixed(2)}
        </Text>
      </View>
    </View>
  );
});
BidAskRow.displayName = 'BidAskRow';

// ─────────────────────────────────────────────────────────────────────────────
// QuantityStepper
// ─────────────────────────────────────────────────────────────────────────────

interface QuantityStepperProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

const QuantityStepper = memo(function QuantityStepper({ value, onChange, min = 1, max = 9999 }: QuantityStepperProps) {
  const { theme } = useUnistyles();
  const atMin = value <= min;
  const atMax = value >= max;
  const decrement = useCallback(() => { if (!atMin) onChange(value - 1); }, [value, atMin, onChange]);
  const increment = useCallback(() => { if (!atMax) onChange(value + 1); }, [value, atMax, onChange]);
  return (
    <View style={styles.stepperContainer}>
      <Pressable
        onPress={decrement}
        disabled={atMin}
        style={[styles.stepperBtn, { opacity: atMin ? 0.35 : 1 }]}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        accessibilityState={{ disabled: atMin }}
      >
        <Ionicons name="remove" size={20} color={atMin ? theme.colors.quaternaryLabel : theme.colors.label} />
      </Pressable>
      <View style={styles.stepperValue}>
        <Text variant="title3" style={{ fontFamily: theme.fontFamily.monoSemiBold, color: theme.colors.label }}>{value}</Text>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>
          <ModeAwareLabel simple="shares" advanced="contracts" />
        </Text>
      </View>
      <Pressable
        onPress={increment}
        disabled={atMax}
        style={[styles.stepperBtn, { opacity: atMax ? 0.35 : 1 }]}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        accessibilityState={{ disabled: atMax }}
      >
        <Ionicons name="add" size={20} color={atMax ? theme.colors.quaternaryLabel : theme.colors.label} />
      </Pressable>
    </View>
  );
});
QuantityStepper.displayName = 'QuantityStepper';

// ─────────────────────────────────────────────────────────────────────────────
// SummaryRow
// ─────────────────────────────────────────────────────────────────────────────

interface SummaryRowProps {
  label: string;
  value: string;
  valueColor?: string;
  emphasized?: boolean;
  isLast?: boolean;
}

const SummaryRow = memo(function SummaryRow({ label, value, valueColor, emphasized, isLast }: SummaryRowProps) {
  const { theme } = useUnistyles();
  return (
    <View
      style={[
        styles.summaryRow,
        emphasized ? styles.summaryRowEmphasized : undefined,
        !isLast ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.separator } : undefined,
      ]}
    >
      <Text
        variant={emphasized ? 'subheadSemiBold' : 'caption1'}
        style={{ color: emphasized ? theme.colors.label : theme.colors.secondaryLabel }}
      >
        {label}
      </Text>
      <Text
        variant={emphasized ? 'subheadBold' : 'footnoteSemiBold'}
        style={{ fontFamily: emphasized ? theme.fontFamily.monoSemiBold : theme.fontFamily.mono, color: valueColor ?? theme.colors.label }}
      >
        {value}
      </Text>
    </View>
  );
});
SummaryRow.displayName = 'SummaryRow';

// ─────────────────────────────────────────────────────────────────────────────
// Post-submit view
// ─────────────────────────────────────────────────────────────────────────────

interface PostSubmitViewProps {
  state: 'processing' | 'success' | 'partialFill' | 'error';
  symbol: string;
  quantity: number;
  side: OrderSide;
  price?: string;
  orderId?: string;
  filledQty?: number;
  errorMessage?: string;
  onDone: () => void;
  onTradeAgain: () => void;
}

const PostSubmitView = memo(function PostSubmitView({
  state, symbol, quantity, side, price, orderId, filledQty, errorMessage, onDone, onTradeAgain,
}: PostSubmitViewProps) {
  const { theme } = useUnistyles();
  const isBuy = side === 'buy';

  if (state === 'processing') {
    return (
      <View style={styles.postCenter}>
        <Ionicons name="hourglass-outline" size={48} color={theme.colors.accent} />
        <Text variant="title3" style={styles.postTitle}>Submitting order…</Text>
        <Text variant="caption1" style={{ color: theme.colors.tertiaryLabel, textAlign: 'center' }}>
          Sending your order to the exchange
        </Text>
      </View>
    );
  }

  if (state === 'success') {
    return (
      <View style={styles.postCenter}>
        <View style={[styles.postIconCircle, { backgroundColor: theme.colors.gainSoft }]}>
          <Ionicons name="checkmark" size={32} color={theme.colors.gain} />
        </View>
          <Text variant="title3" style={{ textAlign: 'center', marginTop: theme.spacing.p1, color: theme.colors.gain }}>Order Placed</Text>
        <Text variant="body" style={{ color: theme.colors.label, textAlign: 'center' }}>
          {isBuy ? 'Buying' : 'Selling'} {quantity} {symbol}{price ? ` @ $${price}` : ' at market'}
        </Text>
        {orderId ? (
          <Text variant="caption1" style={{ color: theme.colors.tertiaryLabel, marginTop: theme.spacing.p1 }}>
            Order #{orderId}
          </Text>
        ) : null}
        <View style={styles.postActionRow}>
          <Pressable
            onPress={onTradeAgain}
            style={[styles.postSecondaryBtn, { borderColor: theme.colors.separator }]}
            accessibilityRole="button"
            accessibilityLabel="Trade again"
          >
            <Text variant="subheadSemiBold" style={{ color: theme.colors.label }}>Trade Again</Text>
          </Pressable>
          <Pressable
            onPress={onDone}
            style={[styles.postPrimaryBtn, { backgroundColor: theme.colors.gain }]}
            accessibilityRole="button"
            accessibilityLabel="Done"
          >
            <Text variant="subheadSemiBold" style={{ color: theme.colors.accentButtonText }}>Done</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (state === 'partialFill' && filledQty !== undefined) {
    return (
      <View style={styles.postCenter}>
        <View style={[styles.postIconCircle, { backgroundColor: theme.colors.warnSoft }]}>
          <Ionicons name="alert" size={32} color={theme.colors.warn} />
        </View>
          <Text variant="title3" style={{ textAlign: 'center', marginTop: theme.spacing.p1, color: theme.colors.warn }}>Partially Filled</Text>
        <Text variant="body" style={{ color: theme.colors.label, textAlign: 'center' }}>
          {filledQty} of {quantity} contracts filled
        </Text>
        <View style={styles.postActionRow}>
          <Pressable
            onPress={onTradeAgain}
            style={[styles.postSecondaryBtn, { borderColor: theme.colors.separator }]}
            accessibilityRole="button"
            accessibilityLabel="Cancel remaining"
          >
            <Text variant="subheadSemiBold" style={{ color: theme.colors.label }}>Cancel Remaining</Text>
          </Pressable>
          <Pressable
            onPress={onDone}
            style={[styles.postPrimaryBtn, { backgroundColor: theme.colors.accent }]}
            accessibilityRole="button"
            accessibilityLabel="Done"
          >
            <Text variant="subheadSemiBold" style={{ color: theme.colors.accentButtonText }}>Done</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.postCenter}>
      <View style={[styles.postIconCircle, { backgroundColor: theme.colors.lossSoft }]}>
        <Ionicons name="close" size={32} color={theme.colors.loss} />
      </View>
          <Text variant="title3" style={{ textAlign: 'center', marginTop: theme.spacing.p1, color: theme.colors.loss }}>Order Failed</Text>
      <Text variant="body" style={{ color: theme.colors.label, textAlign: 'center' }}>
        {errorMessage ?? 'Your order could not be placed.'}
      </Text>
      <View style={styles.postActionRow}>
        <Pressable
          onPress={onDone}
          style={[styles.postSecondaryBtn, { borderColor: theme.colors.separator }]}
          accessibilityRole="button"
          accessibilityLabel="Dismiss"
        >
          <Text variant="subheadSemiBold" style={{ color: theme.colors.label }}>Dismiss</Text>
        </Pressable>
        <Pressable
          onPress={onTradeAgain}
          style={[styles.postPrimaryBtn, { backgroundColor: theme.colors.accent }]}
          accessibilityRole="button"
          accessibilityLabel="Try again"
        >
          <Text variant="subheadSemiBold" style={{ color: theme.colors.accentButtonText }}>Try Again</Text>
        </Pressable>
      </View>
    </View>
  );
});
PostSubmitView.displayName = 'PostSubmitView';

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────

function TradeExecutionSheetComponent({
  symbol,
  companyName,
  side: initialSide,
  currentPrice,
  change,
  changePercent,
  bid,
  ask,
  buyingPower = 0,
  onClose,
  onOrderPlace,
}: TradeExecutionSheetProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);

  const [side, setSide] = useState<OrderSide>(initialSide);
  const [orderType, setOrderType] = useState<OrderType>('limit');
  const [quantity, setQuantity] = useState<number>(1);
  const [limitPrice, setLimitPrice] = useState(currentPrice.toFixed(2));
  const [duration, setDuration] = useState<OrderDuration>('day');
  const [isReviewing, setIsReviewing] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const scrollRef = useRef<ScrollView>(null);

  const isBuy = side === 'buy';
  const mark = bid !== undefined && ask !== undefined ? (bid + ask) / 2 : currentPrice;
  const effectivePrice = orderType === 'limit' && limitPrice ? parseFloat(limitPrice) : mark;
  const isValidPrice = orderType === 'market' || (limitPrice !== '' && !isNaN(parseFloat(limitPrice)));
  const estimatedTotal = effectivePrice * quantity;
  const maxLoss = isBuy ? estimatedTotal : undefined;
  const maxProfit = isBuy ? undefined : estimatedTotal;
  const breakEven = effectivePrice + (isBuy ? 1 : -1) * effectivePrice * 0.01;
  const remainingBuyingPower = buyingPower - estimatedTotal;
  const qualifier = isBuy ? 'Buy to Open' : 'Sell to Open';
  const priceColor = changePercent === undefined
    ? theme.colors.secondaryLabel
    : changePercent >= 0 ? theme.colors.gain : theme.colors.loss;

  const handleSideBuy = useCallback(() => { setSide('buy'); setIsReviewing(false); }, []);
  const handleSideSell = useCallback(() => { setSide('sell'); setIsReviewing(false); }, []);
  const handleOrderTypeSelect = useCallback((t: OrderType) => {
    setOrderType(t);
    setLimitPrice(t === 'limit' || t === 'stopLoss' ? currentPrice.toFixed(2) : '');
    setIsReviewing(false);
  }, [currentPrice]);
  const handleQuantityChange = useCallback((v: number) => { setQuantity(v); setIsReviewing(false); }, []);
  const handlePriceChange = useCallback((v: string) => { setLimitPrice(v); setIsReviewing(false); }, []);
  const handleDurationSelect = useCallback((d: OrderDuration) => { setDuration(d); }, []);
  const handleReview = useCallback(() => {
    setIsReviewing(true);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, []);
  const handleEdit = useCallback(() => { setIsReviewing(false); }, []);
  const handlePlaceOrder = useCallback(() => {
    setSubmitState('processing');
    setTimeout(() => { setSubmitState('success'); }, 1200);
    onOrderPlace({ side, type: orderType, quantity, price: orderType !== 'market' ? parseFloat(limitPrice) : undefined, duration });
  }, [side, orderType, quantity, limitPrice, duration, onOrderPlace]);
  const handleDone = useCallback(() => { onClose(); }, [onClose]);
  const handleTradeAgain = useCallback(() => {
    setSubmitState('idle');
    setIsReviewing(false);
    setQuantity(1);
    setLimitPrice(currentPrice.toFixed(2));
  }, [currentPrice]);
  const handleStopPropagation = useCallback((e: { stopPropagation: () => void }) => { e.stopPropagation(); }, []);

  const swipeText = isBuy
    ? mode === 'simple' ? 'Swipe to Buy' : `Swipe to Buy ${symbol}`
    : mode === 'simple' ? 'Swipe to Sell' : `Swipe to Sell ${symbol}`;
  const canSubmit = isValidPrice && quantity > 0;

  if (submitState !== 'idle') {
    return (
      <Pressable onPress={handleDone} style={styles.overlay} accessibilityLabel="Close trade sheet" accessibilityRole="button">
        <Pressable onPress={handleStopPropagation} style={styles.sheetContainer} accessibilityRole="none">
          <View style={styles.dragHandle} />
          <PostSubmitView
            state={submitState}
            symbol={symbol}
            quantity={quantity}
            side={side}
            price={orderType !== 'market' ? limitPrice : undefined}
            orderId="ORD-448291"
            filledQty={submitState === 'partialFill' ? Math.floor(quantity / 2) : undefined}
            onDone={handleDone}
            onTradeAgain={handleTradeAgain}
          />
        </Pressable>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={handleDone} style={styles.overlay} accessibilityLabel="Close trade sheet" accessibilityRole="button">
      <Pressable onPress={handleStopPropagation} style={styles.sheetContainer} accessibilityRole="none">
        <View style={styles.dragHandle} />

        {/* ── Sticky Action Header ── */}
        <View style={styles.stickyHeader}>
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <Text variant="title3" style={{ color: theme.colors.label }}>{symbol}</Text>
              {companyName ? (
                <Text variant="caption1" style={{ color: theme.colors.tertiaryLabel }}>{companyName}</Text>
              ) : null}
            </View>
            <View style={styles.headerCenter}>
              <ActionToggle side={side} onBuy={handleSideBuy} onSell={handleSideSell} />
            </View>
            <Pressable onPress={handleDone} style={styles.closeBtn} accessibilityRole="button" accessibilityLabel="Close" hitSlop={8}>
              <Ionicons name="close" size={22} color={theme.colors.secondaryLabel} />
            </Pressable>
          </View>
          <Text variant="caption1" style={{ marginTop: theme.spacing.p1, paddingLeft: theme.spacing.p1, color: theme.colors.tertiaryLabel }}>{qualifier}</Text>
        </View>

        <ScrollView ref={scrollRef} style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {/* Price Header */}
          <View style={styles.priceHeader}>
            <Text variant="title1" style={{ fontFamily: theme.fontFamily.monoSemiBold, color: theme.colors.label }}>
              ${currentPrice.toFixed(2)}
            </Text>
            {change !== undefined && changePercent !== undefined ? (
              <View style={styles.priceChangeRow}>
                <Text variant="footnote" style={{ fontFamily: theme.fontFamily.mono, color: priceColor }}>
                  {change >= 0 ? '+' : ''}{change.toFixed(2)}
                </Text>
                <Text variant="footnote" style={{ fontFamily: theme.fontFamily.mono, color: priceColor }}>
                  ({changePercent >= 0 ? '+' : ''}{changePercent.toFixed(2)}%)
                </Text>
              </View>
            ) : null}
          </View>

          {/* Bid / Ask */}
          {bid !== undefined || ask !== undefined ? <BidAskRow bid={bid} ask={ask} mark={mark} /> : null}

          {/* Order Type */}
          {!isReviewing ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>Order Type</Text>
              <OrderTypeSelector selected={orderType} onSelect={handleOrderTypeSelect} side={side} />
            </GlassCard>
          ) : null}

          {/* Limit Price */}
          {!isReviewing && (orderType === 'limit' || orderType === 'stopLoss') ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>
                {orderType === 'limit' ? 'Limit Price' : 'Trigger Price'}
              </Text>
              <PriceInput value={limitPrice} onChange={handlePriceChange} placeholder={currentPrice.toFixed(2)} currency="$" />
            </GlassCard>
          ) : null}

          {/* Quantity */}
          {!isReviewing ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>
                <ModeAwareLabel simple="Amount" advanced="Contracts" />
              </Text>
              <QuantityStepper value={quantity} onChange={handleQuantityChange} />
            </GlassCard>
          ) : null}

          {/* TIF (advanced + limit only) */}
          {!isReviewing && orderType === 'limit' && mode === 'advanced' ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>Time in Force</Text>
              <DurationPicker selected={duration} onSelect={handleDurationSelect} />
            </GlassCard>
          ) : null}

          {/* Order Summary */}
          {!isReviewing ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>
                <ModeAwareLabel simple="Summary" advanced="Order Summary" />
              </Text>
              <SummaryRow
                label={isBuy ? 'Estimated Cost' : 'Estimated Credit'}
                value={`$${estimatedTotal.toFixed(2)}`}
                valueColor={isBuy ? theme.colors.loss : theme.colors.gain}
                emphasized
              />
              {mode === 'advanced' ? (
                <>
                  {maxLoss !== undefined ? <SummaryRow label="Max Loss" value={`$${maxLoss.toFixed(2)}`} valueColor={theme.colors.loss} /> : null}
                  {maxProfit !== undefined ? <SummaryRow label="Max Profit" value={`$${maxProfit.toFixed(2)}`} valueColor={theme.colors.gain} /> : null}
                  <SummaryRow label="Break-even" value={`$${breakEven.toFixed(2)}`} />
                  <SummaryRow
                    label="Buying Power After"
                    value={remainingBuyingPower >= 0 ? `$${remainingBuyingPower.toFixed(2)}` : 'Insufficient'}
                    valueColor={remainingBuyingPower < 0 ? theme.colors.loss : theme.colors.secondaryLabel}
                  />
                  <SummaryRow label="Commission" value="$0.00" isLast />
                </>
              ) : null}
            </GlassCard>
          ) : null}

          {/* Review Card */}
          {isReviewing ? (
            <GlassCard style={styles.reviewCard}>
              <View style={styles.reviewHeaderRow}>
                <Ionicons name="document-text-outline" size={18} color={theme.colors.accent} />
                <Text variant="subheadSemiBold" style={{ color: theme.colors.label }}>Review Order</Text>
              </View>
              <View style={styles.reviewBody}>
                <View style={[styles.reviewContractRow, { borderBottomColor: theme.colors.separator }]}>
                  <View style={[styles.reviewSideBadge, { backgroundColor: isBuy ? theme.colors.gainSoft : theme.colors.lossSoft }]}>
                    <Text variant="caption1SemiBold" style={{ color: isBuy ? theme.colors.gain : theme.colors.loss }}>
                      {isBuy ? 'BUY' : 'SELL'}
                    </Text>
                  </View>
                  <Text variant="subheadSemiBold" style={{ color: theme.colors.label, flex: 1 }}>{quantity} × {symbol}</Text>
                  <Text variant="caption1" style={{ color: theme.colors.tertiaryLabel }}>{qualifier}</Text>
                </View>
                <SummaryRow label="Order Type" value={orderType === 'market' ? 'Market' : orderType === 'limit' ? 'Limit' : 'Stop'} />
                {orderType !== 'market' && limitPrice ? (
                  <SummaryRow label={orderType === 'limit' ? 'Limit Price' : 'Trigger Price'} value={`$${parseFloat(limitPrice).toFixed(2)}`} />
                ) : null}
                {orderType === 'limit' && mode === 'advanced' ? (
                  <SummaryRow label="Time in Force" value={duration === 'day' ? 'Day' : 'GTC'} />
                ) : null}
                <SummaryRow
                  label={isBuy ? 'Estimated Cost' : 'Estimated Credit'}
                  value={`$${estimatedTotal.toFixed(2)}`}
                  valueColor={isBuy ? theme.colors.loss : theme.colors.gain}
                  emphasized
                />
                {mode === 'advanced' && buyingPower > 0 ? (
                  <SummaryRow
                    label="Buying Power After"
                    value={remainingBuyingPower >= 0 ? `$${remainingBuyingPower.toFixed(2)}` : 'Insufficient'}
                    valueColor={remainingBuyingPower < 0 ? theme.colors.loss : theme.colors.secondaryLabel}
                    isLast
                  />
                ) : null}
              </View>
              {mode === 'advanced' ? (
                  <Text variant="caption2" style={{ lineHeight: 16, marginTop: theme.spacing.p2, paddingTop: theme.spacing.p2, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.colors.separator, color: theme.colors.quaternaryLabel }}>
                  Options trading involves risk and may not be suitable for all investors.
                </Text>
              ) : null}
            </GlassCard>
          ) : null}

          {/* Review CTA */}
          {!isReviewing && canSubmit ? (
            <Pressable
              onPress={handleReview}
              style={[styles.reviewBtn, { backgroundColor: theme.colors.accent }]}
              accessibilityRole="button"
              accessibilityLabel="Review order"
            >
              <Text variant="subheadSemiBold" style={{ color: theme.colors.accentButtonText }}>Review Order</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.colors.accentButtonText} />
            </Pressable>
          ) : null}

          {/* Edit CTA */}
          {isReviewing ? (
            <Pressable onPress={handleEdit} style={styles.editBtn} accessibilityRole="button" accessibilityLabel="Edit order">
              <Ionicons name="arrow-back" size={16} color={theme.colors.accent} />
              <Text variant="subheadSemiBold" style={{ color: theme.colors.accent }}>Edit Order</Text>
            </Pressable>
          ) : null}

          {/* Swipe to Submit */}
          {isReviewing && canSubmit ? (
            <View style={styles.swipeContainer}>
              <SwipeToConfirmButton text={swipeText} onConfirm={handlePlaceOrder} disabled={!canSubmit} variant={isBuy ? 'buy' : 'sell'} />
            </View>
          ) : null}

          {!canSubmit ? (
              <Text variant="caption1" style={{ textAlign: 'center', paddingVertical: theme.spacing.p2, color: theme.colors.tertiaryLabel }}>
              {!isValidPrice ? 'Enter a valid price to continue' : 'Enter quantity to continue'}
            </Text>
          ) : null}

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Pressable>
    </Pressable>
  );
}

TradeExecutionSheetComponent.displayName = 'TradeExecutionSheet';
export const TradeExecutionSheet = memo(TradeExecutionSheetComponent);

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: theme.colors.secondaryBackground,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    maxHeight: '92%',
    overflow: 'hidden',
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.separator,
    alignSelf: 'center',
    marginTop: theme.spacing.p2,
    marginBottom: theme.spacing.p1,
  },
  stickyHeader: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingTop: theme.spacing.p1,
  },
  headerLeft: {
    flex: 1,
    gap: theme.spacing.p0_5,
  },
  headerCenter: {
    flex: 1.2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qualifier: {
    marginTop: theme.spacing.p1,
    paddingLeft: theme.spacing.p1,
  },
  toggleContainer: {
    flexDirection: 'row',
    borderRadius: theme.radii.md,
    overflow: 'hidden',
    backgroundColor: theme.colors.tertiaryBackground,
  },
  toggleTab: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p4,
    gap: theme.spacing.p3,
  },
  priceHeader: {
    gap: theme.spacing.p1,
    paddingBottom: theme.spacing.p1,
  },
  priceChangeRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
    alignItems: 'center',
  },
  bidAskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  bidAskCol: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  bidAskColRight: {
    flex: 1,
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  bidAskMidCol: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  stepperBtn: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperValue: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p0_5,
    paddingVertical: theme.spacing.p3,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  section: {
    padding: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
  },
  summaryRowEmphasized: {
    paddingVertical: theme.spacing.p3,
  },
  reviewCard: {
    padding: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingBottom: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  reviewBody: {
    gap: theme.spacing.p1,
  },
  reviewContractRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingBottom: theme.spacing.p2,
    marginBottom: theme.spacing.p1,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  reviewSideBadge: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p0_5,
    borderRadius: theme.radii.sm,
  },
  riskDisclaimer: {
    lineHeight: 16,
    marginTop: theme.spacing.p2,
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  reviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    minHeight: 52,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p2,
  },
  swipeContainer: {
    paddingTop: theme.spacing.p1,
  },
  insufficientHint: {
    textAlign: 'center',
    paddingVertical: theme.spacing.p2,
  },
  postCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.p5,
    paddingVertical: theme.spacing.p8,
    gap: theme.spacing.p3,
  },
  postIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postTitle: {
    textAlign: 'center',
    marginTop: theme.spacing.p1,
  },
  postActionRow: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    marginTop: theme.spacing.p4,
    width: '100%',
  },
  postSecondaryBtn: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    borderWidth: 1,
    minHeight: 48,
  },
  postPrimaryBtn: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    minHeight: 48,
  },
  bottomSpacer: {
    height: theme.spacing.p8,
  },
}));
