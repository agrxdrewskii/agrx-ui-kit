// src/components/composites/DividendCard.tsx
// Tier 1 Composite — Dividend celebration/tracking card

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';

export interface LatestDividend {
  symbol: string;
  amount: number;
  date: string;
}

export interface DividendCardProps {
  latestDividend?: LatestDividend;
  totalDividends: number;
}

function DividendCardComponent({
  latestDividend,
  totalDividends,
}: DividendCardProps): React.JSX.Element {
  return (
    <GlassCard style={styles.card}>
      {/* Latest dividend celebration */}
      {latestDividend != null && (
        <View style={styles.celebration}>
          <View style={styles.celebrationHeader}>
            <Text variant="headline" style={styles.celebrationTitle}>
              Dividend Received!
            </Text>
            <Badge variant="gain" mono>+€{latestDividend.amount.toFixed(2)}</Badge>
          </View>
          <Text variant="body" style={styles.celebrationDetail}>
            {latestDividend.symbol} · {latestDividend.date}
          </Text>
        </View>
      )}

      {/* Total dividends */}
      <View style={styles.totalRow}>
        <Text variant="subhead" style={styles.totalLabel}>
          Total Dividends Received
        </Text>
        <Text variant="title3" style={styles.totalValue}>
          €{totalDividends.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </Text>
      </View>
    </GlassCard>
  );
}

DividendCardComponent.displayName = 'DividendCard';

export const DividendCard = memo(DividendCardComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p4,
  },
  celebration: {
    gap: theme.spacing.p2,
    paddingBottom: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  celebrationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  celebrationTitle: {
    ...theme.typography.headlineBold,
    color: theme.colors.gain,
  },
  celebrationDetail: {
    color: theme.colors.secondaryLabel,
  },
  totalRow: {
    gap: theme.spacing.p1,
  },
  totalLabel: {
    color: theme.colors.secondaryLabel,
  },
  totalValue: {
    color: theme.colors.label,
    ...theme.typography.title3Bold,
    fontFamily: theme.fontFamily.mono,
  },
}));
