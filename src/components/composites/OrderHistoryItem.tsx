// src/components/composites/OrderHistoryItem.tsx
// Tier 1 Composite — Production-grade order history row

import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';
import type { BadgeVariant } from '../primitives/Badge';

export type OrderSide = 'buy' | 'sell';

export type OrderStatus = 'filled' | 'pending' | 'cancelled' | 'failed';

type OrderHistoryOrderType = 'market' | 'limit' | 'stop';

export interface Order {
  id: string;
  symbol: string;
  side: OrderSide;
  type: OrderHistoryOrderType;
  status: OrderStatus;
  price?: number;
  quantity: number;
  filledPrice?: number;
  createdAt: string;
}

export interface OrderHistoryItemProps {
  order: Order;
  onPress?: () => void;
  style?: ViewStyle;
}

const STATUS_BADGE_VARIANT: Record<OrderStatus, BadgeVariant> = {
  filled: 'gain',
  pending: 'warn',
  cancelled: 'orange',
  failed: 'loss',
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  filled: 'Filled',
  pending: 'Pending',
  cancelled: 'Cancelled',
  failed: 'Failed',
};

const SIDE_LABEL: Record<OrderSide, string> = {
  buy: 'Buy',
  sell: 'Sell',
};

const TYPE_LABEL: Record<OrderHistoryOrderType, string> = {
  market: 'Market',
  limit: 'Limit',
  stop: 'Stop',
};

function OrderHistoryItemComponent({
  order,
  onPress,
  style,
}: OrderHistoryItemProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const displayPrice = useMemo(() => {
    if (order.filledPrice != null) return `€${order.filledPrice.toFixed(2)}`;
    if (order.price != null) return `€${order.price.toFixed(2)}`;
    return 'Market';
  }, [order.filledPrice, order.price]);

  const formattedDate = useMemo(() => {
    try {
      return new Date(order.createdAt).toLocaleDateString();
    } catch {
      return order.createdAt;
    }
  }, [order.createdAt]);

  const sideColor = order.side === 'buy' ? theme.colors.gain : theme.colors.loss;

  const content = (
    <GlassCard style={style}>
      {/* Top row: Symbol + Side label + Badge */}
      <View style={styles.topRow}>
        <View style={styles.symbolRow}>
          <Text variant="title3" style={styles.symbol}>
            {order.symbol}
          </Text>
          <Text variant="caption1SemiBold" style={{ color: sideColor }}>
            {SIDE_LABEL[order.side]}
          </Text>
        </View>
        <Badge variant={STATUS_BADGE_VARIANT[order.status]}>
          {STATUS_LABEL[order.status]}
        </Badge>
      </View>

      {/* Middle row: Type + Price */}
      <View style={styles.detailRow}>
        <Text variant="body" style={styles.secondaryText}>
          {TYPE_LABEL[order.type]}
        </Text>
        <Text variant="headline" style={styles.priceText}>
          {displayPrice}
        </Text>
      </View>

      {/* Bottom row: Quantity + Date */}
      <View style={styles.detailRow}>
        <Text variant="caption1" style={styles.tertiaryText}>
          {order.quantity.toLocaleString()} shares
        </Text>
        <Text variant="caption1" style={styles.tertiaryText}>
          {formattedDate}
        </Text>
      </View>
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`${order.symbol} ${SIDE_LABEL[order.side]} order, ${STATUS_LABEL[order.status]}, ${displayPrice}`}
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

OrderHistoryItemComponent.displayName = 'OrderHistoryItem';

export default memo(OrderHistoryItemComponent);

// Also export as named for backward compat
export const OrderHistoryItem = memo(OrderHistoryItemComponent);

const styles = StyleSheet.create((theme) => ({
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.p2,
  },
  symbolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  symbol: {
    color: theme.colors.label,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.p1,
  },
  secondaryText: {
    color: theme.colors.secondaryLabel,
  },
  priceText: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  tertiaryText: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
}));
