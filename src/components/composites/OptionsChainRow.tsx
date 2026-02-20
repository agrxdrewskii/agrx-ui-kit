// src/components/composites/OptionsChainRow.tsx
// Tier 1 Composite — Single T-shaped row: call on left, strike center, put on right

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';

export interface OptionContract {
  id: string;
  strike: number;
  expirationDate: string;
  type: 'call' | 'put';
  bid: number;
  ask: number;
  last: number;
  volume: number;
  openInterest: number;
  iv: number;
  greeks: {
    delta: number;
    gamma: number;
    theta: number;
    vega: number;
  };
  isITM: boolean;
}

export interface OptionsChainRowProps {
  strike: number;
  call?: OptionContract;
  put?: OptionContract;
  showGreeks: boolean;
  onContractPress: (contract: OptionContract) => void;
  /** Current underlying price for moneyness-based color intensity */
  currentPrice?: number;
}

interface ContractCellProps {
  contract: OptionContract;
  side: 'call' | 'put';
  showGreeks: boolean;
  onPress: () => void;
  strike: number;
  priceColor: string;
  itmBg: string | undefined;
}

const ContractCell = memo(function ContractCell({
  contract,
  side,
  showGreeks,
  onPress,
  strike,
  priceColor,
  itmBg,
}: ContractCellProps) {
  const { animatedStyle, pressHandlers } = usePress('chip');
  const bgStyle: ViewStyle | undefined = itmBg ? { backgroundColor: itmBg } : undefined;

  return (
    <Animated.View style={[{ flex: 1 }, animatedStyle]}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[styles.contractCell, bgStyle]}
        accessibilityLabel={`${side} ${strike} bid ${contract.bid} ask ${contract.ask}`}
        accessibilityRole="button"
      >
        <View style={styles.priceRow}>
          <Text variant="caption2" style={styles.dimLabel}>Bid</Text>
          <Text variant="caption2" style={styles.dimLabel}>Ask</Text>
          <Text variant="caption2" style={styles.dimLabel}>Last</Text>
        </View>
        <View style={styles.priceRow}>
          <Text variant="caption1" style={{ ...styles.monoValue, color: priceColor }}>
            {contract.bid.toFixed(2)}
          </Text>
          <Text variant="caption1" style={{ ...styles.monoValue, color: priceColor }}>
            {contract.ask.toFixed(2)}
          </Text>
          <Text variant="caption1" style={{ ...styles.monoValue, color: priceColor }}>
            {contract.last.toFixed(2)}
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text variant="caption2" style={styles.dimLabel}>Vol</Text>
          <Text variant="caption2" style={styles.dimLabel}>OI</Text>
          {showGreeks && <Text variant="caption2" style={styles.dimLabel}>Δ</Text>}
        </View>
        <View style={styles.priceRow}>
          <Text variant="caption2" style={styles.metricValue}>
            {contract.volume.toLocaleString()}
          </Text>
          <Text variant="caption2" style={styles.metricValue}>
            {contract.openInterest.toLocaleString()}
          </Text>
          {showGreeks && (
            <Text variant="caption2" style={styles.metricValue}>
              {contract.greeks.delta.toFixed(2)}
            </Text>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
});

function OptionsChainRowComponent({
  strike,
  call,
  put,
  showGreeks,
  onContractPress,
  currentPrice,
}: OptionsChainRowProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleCallPress = useCallback(() => {
    if (call) onContractPress(call);
  }, [call, onContractPress]);

  const handlePutPress = useCallback(() => {
    if (put) onContractPress(put);
  }, [put, onContractPress]);

  const renderSide = (
    contract: OptionContract | undefined,
    side: 'call' | 'put',
    onPress: () => void,
  ) => {
    if (!contract) {
      return (
        <View style={styles.emptyCell}>
          <Text variant="caption1" style={styles.dash}>—</Text>
        </View>
      );
    }

    const priceColor = side === 'call' ? theme.colors.gain : theme.colors.loss;

    // Compute moneyness depth for gradient ITM shading
    let itmBg: string | undefined;
    if (contract.isITM && currentPrice && currentPrice > 0) {
      const depth = Math.min(1, Math.abs(currentPrice - strike) / currentPrice / 0.1);
      const _baseOpacity = 0.06 + depth * 0.14; // Range: 0.06 to 0.20
      const tintColor = side === 'call' ? theme.colors.gainTint : theme.colors.lossTint;
      // Use the tint token as base, overlay with tertiaryBackground for extra depth
      itmBg = depth > 0.3 ? tintColor : theme.colors.tertiaryBackground;
    }

    return (
      <ContractCell
        contract={contract}
        side={side}
        showGreeks={showGreeks}
        onPress={onPress}
        strike={strike}
        priceColor={priceColor}
        itmBg={itmBg}
      />
    );
  };

  return (
    <View style={styles.row}>
      {renderSide(call, 'call', handleCallPress)}
      <View style={styles.strikeCell}>
        <Text variant="body" style={styles.strikeText}>{strike.toFixed(0)}</Text>
      </View>
      {renderSide(put, 'put', handlePutPress)}
    </View>
  );
}

OptionsChainRowComponent.displayName = 'OptionsChainRow';

export const OptionsChainRow = memo(OptionsChainRowComponent);

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p1,
    gap: theme.spacing.p1,
  },
  contractCell: {
    flex: 1,
    padding: theme.spacing.p2,
    borderRadius: theme.radii.sm,
    gap: theme.spacing.p1,
  },
  emptyCell: {
    flex: 1,
    padding: theme.spacing.p2,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dimLabel: {
    color: theme.colors.tertiaryLabel,
    flex: 1,
    textAlign: 'center',
  },
  monoValue: {
    fontFamily: theme.fontFamily.mono,
    flex: 1,
    textAlign: 'center',
  },
  metricValue: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.mono,
    flex: 1,
    textAlign: 'center',
  },
  strikeCell: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  strikeText: {
    color: theme.colors.label,
    ...theme.typography.bodyBold,
    fontFamily: theme.fontFamily.mono,
  },
  dash: {
    color: theme.colors.separator,
  },
}));
