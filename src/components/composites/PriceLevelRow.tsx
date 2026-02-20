// src/components/composites/PriceLevelRow.tsx
// Tier 1 Composite — Single row in the trading ladder (DOM)

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { OrderEntryCell } from './OrderEntryCell';
import { WorkingOrderIndicator, type WorkingOrder } from './WorkingOrderIndicator';
import { VolumeProfileBar } from './VolumeProfileBar';

export interface PriceLevel {
  price: number;
  bidSize: number;
  askSize: number;
  totalVolume: number;
  isCurrentPrice: boolean;
}

export interface PriceLevelRowProps {
  level: PriceLevel;
  workingOrder?: WorkingOrder;
  maxSize: number;
  maxVolume: number;
  onBidPress?: (price: number) => void;
  onAskPress?: (price: number) => void;
  onCancelOrder?: (orderId: string) => void;
}

function PriceLevelRowComponent({
  level,
  workingOrder,
  maxSize,
  maxVolume,
  onBidPress,
  onAskPress,
  onCancelOrder,
}: PriceLevelRowProps): React.JSX.Element {
  useUnistyles();

  const handleBidPress = useCallback(() => {
    onBidPress?.(level.price);
  }, [onBidPress, level.price]);

  const handleAskPress = useCallback(() => {
    onAskPress?.(level.price);
  }, [onAskPress, level.price]);

  const handleCancelOrder = useCallback(
    (orderId: string) => {
      onCancelOrder?.(orderId);
    },
    [onCancelOrder],
  );

  const bidDepth = maxSize > 0 ? level.bidSize / maxSize : 0;
  const askDepth = maxSize > 0 ? level.askSize / maxSize : 0;
  // Determine if this level is the POC (highest volume)
  const isPOC = maxVolume > 0 && level.totalVolume === maxVolume;

  return (
    <View style={[styles.container, level.isCurrentPrice && styles.currentRow]}>
      {/* Accent highlight for current price */}
      {level.isCurrentPrice && <View style={styles.currentHighlight} />}

      {/* Volume bar */}
      <View style={styles.volumeCell}>
        <VolumeProfileBar volume={level.totalVolume} maxVolume={maxVolume} isPOC={isPOC} />
      </View>

      {/* Bid depth bar + Bid size */}
      <OrderEntryCell side="bid" size={level.bidSize} depth={bidDepth} onPress={handleBidPress} />

      {/* Price */}
      <View style={styles.priceCell}>
        <Text
          variant="caption1"
          style={level.isCurrentPrice ? styles.priceTextCurrent : styles.priceText}
        >
          {level.price.toFixed(2)}
        </Text>
      </View>

      {/* Ask size + Ask depth bar */}
      <OrderEntryCell side="ask" size={level.askSize} depth={askDepth} onPress={handleAskPress} />

      {/* Working order indicator */}
      <View style={styles.orderCell}>
        {workingOrder ? (
          <WorkingOrderIndicator order={workingOrder} onCancel={handleCancelOrder} />
        ) : null}
      </View>
    </View>
  );
}

PriceLevelRowComponent.displayName = 'PriceLevelRow';

export const PriceLevelRow = memo(PriceLevelRowComponent);
export default PriceLevelRow;

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p2,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.separator,
    minHeight: 40,
    overflow: 'hidden',
  },
  currentRow: {
    borderLeftWidth: 2,
    borderLeftColor: theme.colors.accent,
  },
  currentHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.accent,
    opacity: 0.06,
  },
  volumeCell: {
    width: 52,
    paddingRight: theme.spacing.p1,
  },
  priceCell: {
    width: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceText: {
    ...theme.typography.caption1SemiBold,
    fontFamily: theme.fontFamily.mono,
    color: theme.colors.label,
  },
  priceTextCurrent: {
    ...theme.typography.caption1Bold,
    fontFamily: theme.fontFamily.mono,
    color: theme.colors.accent,
  },
  orderCell: {
    width: 72,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingLeft: theme.spacing.p1,
  },
}));
