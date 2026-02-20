// src/components/layouts/OrderHistoryScreen.tsx
// Tier 2 Layout - Order history screen with filters and list (iOS Native Pro v4)

import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { memo, useState, useCallback, useMemo } from 'react';
import { FlashList } from '@shopify/flash-list';
import { Text, Button } from '../primitives';
import { ThemedScreenLayout } from './ThemedScreenLayout';
import { OrderHistoryItem, type OrderStatus, type OrderSide, type Order } from '../composites/OrderHistoryItem';
import { GlassCard } from '../primitives/GlassCard';

export interface OrderHistoryScreenProps {
  orders: Order[];
  onOrderPress?: (order: Order) => void;
}

function OrderHistoryScreenComponent({
  orders,
  onOrderPress,
}: OrderHistoryScreenProps): React.JSX.Element {
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [sideFilter, setSideFilter] = useState<OrderSide | 'all'>('all');

  const handleStatusFilterPress = useCallback((value: OrderStatus | 'all') => {
    setStatusFilter(value);
  }, []);

  const handleSideFilterPress = useCallback((value: OrderSide | 'all') => {
    setSideFilter(value);
  }, []);

  const handleOrderPress = useCallback((order: Order) => {
    onOrderPress?.(order);
  }, [onOrderPress]);

  const filteredOrders = useMemo(() => orders.filter((order) => {
    if (statusFilter !== 'all' && order.status !== statusFilter) return false;
    if (sideFilter !== 'all' && order.side !== sideFilter) return false;
    return true;
  }), [orders, statusFilter, sideFilter]);

  const renderOrderItem = useCallback(
    ({ item: order }: { item: Order }) => (
      <OrderHistoryItem
        order={order}
        onPress={() => handleOrderPress(order)}
      />
    ),
    [handleOrderPress],
  );

  const keyExtractorOrder = useCallback(
    (item: Order) => item.id,
    [],
  );

  const ListEmpty = useCallback(
    () => (
      <View style={styles.emptyState}>
        <Text variant="body" style={styles.emptyText}>
          No orders found
        </Text>
      </View>
    ),
    [],
  );

  const ListFooter = useCallback(
    () => <View style={styles.listFooter} />,
    [],
  );

  const statusOptions: { value: OrderStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'filled', label: 'Filled' },
    { value: 'pending', label: 'Pending' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  const sideOptions: { value: OrderSide | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'buy', label: 'Buy' },
    { value: 'sell', label: 'Sell' },
  ];

  return (
    <ThemedScreenLayout>
      <View style={styles.container}>
        {/* Filters */}
        <GlassCard style={styles.filtersCard}>
          <View style={styles.filterGroup}>
            <Text variant="caption1" style={styles.filterLabel}>
              Status
            </Text>
            <View style={styles.filterButtons}>
              {statusOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={statusFilter === option.value ? 'filled' : 'outline'}
                  onPress={() => handleStatusFilterPress(option.value)}
                  style={styles.filterChip}
                >
                  {option.label}
                </Button>
              ))}
            </View>
          </View>

          <View style={styles.filterGroup}>
            <Text variant="caption1" style={styles.filterLabel}>
              Side
            </Text>
            <View style={styles.filterButtons}>
              {sideOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={sideFilter === option.value ? 'filled' : 'outline'}
                  onPress={() => handleSideFilterPress(option.value)}
                  style={styles.filterChip}
                >
                  {option.label}
                </Button>
              ))}
            </View>
          </View>
        </GlassCard>

        {/* Orders List */}
        <View style={styles.list}>
          <FlashList
            data={filteredOrders}
            renderItem={renderOrderItem}
            keyExtractor={keyExtractorOrder}
            ListEmptyComponent={ListEmpty}
            ListFooterComponent={ListFooter}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </ThemedScreenLayout>
  );
}

OrderHistoryScreenComponent.displayName = 'OrderHistoryScreen';
export const OrderHistoryScreen = memo(OrderHistoryScreenComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    gap: theme.spacing.p4,
  },
  filtersCard: {
    padding: theme.spacing.cardPadding,
  },
  filterGroup: {
    marginBottom: theme.spacing.p4,
  },
  filterLabel: {
    ...theme.typography.caption1,
    color: theme.colors.secondaryLabel,
    marginBottom: theme.spacing.p1,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: theme.spacing.p1,
  },
  filterChip: {
    flex: 1,
  },
  list: {
    flex: 1,
    gap: theme.spacing.p2,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: theme.spacing.p8 * 3,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.secondaryLabel,
  },
  listFooter: {
    height: theme.spacing.p16 + theme.spacing.p8,
  },
}));
