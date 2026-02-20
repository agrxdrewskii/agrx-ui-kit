// src/components/composites/TradeBottomSheet.tsx
// Tier 1 Composite - Bottom sheet for futures trade execution

import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useUnistyles } from 'react-native-unistyles';
import { memo, useState, useCallback } from 'react';
import { Text } from '../primitives';
import { Card } from '../primitives/Card';
import { Button } from '../primitives/Button';
import { useColorPalette } from '../../hooks/useColorPalette';
import { useModeStore } from '../../stores/useModeStore';
import { SwipeToConfirmButton } from './SwipeToConfirmButton';
import { ModeAwareLabel } from './ModeAwareLabel';

export interface TradeBottomSheetProps {
  symbol: string;
  expiry: Date;
  lastPrice: number;
  bid: number;
  ask: number;
  contractSize: number;
  marginRequirement: number;
  onClose: () => void;
  onOrderPlace: (order: {
    type: 'long' | 'short';
    quantity: number;
  }) => void;
}

function TradeBottomSheetComponent({
  symbol,
  expiry,
  lastPrice,
  bid,
  ask,
  contractSize,
  marginRequirement,
  onClose: _onClose,
  onOrderPlace,
}: TradeBottomSheetProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);
  const { accent } = useColorPalette();
  const [side, _setSide] = useState<'long' | 'short'>('long');
  const [quantity, setQuantity] = useState<number>(1);
  const [isPlacing, setIsPlacing] = useState(false);

  const handlePlaceOrder = useCallback(() => {
    if (!quantity || quantity < 1) return;

    setIsPlacing(true);
    onOrderPlace({
      type: side,
      quantity,
    });

    setTimeout(() => {
      setIsPlacing(false);
    }, 1000);
  }, [quantity, side, onOrderPlace]);

  const handleDecrementQuantity = useCallback(() => setQuantity((prev) => Math.max(1, prev - 1)), []);
  const handleIncrementQuantity = useCallback(() => setQuantity((prev) => prev + 1), []);

  const isLong = side === 'long';
  const buttonText = isLong
    ? mode === 'simple' ? 'Swipe to Buy' : 'Swipe to Go Long'
    : mode === 'simple' ? 'Swipe to Sell' : 'Swipe to Short';

  return (
    <View style={styles.overlay}>
      <View style={styles.sheetContainer}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text variant="title3">
              {symbol}
            </Text>
            <Text variant="caption1" style={styles.headerSubtitle}>
              {new Date(expiry).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </Text>
          </View>

          {/* Side Selector */}
          <Card style={styles.section}>
            <Text variant="headline" style={styles.sectionTitle}>
              Position Direction
            </Text>
            <View style={styles.sideSelector}>
              <View
                style={[styles.sideButton, side === 'long' && { backgroundColor: accent }]}
              >
                <Text variant="title3" style={side === 'long' ? styles.sideTextActive : styles.sideText}>
                  <ModeAwareLabel simple="Buy" advanced="Long" />
                </Text>
              </View>
              <View
                style={[styles.sideButton, side === 'short' && { backgroundColor: accent }]}
              >
                <Text variant="title3" style={side === 'short' ? styles.sideTextActive : styles.sideText}>
                  <ModeAwareLabel simple="Sell" advanced="Short" />
                </Text>
              </View>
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
                  €{lastPrice.toFixed(2)}
                </Text>
              </View>
              <View style={styles.priceItem}>
                <Text variant="caption1" style={styles.priceLabel}>
                  Bid
                </Text>
                <Text variant="headline" style={styles.priceValue}>
                  €{bid.toFixed(2)}
                </Text>
              </View>
              <View style={styles.priceItem}>
                <Text variant="caption1" style={styles.priceLabel}>
                  Ask
                </Text>
                <Text variant="headline" style={styles.priceValue}>
                  €{ask.toFixed(2)}
                </Text>
              </View>
            </View>
          </Card>

          {/* Quantity Selector */}
          <Card style={styles.section}>
            <Text variant="headline" style={styles.sectionTitle}>
              Quantity (Contracts)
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

          {/* Margin Info */}
          <Card style={styles.section}>
            <View style={styles.marginRow}>
              <View style={styles.marginItem}>
                <Text variant="caption1" style={styles.marginLabel}>
                  <ModeAwareLabel simple="Deposit" advanced="Initial Margin" />
                </Text>
                <Text variant="headline" style={styles.marginValue}>
                  €{marginRequirement.toFixed(2)}
                </Text>
              </View>
              <View style={styles.marginItem}>
                <Text variant="caption1" style={styles.marginLabel}>
                  Size
                </Text>
                <Text variant="headline" style={styles.marginValue}>
                  {contractSize.toLocaleString()}
                </Text>
              </View>
            </View>
          </Card>

          {/* Swipe to Confirm Button */}
          <View style={styles.confirmContainer}>
            <SwipeToConfirmButton
              text={buttonText}
              onConfirm={handlePlaceOrder}
              disabled={isPlacing}
              variant={isLong ? 'buy' : 'sell'}
            />
          </View>

          <View style={{ height: theme.spacing.p6 }} />
        </View>
      </View>
    </View>
  );
}

TradeBottomSheetComponent.displayName = 'TradeBottomSheet';
export const TradeBottomSheet = memo(TradeBottomSheetComponent);

const styles = StyleSheet.create((theme) => ({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.background,
    opacity: 0.5,
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: theme.colors.secondaryBackground,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    maxHeight: '90%',
  },
  content: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p3,
  },
  header: {
    alignItems: 'center',
    paddingBottom: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  headerSubtitle: {
    ...theme.typography.caption1,
    color: theme.colors.secondaryLabel,
    marginTop: theme.spacing.p1,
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
  sideText: {
    ...theme.typography.title3,
    color: theme.colors.label,
  },
  sideTextActive: {
    ...theme.typography.title3,
    color: theme.colors.accentButtonText,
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
  marginRow: {
    gap: theme.spacing.p3,
  },
  marginItem: {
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
  confirmContainer: {
    paddingTop: theme.spacing.p3,
  },
}));
