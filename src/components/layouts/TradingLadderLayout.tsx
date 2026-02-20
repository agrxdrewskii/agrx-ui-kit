// src/components/layouts/TradingLadderLayout.tsx
// Tier 2 Layout — Full trading ladder (DOM) screen with order entry

import React, { memo, useCallback, useMemo, useRef } from 'react';
import { Pressable, View } from 'react-native';
import { FlashList, type FlashListRef } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import {
  PriceLevelRow,
  type PriceLevel,
} from '../composites/PriceLevelRow';
import { type WorkingOrder } from '../composites/WorkingOrderIndicator';
import { QuantitySelector } from '../composites/QuantitySelector';

export interface TradingLadderLayoutProps {
  symbol: string;
  levels: PriceLevel[];
  workingOrders: WorkingOrder[];
  quantity: number;
  onQuantityChange: (qty: number) => void;
  onBidPress: (price: number) => void;
  onAskPress: (price: number) => void;
  onCancelOrder: (id: string) => void;
  onCancelAll?: () => void;
  onFlatten?: () => void;
  onBack?: () => void;
}

function TradingLadderLayoutComponent({
  symbol,
  levels,
  workingOrders,
  quantity,
  onQuantityChange,
  onBidPress,
  onAskPress,
  onCancelOrder,
  onCancelAll,
  onFlatten,
  onBack,
}: TradingLadderLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlashListRef<PriceLevel>>(null);

  // Compute maxSize and maxVolume for scaling
  const { maxSize, maxVolume } = useMemo(() => {
    let ms = 0;
    let mv = 0;
    for (const l of levels) {
      if (l.bidSize > ms) ms = l.bidSize;
      if (l.askSize > ms) ms = l.askSize;
      if (l.totalVolume > mv) mv = l.totalVolume;
    }
    return { maxSize: ms, maxVolume: mv };
  }, [levels]);

  // Map working orders by price for O(1) lookup
  const ordersByPrice = useMemo(() => {
    const map = new Map<number, WorkingOrder>();
    for (const o of workingOrders) {
      map.set(o.price, o);
    }
    return map;
  }, [workingOrders]);

  // Net position from working orders
  const netPosition = useMemo(() => {
    let net = 0;
    for (const o of workingOrders) {
      net += o.side === 'buy' ? o.quantity : -o.quantity;
    }
    return net;
  }, [workingOrders]);

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleCancelAll = useCallback(() => {
    onCancelAll?.();
  }, [onCancelAll]);

  const handleFlatten = useCallback(() => {
    onFlatten?.();
  }, [onFlatten]);

  // Scroll to current price on mount
  const handleContentSizeChange = useCallback(
    (_w: number, _h: number) => {
      const currentIdx = levels.findIndex((l) => l.isCurrentPrice);
      if (currentIdx >= 0 && levels.length > 0) {
        listRef.current?.scrollToIndex({ index: currentIdx, animated: false, viewPosition: 0.5 });
      }
    },
    [levels],
  );

  const renderLevelItem = useCallback(
    ({ item: level }: { item: PriceLevel }) => (
      <PriceLevelRow
        level={level}
        workingOrder={ordersByPrice.get(level.price)}
        maxSize={maxSize}
        maxVolume={maxVolume}
        onBidPress={onBidPress}
        onAskPress={onAskPress}
        onCancelOrder={onCancelOrder}
      />
    ),
    [ordersByPrice, maxSize, maxVolume, onBidPress, onAskPress, onCancelOrder],
  );

  const keyExtractorLevel = useCallback(
    (item: PriceLevel) => String(item.price),
    [],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            onPress={handleBack}
            accessibilityLabel="Go back"
            accessibilityRole="button"
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={22} color={theme.colors.label} />
          </Pressable>
          <Text variant="title2" style={styles.symbolText}>
            {symbol}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <Pressable
            onPress={handleCancelAll}
            accessibilityLabel="Cancel all orders"
            accessibilityRole="button"
            style={styles.headerAction}
          >
            <Text variant="caption1" style={styles.cancelText}>
              Cancel All
            </Text>
          </Pressable>
          <Pressable
            onPress={handleFlatten}
            accessibilityLabel="Flatten position"
            accessibilityRole="button"
            style={styles.headerAction}
          >
            <Text variant="caption1" style={styles.flattenText}>
              Flatten
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Quantity selector */}
      <View style={styles.quantityRow}>
        <Text variant="caption1" style={styles.qtyLabel}>
          Qty
        </Text>
        <QuantitySelector
          quantity={quantity}
          onQuantityChange={onQuantityChange}
        />
      </View>

      {/* Column headers */}
      <View style={styles.columnHeaders}>
        <Text variant="caption2" style={styles.colHeader}>
          Vol
        </Text>
        <Text variant="caption2" style={styles.colHeader}>
          Bid
        </Text>
        <Text variant="caption2" style={styles.colHeaderCenter}>
          Price
        </Text>
        <Text variant="caption2" style={styles.colHeader}>
          Ask
        </Text>
        <Text variant="caption2" style={styles.colHeader}>
          Orders
        </Text>
      </View>

      {/* Ladder scroll area */}
      <View style={styles.ladderScroll}>
        <FlashList
          ref={listRef}
          data={levels}
          renderItem={renderLevelItem}
          keyExtractor={keyExtractorLevel}

          showsVerticalScrollIndicator
          onContentSizeChange={handleContentSizeChange}
        />
      </View>

      {/* Footer */}
      <GlassCard style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <View style={styles.footerRow}>
          <Text variant="caption1" style={styles.footerLabel}>
            Working: {workingOrders.length}
          </Text>
          <Text
            variant="caption1"
            style={
              netPosition > 0
                ? styles.footerPositive
                : netPosition < 0
                  ? styles.footerNegative
                  : styles.footerLabel
            }
          >
            Net: {netPosition > 0 ? '+' : netPosition < 0 ? '−' : ''}{Math.abs(netPosition)}
          </Text>
        </View>
      </GlassCard>
    </View>
  );
}

TradingLadderLayoutComponent.displayName = 'TradingLadderLayout';

export const TradingLadderLayout = memo(TradingLadderLayoutComponent);
export default TradingLadderLayout;

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.separator,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  backButton: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbolText: {
    color: theme.colors.label,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  headerAction: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.secondaryBackground,
  },
  cancelText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.loss,
  },
  flattenText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.warn,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    gap: theme.spacing.p2,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.separator,
  },
  qtyLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  columnHeaders: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.separator,
  },
  colHeader: {
    ...theme.typography.caption2Bold,
    flex: 1,
    textAlign: 'center',
    color: theme.colors.tertiaryLabel,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  colHeaderCenter: {
    ...theme.typography.caption2Bold,
    width: 68,
    textAlign: 'center',
    color: theme.colors.tertiaryLabel,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  ladderScroll: {
    flex: 1,
  },
  footer: {
    borderRadius: 0,
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  footerPositive: {
    color: theme.colors.gain,
    ...theme.typography.caption1Bold,
    fontFamily: theme.fontFamily.mono,
  },
  footerNegative: {
    color: theme.colors.loss,
    ...theme.typography.caption1Bold,
    fontFamily: theme.fontFamily.mono,
  },
}));
