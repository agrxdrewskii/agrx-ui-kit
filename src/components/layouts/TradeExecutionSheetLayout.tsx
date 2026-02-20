// src/components/layouts/TradeExecutionSheetLayout.tsx
// Tier 2 Layout - Bottom sheet for options trade execution

import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { memo, useState, useCallback } from 'react';
import { useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { Card } from '../primitives/Card';
import { useColorPalette } from '../../hooks/useColorPalette';
import { SwipeToConfirmButton } from '../composites/SwipeToConfirmButton';
import { QuickAmountSelector } from '../composites/QuickAmountSelector';
import { PayoffDiagram } from '../charts/composites/PayoffDiagram';
import type { OptionContract } from '../composites/OptionsChainRow';

export interface TradeExecutionSheetLayoutProps {
  contract: OptionContract;
  currentPrice: number;
  onClose: () => void;
  onOrderPlace: (order: { type: 'call' | 'put'; strike: number; quantity: number }) => void;
}

function TradeExecutionSheetLayoutComponent({
  contract,
  currentPrice,
  onClose,
  onOrderPlace,
}: TradeExecutionSheetLayoutProps): React.JSX.Element {
  useUnistyles();
  useColorPalette();
  const [quantity, setQuantity] = useState<number | null>(null);

  const handleStopPropagation = useCallback(() => {
    // Prevent tap from closing the sheet
  }, []);

  const handlePlaceOrder = useCallback(() => {
    if (!quantity) return;

    onOrderPlace({
      type: contract.type,
      strike: contract.strike,
      quantity,
    });
  }, [quantity, onOrderPlace, contract.type, contract.strike]);

  const isCall = contract.type === 'call';
  const buttonText = isCall ? 'Swipe to Buy Call' : 'Swipe to Buy Put';

  return (
    <Pressable
      onPress={onClose}
      style={styles.overlay}
      accessibilityRole="button"
      accessibilityLabel="Close trade execution sheet"
    >
      <Pressable
        onPress={handleStopPropagation}
        style={styles.sheetContainer}
        accessibilityRole="none"
        accessibilityLabel="Trade execution sheet"
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text variant="title3">
              {isCall ? 'Buy' : 'Sell'} {contract.type}
            </Text>
            <Text variant="caption1" style={styles.headerSubtitle}>
              €{contract.strike.toFixed(2)}
            </Text>
          </View>

          {/* Payoff Chart */}
          <View style={styles.section}>
            <PayoffDiagram
              config={{
                legs: [
                  {
                    type: contract.type,
                    strike: contract.strike,
                    premium: contract.last ? Math.abs(contract.last - contract.strike) : 0,
                    quantity: 1,
                    position: 'long',
                  },
                ],
                currentPrice,
              }}
            />
          </View>

          {/* Contract Details */}
          <Card style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text variant="caption1" style={styles.detailLabel}>
                Type
              </Text>
              <Text variant="headline" style={styles.detailValue}>
                {isCall ? 'Call' : 'Put'}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text variant="caption1" style={styles.detailLabel}>
                Strike
              </Text>
              <Text variant="headline" style={styles.detailValue}>
                €{contract.strike.toFixed(2)}
              </Text>
            </View>
            {contract.bid !== undefined && (
              <View style={styles.detailRow}>
                <Text variant="caption1" style={styles.detailLabel}>
                  Bid
                </Text>
                <Text variant="headline" style={styles.detailValue}>
                  €{contract.bid.toFixed(2)}
                </Text>
              </View>
            )}
            {contract.ask !== undefined && (
              <View style={styles.detailRow}>
                <Text variant="caption1" style={styles.detailLabel}>
                  Ask
                </Text>
                <Text variant="headline" style={styles.detailValue}>
                  €{contract.ask.toFixed(2)}
                </Text>
              </View>
            )}
            <View style={styles.detailRow}>
              <Text variant="caption1" style={styles.detailLabel}>
                IV
              </Text>
              <Text variant="headline" style={styles.detailValue}>
                {contract.iv ? (contract.iv * 100).toFixed(0) + '%' : '—'}
              </Text>
            </View>
            {contract.greeks?.delta !== undefined && (
              <View style={styles.detailRow}>
                <Text variant="caption1" style={styles.detailLabel}>
                  Delta
                </Text>
                <Text variant="headline" style={styles.detailValue}>
                  {contract.greeks.delta.toFixed(3)}
                </Text>
              </View>
            )}
          </Card>

          {/* Quantity Selector */}
          <Card style={styles.section}>
            <Text variant="headline" style={styles.sectionTitle}>
              Quantity (Contracts)
            </Text>
            <QuickAmountSelector selected={quantity} onSelect={setQuantity} />
          </Card>

          {/* Swipe to Confirm */}
          <View style={styles.confirmContainer}>
            <SwipeToConfirmButton
              text={buttonText}
              onConfirm={handlePlaceOrder}
              disabled={!quantity}
              variant={isCall ? 'buy' : 'sell'}
            />
          </View>

          <View style={styles.bottomSpacer} />
        </View>
      </Pressable>
    </Pressable>
  );
}

TradeExecutionSheetLayoutComponent.displayName = 'TradeExecutionSheetLayout';
export const TradeExecutionSheetLayout = memo(TradeExecutionSheetLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.overlay,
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
  detailsCard: {
    padding: theme.spacing.p3,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p1,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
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
  sectionTitle: {
    ...theme.typography.headline,
    color: theme.colors.secondaryLabel,
    marginBottom: theme.spacing.p2,
  },
  confirmContainer: {
    paddingTop: theme.spacing.p3,
  },
  bottomSpacer: {
    height: theme.spacing.p6,
  },
}));
