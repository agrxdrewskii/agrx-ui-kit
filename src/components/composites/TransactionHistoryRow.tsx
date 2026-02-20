// src/components/composites/TransactionHistoryRow.tsx
// Tier 1 Composite — Transaction row with type icon, and export header

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

// ── Types ────────────────────────────────────────────────────────────────────

export interface Transaction {
  id: string;
  type: 'trade' | 'deposit' | 'withdrawal' | 'dividend' | 'fee';
  symbol?: string;
  description: string;
  amount: number;
  date: string;
}

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

// ── Icon mapping ─────────────────────────────────────────────────────────────

const TRANSACTION_ICON: Record<Transaction['type'], IoniconsName> = {
  trade: 'swap-horizontal',
  deposit: 'arrow-down',
  withdrawal: 'arrow-up',
  dividend: 'cash-outline',
  fee: 'card-outline',
};

// ── TransactionHistoryRow ────────────────────────────────────────────────────

export interface TransactionHistoryRowProps {
  transaction: Transaction;
  onPress?: () => void;
}

function TransactionHistoryRowComponent({
  transaction,
  onPress,
}: TransactionHistoryRowProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const isPositive = transaction.amount >= 0;

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const iconColor = isPositive ? theme.colors.gain : theme.colors.loss;
  const iconName = TRANSACTION_ICON[transaction.type];

  const row = (
    <View style={styles.row}>
      {/* Type icon */}
      <View style={styles.iconContainer}>
        <View style={styles.iconBg}>
          <Ionicons name={iconName} size={18} color={iconColor} />
        </View>
      </View>

      {/* Description + date */}
      <View style={styles.info}>
        <Text variant="body" style={styles.description}>
          {transaction.description}
        </Text>
        <Text variant="caption2" style={styles.date}>
          {transaction.date}
        </Text>
      </View>

      {/* Amount */}
      <Text variant="headline" style={isPositive ? styles.amountGain : styles.amountLoss}>
        {isPositive ? '+' : '−'}€{Math.abs(transaction.amount).toFixed(2)}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`${transaction.description}, ${isPositive ? 'credit' : 'debit'} €${Math.abs(transaction.amount).toFixed(2)}`}
        accessibilityRole="button"
      >
        {row}
      </Pressable>
    );
  }

  return row;
}

TransactionHistoryRowComponent.displayName = 'TransactionHistoryRow';

export const TransactionHistoryRow = memo(TransactionHistoryRowComponent);

// ── TransactionHistoryHeader ─────────────────────────────────────────────────

export interface TransactionHistoryHeaderProps {
  onExport: () => void;
}

function TransactionHistoryHeaderComponent({
  onExport,
}: TransactionHistoryHeaderProps): React.JSX.Element {
  const handleExport = useCallback(() => {
    onExport();
  }, [onExport]);

  return (
    <View style={styles.header}>
      <Text variant="headline" style={styles.headerTitle}>
        Transaction History
      </Text>
      <Pressable
        onPress={handleExport}
        style={styles.exportButton}
        accessibilityLabel="Export transactions to CSV"
        accessibilityRole="button"
      >
        <Ionicons name="download-outline" size={16} color={styles.exportText.color} />
        <Text variant="caption1" style={styles.exportText}>
          Export CSV
        </Text>
      </Pressable>
    </View>
  );
}

TransactionHistoryHeaderComponent.displayName = 'TransactionHistoryHeader';

export const TransactionHistoryHeader = memo(TransactionHistoryHeaderComponent);

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  // Row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p3,
  },
  iconContainer: {
    width: sizes.touchTargetSm,
    height: sizes.touchTargetSm,
  },
  iconBg: {
    width: sizes.touchTargetSm,
    height: sizes.touchTargetSm,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  description: {
    color: theme.colors.label,
  },
  date: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  amountGain: {
    color: theme.colors.gain,
    ...theme.typography.headlineSemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  amountLoss: {
    color: theme.colors.loss,
    ...theme.typography.headlineSemiBold,
    fontFamily: theme.fontFamily.mono,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
  },
  headerTitle: {
    color: theme.colors.label,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    borderWidth: 0.5,
    borderColor: theme.colors.accent,
  },
  exportText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accent,
  },
}));
