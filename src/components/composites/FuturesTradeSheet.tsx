// src/components/composites/FuturesTradeSheet.tsx
// Tier 1 Composite — Trade execution bottom sheet for futures

import React, { memo, useCallback, useMemo, useState } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';
import { MarginHealthBar } from '../primitives/MarginHealthBar';
import { SwipeToConfirmButton } from './SwipeToConfirmButton';
import { useModeStore } from '../../stores/useModeStore';
import type { FuturesContract } from './ContractCard';

export interface FuturesTradeOrder {
  side: 'long' | 'short';
  quantity: number;
  stopLoss?: number;
}

export interface FuturesTradeSheetProps {
  contract: FuturesContract;
  side: 'long' | 'short';
  onClose: () => void;
  onConfirm: (order: FuturesTradeOrder) => void;
}

function FuturesTradeSheetComponent({
  contract,
  side,
  onClose,
  onConfirm,
}: FuturesTradeSheetProps): React.JSX.Element {
  useUnistyles();
  const mode = useModeStore((s) => s.mode);

  const [quantity, setQuantity] = useState(1);
  const [stopLoss, setStopLoss] = useState<number | undefined>(undefined);

  const isLong = side === 'long';
  const currentPrice = isLong ? contract.ask : contract.bid;

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleConfirm = useCallback(() => {
    onConfirm({ side, quantity, stopLoss });
  }, [onConfirm, side, quantity, stopLoss]);

  const handleIncrement = useCallback(() => {
    setQuantity((q) => q + 1);
  }, []);

  const handleDecrement = useCallback(() => {
    setQuantity((q) => Math.max(1, q - 1));
  }, []);

  const _handleToggleStopLoss = useCallback(() => {
    setStopLoss((prev) => {
      if (prev !== undefined) return undefined;
      // Default stop loss at 2% away
      return isLong
        ? currentPrice * 0.98
        : currentPrice * 1.02;
    });
  }, [isLong, currentPrice]);

  // Calculations
  const requiredMargin = useMemo(
    () => contract.marginRequired * quantity,
    [contract.marginRequired, quantity],
  );

  const _notionalValue = useMemo(
    () => currentPrice * contract.multiplier * quantity,
    [currentPrice, contract.multiplier, quantity],
  );

  const plAt1Percent = useMemo(() => {
    const move = currentPrice * 0.01 * contract.multiplier * quantity;
    return { gain: move, loss: -move };
  }, [currentPrice, contract.multiplier, quantity]);

  const suggestedStopLoss = useMemo(
    () => (isLong ? currentPrice * 0.98 : currentPrice * 1.02),
    [isLong, currentPrice],
  );

  const liquidationEstimate = useMemo(() => {
    const marginPerPoint = requiredMargin / (contract.multiplier * quantity);
    return isLong
      ? currentPrice - marginPerPoint
      : currentPrice + marginPerPoint;
  }, [isLong, currentPrice, requiredMargin, contract.multiplier, quantity]);

  const marginHealthPreview = useMemo(
    () => Math.min(100, Math.max(0, (requiredMargin / (requiredMargin * 1.5)) * 100)),
    [requiredMargin],
  );

  return (
    <View style={styles.overlay}>
      <Pressable
        style={styles.backdrop}
        onPress={handleClose}
        accessibilityLabel="Close trade sheet"
        accessibilityRole="button"
      />
      <View style={styles.sheet}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="title3" style={styles.title}>
            {isLong ? 'Buy' : 'Sell'} {contract.symbol}
          </Text>
          <Pressable
            onPress={handleClose}
            hitSlop={8}
            accessibilityLabel="Close"
            accessibilityRole="button"
          >
            <Text variant="headline" style={styles.closeButton}>
              ✕
            </Text>
          </Pressable>
        </View>

        {/* Market price */}
        <View style={styles.row}>
          <Text variant="caption1" style={styles.label}>
            Market Price
          </Text>
          <Text variant="headline" style={styles.value}>
            €{currentPrice.toFixed(2)}
          </Text>
        </View>

        {/* Quantity selector */}
        <View style={styles.quantityRow}>
          <Text variant="caption1" style={styles.label}>
            Contracts
          </Text>
          <View style={styles.quantityControls}>
            <Pressable
              onPress={handleDecrement}
              style={styles.qtyButton}
              accessibilityLabel="Decrease quantity"
              accessibilityRole="button"
            >
              <Text variant="title3" style={styles.qtyButtonText}>−</Text>
            </Pressable>
            <Text variant="headline" style={styles.qtyValue}>
              {quantity}
            </Text>
            <Pressable
              onPress={handleIncrement}
              style={styles.qtyButton}
              accessibilityLabel="Increase quantity"
              accessibilityRole="button"
            >
              <Text variant="title3" style={styles.qtyButtonText}>+</Text>
            </Pressable>
          </View>
        </View>

        {/* Key metrics */}
        <GlassCard variant="flat" style={styles.metricsCard}>
          <View style={styles.metricRow}>
            <Text variant="caption1" style={styles.label}>
              {mode === 'simple' ? 'Deposit Required' : 'Required Margin'}
            </Text>
            <Text variant="body" style={styles.value}>
              €{requiredMargin.toLocaleString()}
            </Text>
          </View>
          <View style={styles.metricRow}>
            <Text variant="caption1" style={styles.label}>
              Est. P&L at +1%
            </Text>
            <Text variant="body" style={styles.gainValue}>
              +€{plAt1Percent.gain.toFixed(2)}
            </Text>
          </View>
          <View style={styles.metricRow}>
            <Text variant="caption1" style={styles.label}>
              Est. P&L at −1%
            </Text>
            <Text variant="body" style={styles.lossValue}>
              −€{Math.abs(plAt1Percent.loss).toFixed(2)}
            </Text>
          </View>
          <View style={styles.metricRow}>
            <Text variant="caption1" style={styles.label}>
              Suggested Stop-Loss
            </Text>
            <Text variant="body" style={styles.value}>
              €{suggestedStopLoss.toFixed(2)}
            </Text>
          </View>
          <View style={styles.metricRow}>
            <Text variant="caption1" style={styles.label}>
              {mode === 'simple' ? 'Danger Price' : 'Liquidation Est.'}
            </Text>
            <Text variant="body" style={styles.warnValue}>
              €{liquidationEstimate.toFixed(2)}
            </Text>
          </View>
        </GlassCard>

        {/* Margin health preview */}
        <View style={styles.healthSection}>
          <Text variant="caption1" style={styles.label}>
            {mode === 'simple' ? 'Account Safety' : 'Margin Health'}
          </Text>
          <MarginHealthBar health={marginHealthPreview} height={8} />
        </View>

        {/* Swipe to confirm */}
        <SwipeToConfirmButton
          text={`${isLong ? 'Buy' : 'Sell'} ${quantity} × ${contract.symbol}`}
          onConfirm={handleConfirm}
          variant={isLong ? 'buy' : 'sell'}
        />
      </View>
    </View>
  );
}

FuturesTradeSheetComponent.displayName = 'FuturesTradeSheet';

export const FuturesTradeSheet = memo(FuturesTradeSheetComponent);
export default FuturesTradeSheet;

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
  },
  sheet: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p4,
    paddingBottom: theme.spacing.p8,
    gap: theme.spacing.p4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...theme.typography.title3Bold,
    color: theme.colors.label,
  },
  closeButton: {
    color: theme.colors.secondaryLabel,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  value: {
    color: theme.colors.label,
    ...theme.typography.bodySemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  gainValue: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  lossValue: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  warnValue: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.warn,
    fontFamily: theme.fontFamily.mono,
  },
  quantityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  qtyButton: {
    width: 40,
    height: 40,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: {
    color: theme.colors.label,
  },
  qtyValue: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
    minWidth: 32,
    textAlign: 'center',
  },
  metricsCard: {
    gap: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  healthSection: {
    gap: theme.spacing.p2,
  },
}));
