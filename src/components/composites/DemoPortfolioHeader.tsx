// src/components/composites/DemoPortfolioHeader.tsx
// Tier 1 Composite — Virtual portfolio header with reset

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export interface DemoPortfolioHeaderProps {
  balance: number;
  dailyPnl: number;
  totalPnl: number;
  onReset?: () => void;
  isResetting?: boolean;
}

function DemoPortfolioHeaderComponent({
  balance,
  dailyPnl,
  totalPnl,
  onReset,
  isResetting = false,
}: DemoPortfolioHeaderProps): React.JSX.Element {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { theme } = useUnistyles();

  const handleReset = useCallback(() => {
    onReset?.();
  }, [onReset]);

  const formattedBalance = useMemo(
    () =>
      balance.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [balance],
  );

  const dailyFormatted = useMemo(() => {
    const sign = dailyPnl >= 0 ? '+' : '';
    return {
      text: `${sign}€${Math.abs(dailyPnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      isGain: dailyPnl >= 0,
    };
  }, [dailyPnl]);

  const totalFormatted = useMemo(() => {
    const sign = totalPnl >= 0 ? '+' : '';
    return {
      text: `${sign}€${Math.abs(totalPnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      isGain: totalPnl >= 0,
    };
  }, [totalPnl]);

  return (
    <GlassCard style={styles.card}>
      <Text variant="subhead" style={styles.label}>
        Virtual Portfolio
      </Text>

      <Text variant="largeTitle" style={styles.balance}>
        €{formattedBalance}
      </Text>

      <View style={styles.pnlRow}>
        <View style={styles.pnlCol}>
          <Text variant="caption1" style={styles.pnlLabel}>
            Daily P&L
          </Text>
          <Text variant="headline" style={dailyFormatted.isGain ? styles.pnlGain : styles.pnlLoss}>
            {dailyFormatted.text}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.pnlCol}>
          <Text variant="caption1" style={styles.pnlLabel}>
            Total P&L
          </Text>
          <Text variant="headline" style={totalFormatted.isGain ? styles.pnlGain : styles.pnlLoss}>
            {totalFormatted.text}
          </Text>
        </View>
      </View>

      {onReset != null && (
        <Pressable
          onPress={handleReset}
          disabled={isResetting}
          style={isResetting ? styles.resetButtonDisabled : styles.resetButton}
          accessibilityLabel="Reset portfolio to 100,000 euros"
          accessibilityRole="button"
        >
          <Text variant="caption1" style={styles.resetText}>
            {isResetting ? 'Resetting...' : 'Reset to €100,000'}
          </Text>
        </Pressable>
      )}
    </GlassCard>
  );
}

DemoPortfolioHeaderComponent.displayName = 'DemoPortfolioHeader';

export const DemoPortfolioHeader = memo(DemoPortfolioHeaderComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  balance: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  pnlRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: theme.spacing.p3,
  },
  pnlCol: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  pnlLabel: {
    color: theme.colors.secondaryLabel,
  },
  pnlGain: {
    color: theme.colors.gain,
    ...theme.typography.headlineSemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  pnlLoss: {
    color: theme.colors.loss,
    ...theme.typography.headlineSemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  divider: {
    width: 1,
    backgroundColor: theme.colors.separator,
  },
  resetButton: {
    alignSelf: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.sm,
    borderWidth: 0.5,
    borderColor: theme.colors.warn,
  },
  resetButtonDisabled: {
    alignSelf: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.sm,
    borderWidth: 0.5,
    borderColor: theme.colors.warn,
    opacity: 0.5,
  },
  resetText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.warn,
  },
}));
