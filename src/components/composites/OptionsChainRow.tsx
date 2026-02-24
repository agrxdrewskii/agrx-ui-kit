// src/components/composites/OptionsChainRow.tsx
// Tier 1 Composite — Single-side chain row: Strike | Mark | Bid | Ask | IV%
// Shown for either calls or puts depending on parent contractType.

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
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
  contractType: 'call' | 'put';
  onContractPress: (contract: OptionContract) => void;
  currentPrice?: number;
  isSelected?: boolean;
}

const STRIKE_COL_WIDTH = 68;

interface ChainRowCellProps {
  contract: OptionContract;
  strike: number;
  isITM: boolean;
  isATM: boolean;
  isSelected: boolean;
  showGreeks: boolean;
  contractType: 'call' | 'put';
  onPress: () => void;
}

const ChainRowCell = memo(function ChainRowCell({
  contract,
  strike,
  isITM,
  isATM,
  isSelected,
  showGreeks,
  contractType,
  onPress,
}: ChainRowCellProps) {
  const { theme } = useUnistyles();
  const { animatedStyle, pressHandlers } = usePress('chip');

  const isCall = contractType === 'call';
  const mark = (contract.bid + contract.ask) / 2;
  const priceColor = isCall ? theme.colors.gain : theme.colors.loss;

  const rowBg = isSelected
    ? isCall ? theme.colors.gainSoft : theme.colors.lossSoft
    : isITM
      ? isCall
        ? 'rgba(29, 180, 106, 0.06)' as const
        : 'rgba(239, 102, 97, 0.06)' as const
      : undefined;

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.row,
          isATM && styles.atmRow,
          rowBg ? { backgroundColor: rowBg } : undefined,
          isSelected && styles.selectedRow,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${contractType} ${strike}, mark ${mark.toFixed(2)}, bid ${contract.bid.toFixed(2)}, ask ${contract.ask.toFixed(2)}`}
        accessibilityState={{ selected: isSelected }}
      >
        {/* Strike */}
        <View style={styles.strikeCol}>
          {isATM && <View style={[styles.atmIndicator, { backgroundColor: theme.colors.accent }]} />}
            <Text
              variant="caption1"
              style={{
                ...theme.typography.caption1SemiBold,
                fontFamily: theme.fontFamily.mono,
                color: isATM ? theme.colors.accent : theme.colors.label,
              }}
            >
            {strike.toFixed(0)}
          </Text>
          {isITM && (
            <Text variant="caption2" style={{ color: priceColor, opacity: 0.7, fontSize: 10 }}>
              ITM
            </Text>
          )}
        </View>

        {/* Mark */}
        <View style={styles.dataCol}>
            <Text
              variant="subhead"
              style={{
                ...theme.typography.subheadSemiBold,
                fontFamily: theme.fontFamily.mono,
                color: priceColor,
              }}
            >
            {mark.toFixed(2)}
          </Text>
        </View>

        {/* Bid */}
        <View style={styles.dataCol}>
          <Text
            variant="caption1"
            style={{
              fontFamily: theme.fontFamily.mono,
              color: theme.colors.secondaryLabel,
            }}
          >
            {contract.bid.toFixed(2)}
          </Text>
        </View>

        {/* Ask */}
        <View style={styles.dataCol}>
          <Text
            variant="caption1"
            style={{
              fontFamily: theme.fontFamily.mono,
              color: theme.colors.secondaryLabel,
            }}
          >
            {contract.ask.toFixed(2)}
          </Text>
        </View>

        {/* IV% */}
        <View style={styles.dataColNarrow}>
          <Text
            variant="caption1"
            style={{
              fontFamily: theme.fontFamily.mono,
              color: theme.colors.tertiaryLabel,
            }}
          >
            {(contract.iv * 100).toFixed(0)}%
          </Text>
        </View>
      </Pressable>

      {/* Greeks / OI sub-row (shown when showGreeks is on) */}
      {showGreeks && (
        <View style={[styles.greeksSubRow, rowBg ? { backgroundColor: rowBg } : undefined]}>
          <View style={styles.greeksInner}>
            <Text variant="caption2" style={styles.greekItem}>
              <Text variant="caption2" style={styles.greekLabel}>Δ </Text>
              {contract.greeks.delta.toFixed(2)}
            </Text>
            <Text variant="caption2" style={styles.greekItem}>
              <Text variant="caption2" style={styles.greekLabel}>Γ </Text>
              {contract.greeks.gamma.toFixed(4)}
            </Text>
            <Text variant="caption2" style={styles.greekItem}>
              <Text variant="caption2" style={styles.greekLabel}>Θ </Text>
              {contract.greeks.theta.toFixed(4)}
            </Text>
            <Text variant="caption2" style={styles.greekItem}>
              <Text variant="caption2" style={styles.greekLabel}>OI </Text>
              {contract.openInterest >= 1000
                ? `${(contract.openInterest / 1000).toFixed(0)}K`
                : String(contract.openInterest)}
            </Text>
            <Text variant="caption2" style={styles.greekItem}>
              <Text variant="caption2" style={styles.greekLabel}>Vol </Text>
              {contract.volume >= 1000
                ? `${(contract.volume / 1000).toFixed(0)}K`
                : String(contract.volume)}
            </Text>
          </View>
        </View>
      )}
    </Animated.View>
  );
});
ChainRowCell.displayName = 'ChainRowCell';

function OptionsChainRowComponent({
  strike,
  call,
  put,
  showGreeks,
  contractType,
  onContractPress,
  currentPrice,
  isSelected = false,
}: OptionsChainRowProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const contract = contractType === 'call' ? call : put;

  const handlePress = useCallback(() => {
    if (contract) onContractPress(contract);
  }, [contract, onContractPress]);

  const isATM =
    currentPrice !== undefined &&
    Math.abs(currentPrice - strike) === Math.min(
      ...([call, put]
        .filter(Boolean)
        .map((c) => Math.abs((c as OptionContract).strike - currentPrice))),
    ) &&
    Math.abs(currentPrice - strike) < 20;

  if (!contract) {
    return (
      <View style={styles.emptyRow}>
        <View style={styles.strikeCol}>
          <Text variant="caption1" style={{ fontFamily: theme.fontFamily.mono, color: theme.colors.quaternaryLabel }}>
            {strike.toFixed(0)}
          </Text>
        </View>
        <Text variant="caption1" style={styles.dash}>—</Text>
      </View>
    );
  }

  return (
    <ChainRowCell
      contract={contract}
      strike={strike}
      isITM={contract.isITM}
      isATM={isATM}
      isSelected={isSelected}
      showGreeks={showGreeks}
      contractType={contractType}
      onPress={handlePress}
    />
  );
}

OptionsChainRowComponent.displayName = 'OptionsChainRow';
export const OptionsChainRow = memo(OptionsChainRowComponent);

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingHorizontal: theme.spacing.p4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  atmRow: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.accent,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.accent,
  },
  selectedRow: {
    // background set inline
  },

  strikeCol: {
    width: STRIKE_COL_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  atmIndicator: {
    width: 3,
    height: 14,
    borderRadius: 2,
  },
  dataCol: {
    flex: 1,
    alignItems: 'center',
  },
  dataColNarrow: {
    width: 44,
    alignItems: 'center',
  },

  // Greeks sub-row
  greeksSubRow: {
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  greeksInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p4,
  },
  greekItem: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
    fontSize: 11,
  },
  greekLabel: {
    color: theme.colors.tertiaryLabel,
    fontSize: 11,
  },

  emptyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingHorizontal: theme.spacing.p4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  dash: {
    color: theme.colors.quaternaryLabel,
    flex: 1,
    textAlign: 'center',
  },
}));
