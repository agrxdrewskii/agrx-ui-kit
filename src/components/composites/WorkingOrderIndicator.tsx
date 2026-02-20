// src/components/composites/WorkingOrderIndicator.tsx
// Tier 1 Composite — Working order tag displayed on a trading ladder row

import React, { memo, useCallback } from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

export interface WorkingOrder {
  id: string;
  side: 'buy' | 'sell';
  price: number;
  quantity: number;
  type: 'limit' | 'stop';
}

export interface WorkingOrderIndicatorProps {
  order: WorkingOrder;
  onCancel?: (id: string) => void;
  onModify?: (id: string) => void;
}

function WorkingOrderIndicatorComponent({
  order,
  onCancel,
  onModify,
}: WorkingOrderIndicatorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleCancel = useCallback(() => {
    onCancel?.(order.id);
  }, [onCancel, order.id]);

  const handleModify = useCallback(() => {
    onModify?.(order.id);
  }, [onModify, order.id]);

  const pillColor = order.side === 'buy' ? theme.colors.gain : theme.colors.loss;

  return (
    <View style={styles.container}>
      {/* Side-colored pill */}
      <Pressable
        onPress={handleModify}
        accessibilityLabel={`${order.side} ${order.type} order, quantity ${order.quantity}`}
        accessibilityRole="button"
        style={styles.pill}
      >
        <View
          style={[
            styles.pillTint,
            { backgroundColor: pillColor },
          ]}
        />
        <Text variant="caption2" style={styles.quantityText}>
          {order.quantity}
        </Text>
      </Pressable>

      {/* Cancel button */}
      <Pressable
        onPress={handleCancel}
        accessibilityLabel={`Cancel ${order.side} order`}
        accessibilityRole="button"
        style={styles.cancelButton}
      >
        <Ionicons name="close" size={12} color={theme.colors.loss} />
      </Pressable>
    </View>
  );
}

WorkingOrderIndicatorComponent.displayName = 'WorkingOrderIndicator';

export const WorkingOrderIndicator = memo(WorkingOrderIndicatorComponent);
export default WorkingOrderIndicator;

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  pill: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p0_5,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.2,
  },
  quantityText: {
    ...theme.typography.caption2Bold,
    fontFamily: theme.fontFamily.mono,
    color: theme.colors.label,
  },
  cancelButton: {
    width: 18,
    height: 18,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.secondaryBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
}));
