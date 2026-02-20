// src/components/composites/FuturesListItem.tsx
// Tier 1 Composite — Compact futures contract row for contract list

import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, Badge } from '../primitives';
import { usePress } from '../../hooks/usePress';
import type { FuturesContract } from './ContractCard';

export interface FuturesListItemProps {
  contract: FuturesContract;
  isSelected: boolean;
  onPress: (id: string) => void;
}

function FuturesListItemComponent({
  contract,
  isSelected,
  onPress,
}: FuturesListItemProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const { animatedStyle, pressHandlers } = usePress('chip');

  const handlePress = useCallback(() => {
    onPress(contract.id);
  }, [onPress, contract.id]);

  const expiryLabel = useMemo(() => {
    const d = new Date(contract.expiry);
    return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  }, [contract.expiry]);

  const changeVariant = contract.change >= 0 ? 'gain' : 'loss';
  const changeText = `${contract.change >= 0 ? '+' : '−'}${Math.abs(contract.change).toFixed(2)}%`;

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={handlePress}
        {...pressHandlers}
        style={[
          styles.container,
          isSelected && { borderColor: theme.colors.accent },
        ]}
        accessibilityLabel={`${contract.symbol}, expires ${expiryLabel}, last ${contract.lastPrice.toFixed(2)}, change ${changeText}`}
        accessibilityRole="button"
        accessibilityState={{ selected: isSelected }}
      >
        <View style={styles.left}>
          <Text variant="headline" style={styles.symbol}>
            {contract.symbol}
          </Text>
          <Text variant="caption1" style={styles.expiry}>
            {expiryLabel}
          </Text>
        </View>
        <View style={styles.right}>
          <Text variant="headline" style={styles.price}>
            {contract.lastPrice.toFixed(2)}
          </Text>
          <Badge variant={changeVariant} mono>{changeText}</Badge>
        </View>
      </Pressable>
    </Animated.View>
  );
}

FuturesListItemComponent.displayName = 'FuturesListItem';

export const FuturesListItem = memo(FuturesListItemComponent);
export default FuturesListItem;

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    backgroundColor: theme.colors.cardSurface,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
  },

  left: {
    gap: theme.spacing.p1,
  },
  symbol: {
    color: theme.colors.label,
  },
  expiry: {
    color: theme.colors.tertiaryLabel,
  },
  right: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  price: {
    color: theme.colors.label,
  },
}));
