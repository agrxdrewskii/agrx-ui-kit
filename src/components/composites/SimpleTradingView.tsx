// src/components/composites/SimpleTradingView.tsx
// Tier 1 Composite — Simple trading view for beginner users

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { PriceTicker } from '../primitives/PriceTicker';
import { QuickAmountSelector } from './QuickAmountSelector';
import { SwipeToConfirmButton } from './SwipeToConfirmButton';
import { GlassCard, Text } from '../primitives';

export interface SimpleTradingViewProps {
  symbol?: string;
  name?: string;
  price?: number;
  change?: number;
  changePercent?: number;
  onOrderPlace?: (amount: number, side: 'buy' | 'sell') => void;
}

function SimpleTradingViewComponent({
  symbol = 'OPAP',
  name = 'OPAP S.A.',
  price = 16.62,
  change = 0.24,
  changePercent = 1.47,
  onOrderPlace,
}: SimpleTradingViewProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [side, setSide] = useState<'buy' | 'sell'>('buy');

  const handleSelectAmount = useCallback((amount: number) => {
    setSelectedAmount(amount);
  }, []);

  const handleSideBuy = useCallback(() => {
    setSide('buy');
  }, []);

  const handleSideSell = useCallback(() => {
    setSide('sell');
  }, []);

  const handleConfirm = useCallback(() => {
    if (selectedAmount != null && onOrderPlace) {
      onOrderPlace(selectedAmount, side);
    }
  }, [selectedAmount, side, onOrderPlace]);

  const estimatedShares = useMemo(() => {
    if (selectedAmount == null || price === 0) return null;
    return (selectedAmount / price).toFixed(4);
  }, [selectedAmount, price]);

  const isBuy = side === 'buy';
  const buttonText = isBuy ? 'Swipe to Buy' : 'Swipe to Sell';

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
          Order Side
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

      {/* Quick Amount Selector */}
      <GlassCard>
        <Text variant="headline" style={styles.sectionLabel}>
          Amount
        </Text>
        <QuickAmountSelector
          selected={selectedAmount}
          onSelect={handleSelectAmount}
        />
      </GlassCard>

      {/* Order Preview */}
      {estimatedShares != null && (
        <GlassCard>
          <Text variant="body" style={styles.previewText}>
            ≈ {estimatedShares} shares of {symbol} at €{price.toFixed(2)}
          </Text>
        </GlassCard>
      )}

      {/* Swipe to Confirm */}
      <View style={styles.confirmContainer}>
        <SwipeToConfirmButton
          text={buttonText}
          onConfirm={handleConfirm}
          disabled={selectedAmount == null}
          variant={isBuy ? 'buy' : 'sell'}
        />
      </View>
    </ScrollView>
  );
}

SimpleTradingViewComponent.displayName = 'SimpleTradingView';

export const SimpleTradingView = memo(SimpleTradingViewComponent);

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
  previewText: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  confirmContainer: {
    paddingTop: theme.spacing.p2,
  },
}));
