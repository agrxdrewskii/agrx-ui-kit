// src/components/primitives/PriceTicker.tsx
// Tier 0 Primitive — Real-time price ticker with symbol, name, price, and change

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';

export interface PriceTickerProps {
  symbol?: string;
  name?: string;
  price: number;
  change: number;
  changePercent?: number;
  variant?: 'default' | 'compact';
  /** Currency code (default: EUR) */
  currency?: string;
}

function PriceTickerComponent({
  symbol,
  name,
  price,
  change,
  changePercent,
  variant = 'default',
  currency = 'EUR',
}: PriceTickerProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const isPositive = change >= 0;
  const changeColor = isPositive ? theme.colors.gain : theme.colors.loss;

  const formattedPrice = useMemo(
    () =>
      price.toLocaleString('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [price, currency],
  );

  const formattedChange = useMemo(() => {
    const sign = isPositive ? '+' : '−';
    return `${sign}${Math.abs(change).toFixed(2)}`;
  }, [change, isPositive]);

  const formattedChangePercent = useMemo(() => {
    if (changePercent === undefined) return null;
    const sign = isPositive ? '+' : '−';
    return `(${sign}${Math.abs(changePercent).toFixed(2)}%)`;
  }, [changePercent, isPositive]);

  if (variant === 'compact') {
    return (
      <View
        style={styles.compactContainer}
        accessibilityLabel={`${symbol ?? 'Asset'} price ${formattedPrice}, change ${formattedChange}`}
        accessibilityRole="summary"
      >
        {symbol && (
          <Text variant="subhead" style={styles.symbolCompact}>
            {symbol}
          </Text>
        )}
        <Text variant="headline" style={styles.priceCompact}>
          {formattedPrice}
        </Text>
        <Text variant="caption1SemiBold" style={{ color: changeColor, fontFamily: theme.fontFamily.mono }}>
          {formattedChange}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={styles.container}
      accessibilityLabel={`${symbol ?? 'Asset'}${name ? `, ${name}` : ''}, price ${formattedPrice}, change ${formattedChange}${formattedChangePercent ? ` ${formattedChangePercent}` : ''}`}
      accessibilityRole="summary"
    >
      <View style={styles.headerRow}>
        <View style={styles.symbolGroup}>
          {symbol && (
            <Text variant="title2" style={styles.symbol}>
              {symbol}
            </Text>
          )}
          {name && (
            <Text variant="body" style={styles.name}>
              {name}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.priceRow}>
        <Text variant="largeTitle" style={styles.price}>
          {formattedPrice}
        </Text>
        <View style={styles.changeContainer}>
          <Text variant="bodySemiBold" style={{ color: changeColor, fontFamily: theme.fontFamily.mono }}>
            {formattedChange}
          </Text>
          {formattedChangePercent && (
            <Text variant="bodySemiBold" style={{ color: changeColor, fontFamily: theme.fontFamily.mono }}>
              {formattedChangePercent}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

PriceTickerComponent.displayName = 'PriceTicker';

export const PriceTicker = memo(PriceTickerComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingHorizontal: theme.spacing.p5,
    paddingVertical: theme.spacing.p4,
    gap: theme.spacing.p2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  symbolGroup: {
    gap: theme.spacing.p1,
  },
  symbol: {
    color: theme.colors.label,
  },
  name: {
    color: theme.colors.secondaryLabel,
  },
  priceRow: {
    gap: theme.spacing.p1,
  },
  price: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  // Compact variant
  compactContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    gap: theme.spacing.p1,
  },
  symbolCompact: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.secondaryLabel,
  },
  priceCompact: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
}));
