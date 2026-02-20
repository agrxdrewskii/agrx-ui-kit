// src/components/composites/OrderBook.tsx
// Tier 1 Composite — Level 2 order book with bid/ask depth

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export interface OrderBookLevel {
  price: number;
  quantity: number;
}

export interface OrderBookProps {
  bids?: OrderBookLevel[];
  asks?: OrderBookLevel[];
  spread?: number;
}

function OrderBookComponent({
  bids = [],
  asks = [],
  spread,
}: OrderBookProps): React.JSX.Element {
  useUnistyles();

  const maxQty = useMemo(() => {
    const allQty = [...bids, ...asks].map((l) => l.quantity);
    return Math.max(...allQty, 1);
  }, [bids, asks]);

  const computedSpread = useMemo(() => {
    if (spread !== undefined) return spread;
    if (asks.length > 0 && bids.length > 0) {
      return asks[0]!.price - bids[0]!.price;
    }
    return 0;
  }, [spread, asks, bids]);

  const levels = Math.max(bids.length, asks.length, 5);

  return (
    <GlassCard>
      <Text variant="headline" style={styles.title}>
        Order Book
      </Text>

      {/* Column headers */}
      <View style={styles.headerRow}>
        <View style={styles.halfRow}>
          <Text variant="caption2" style={styles.bidHeader}>BIDS</Text>
        </View>
        <View style={styles.halfRow}>
          <Text variant="caption2" style={styles.askHeader}>ASKS</Text>
        </View>
      </View>

      <View style={styles.subHeaderRow}>
        <Text variant="caption2" style={styles.subHeader}>Price</Text>
        <Text variant="caption2" style={styles.subHeader}>Qty</Text>
        <Text variant="caption2" style={styles.subHeader}>Price</Text>
        <Text variant="caption2" style={styles.subHeader}>Qty</Text>
      </View>

      {/* Bid/Ask rows */}
      <View
        style={styles.bookContainer}
        accessibilityLabel={`Order book with ${bids.length} bids and ${asks.length} asks`}
        accessibilityRole="list"
      >
        {Array.from({ length: levels }).map((_, i) => {
          const bid = bids[i];
          const ask = asks[i];
          return (
            <View key={`level-${bid?.price ?? 'nb'}-${ask?.price ?? 'na'}-${i}`} style={styles.row}>
              {/* Bid side */}
              <View style={styles.bidSide}>
                {bid ? (
                  <>
                    <View
                      style={[
                        styles.depthBar,
                        styles.bidBar,
                        { width: `${(bid.quantity / maxQty) * 100}%` },
                      ]}
                    />
                    <Text variant="caption1" style={styles.bidPrice}>
                      {bid.price.toFixed(2)}
                    </Text>
                    <Text variant="caption1" style={styles.qty}>
                      {bid.quantity.toLocaleString()}
                    </Text>
                  </>
                ) : (
                  <Text variant="caption1" style={styles.empty}>—</Text>
                )}
              </View>

              {/* Ask side */}
              <View style={styles.askSide}>
                {ask ? (
                  <>
                    <View
                      style={[
                        styles.depthBar,
                        styles.askBar,
                        { width: `${(ask.quantity / maxQty) * 100}%` },
                      ]}
                    />
                    <Text variant="caption1" style={styles.askPrice}>
                      {ask.price.toFixed(2)}
                    </Text>
                    <Text variant="caption1" style={styles.qty}>
                      {ask.quantity.toLocaleString()}
                    </Text>
                  </>
                ) : (
                  <Text variant="caption1" style={styles.empty}>—</Text>
                )}
              </View>
            </View>
          );
        })}
      </View>

      {/* Spread */}
      {computedSpread > 0 && (
        <View style={styles.spreadRow}>
          <Text variant="caption2" style={styles.spreadLabel}>Spread</Text>
          <Text variant="caption2" style={styles.spreadValue}>
            €{computedSpread.toFixed(2)}
          </Text>
        </View>
      )}
    </GlassCard>
  );
}

OrderBookComponent.displayName = 'OrderBook';

export const OrderBook = memo(OrderBookComponent);

const styles = StyleSheet.create((theme) => ({
  title: {
    color: theme.colors.label,
    marginBottom: theme.spacing.p3,
  },
  headerRow: {
    flexDirection: 'row',
    marginBottom: theme.spacing.p1,
  },
  halfRow: {
    flex: 1,
    alignItems: 'center',
  },
  headerText: {
    ...theme.typography.caption2Bold,
    letterSpacing: 0.5,
  },
  bidHeader: {
    ...theme.typography.caption2Bold,
    letterSpacing: 0.5,
    color: theme.colors.gain,
  },
  askHeader: {
    ...theme.typography.caption2Bold,
    letterSpacing: 0.5,
    color: theme.colors.loss,
  },
  subHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p1,
    marginBottom: theme.spacing.p2,
  },
  subHeader: {
    color: theme.colors.tertiaryLabel,
    flex: 1,
    textAlign: 'center',
  },
  bookContainer: {
    gap: theme.spacing.p1,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  bidSide: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p2,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: theme.radii.xs,
  },
  askSide: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p2,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: theme.radii.xs,
  },
  depthBar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: theme.radii.xs,
  },
  bidBar: {
    right: 0,
    backgroundColor: theme.colors.gainSoft,
  },
  askBar: {
    left: 0,
    backgroundColor: theme.colors.lossSoft,
  },
  bidPrice: {
    ...theme.typography.caption1Medium,
    color: theme.colors.gain,
  },
  askPrice: {
    ...theme.typography.caption1Medium,
    color: theme.colors.loss,
  },
  qty: {
    color: theme.colors.secondaryLabel,
  },
  empty: {
    color: theme.colors.tertiaryLabel,
  },
  spreadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.p2,
    marginTop: theme.spacing.p3,
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  spreadLabel: {
    color: theme.colors.tertiaryLabel,
  },
  spreadValue: {
    ...theme.typography.caption2SemiBold,
    color: theme.colors.label,
  },
}));
