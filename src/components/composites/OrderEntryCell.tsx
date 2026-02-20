// src/components/composites/OrderEntryCell.tsx
// Tier 1 Composite — Clickable bid/ask cell in the trading ladder

import React, { memo, useCallback } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';

export interface OrderEntryCellProps {
  side: 'bid' | 'ask';
  size: number;
  depth: number; // 0-1 proportion for background fill
  onPress?: () => void;
}

function OrderEntryCellComponent({
  side,
  size,
  depth,
  onPress,
}: OrderEntryCellProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const tintColor = side === 'bid' ? theme.colors.gain : theme.colors.loss;
  const clampedDepth = Math.max(0, Math.min(1, depth));

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`${side === 'bid' ? 'Place buy order' : 'Place sell order'}, size ${size}`}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      {/* Depth tint background */}
      <View
        style={[
          styles.depthFill,
          {
            backgroundColor: tintColor,
            opacity: clampedDepth * 0.25,
          } as ViewStyle,
        ]}
      />
      {/* Size text */}
      <Text variant="caption1" style={styles.sizeText}>
        {size > 0 ? size.toLocaleString() : '—'}
      </Text>
    </Pressable>
  );
}

OrderEntryCellComponent.displayName = 'OrderEntryCell';

export const OrderEntryCell = memo(OrderEntryCellComponent);
export default OrderEntryCell;

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: theme.radii.xs,
    overflow: 'hidden',
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  depthFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sizeText: {
    ...theme.typography.caption1SemiBold,
    fontFamily: theme.fontFamily.mono,
    color: theme.colors.label,
  },
}));
