// src/components/composites/CompetitionLeaderboard.tsx
// Tier 1 Composite — Production-grade competition leaderboard

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FlashList } from '@shopify/flash-list';
import { Text, GlassCard } from '../primitives';

export interface LeaderboardEntry {
  rank: number;
  username: string;
  avatarUrl?: string;
  portfolioValue: number;
  pnlPercent: number;
  trades: number;
  isCurrentUser?: boolean;
}

export interface CompetitionLeaderboardProps {
  entries: LeaderboardEntry[];
  title?: string;
}

const RANK_MEDALS: Record<number, string> = { 1: '\u{1F947}', 2: '\u{1F948}', 3: '\u{1F949}' };

const LeaderboardEntryRow = memo(function LeaderboardEntryRow({
  entry,
}: {
  entry: LeaderboardEntry;
}): React.JSX.Element {
  const { theme } = useUnistyles();

  const rankColor =
    entry.rank === 1
      ? theme.colors.warn
      : entry.rank === 2
        ? theme.colors.secondaryLabel
        : entry.rank === 3
          ? theme.colors.gain
          : theme.colors.tertiaryLabel;

  const medal = RANK_MEDALS[entry.rank];
  const pnlIsGain = entry.pnlPercent >= 0;

  return (
    <View
      style={entry.isCurrentUser ? styles.rowHighlighted : styles.row}
      accessibilityLabel={`Rank ${entry.rank}, ${entry.username}, portfolio €${entry.portfolioValue.toLocaleString()}, P and L ${entry.pnlPercent >= 0 ? 'plus' : 'minus'} ${Math.abs(entry.pnlPercent).toFixed(1)} percent, ${entry.trades} trades`}
      accessibilityRole="text"
    >
      {/* Accent tint for current user */}
      {entry.isCurrentUser && (
        <View style={styles.currentUserTint(theme.colors.accent)} />
      )}
      {/* Rank tint for top 3 */}
      {entry.rank <= 3 && !entry.isCurrentUser && (
        <View style={styles.topRowTint(theme.colors.accent)} />
      )}

      <View style={styles.rankCell}>
        <Text variant="title3" style={styles.rankText(rankColor)}>
          {medal ?? `#${entry.rank}`}
        </Text>
      </View>

      <View style={styles.traderCell}>
        <Text variant="headline" style={styles.username}>
          {entry.username}
        </Text>
      </View>

      <View style={styles.portfolioCell}>
        <Text variant="headline" style={styles.portfolioValue}>
          €{entry.portfolioValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
        </Text>
      </View>

      <View style={styles.pnlCell}>
        <Text
          variant="headline"
          style={pnlIsGain ? styles.pnlGain : styles.pnlLoss}
        >
          {pnlIsGain ? '+' : '−'}{Math.abs(entry.pnlPercent).toFixed(1)}%
        </Text>
      </View>

      <View style={styles.tradesCell}>
        <Text variant="headline" style={styles.tradesCount}>
          {entry.trades}
        </Text>
      </View>
    </View>
  );
});

LeaderboardEntryRow.displayName = 'LeaderboardEntryRow';

const entryKeyExtractor = (item: LeaderboardEntry) => `${item.rank}-${item.username}`;

const ListHeader = memo(function ListHeader({ title }: { title: string }) {
  return (
    <View style={styles.card}>
      <Text variant="title3" style={styles.title}>
        {title}
      </Text>

      {/* Column headers */}
      <View style={styles.headerRow}>
        <View style={styles.rankCell}>
          <Text variant="caption1" style={styles.headerText}>
            Rank
          </Text>
        </View>
        <View style={styles.traderCell}>
          <Text variant="caption1" style={styles.headerText}>
            Trader
          </Text>
        </View>
        <View style={styles.portfolioCell}>
          <Text variant="caption1" style={styles.headerText}>
            Portfolio
          </Text>
        </View>
        <View style={styles.pnlCell}>
          <Text variant="caption1" style={styles.headerText}>
            P&L
          </Text>
        </View>
        <View style={styles.tradesCell}>
          <Text variant="caption1" style={styles.headerText}>
            Trades
          </Text>
        </View>
      </View>
    </View>
  );
});
ListHeader.displayName = 'CompetitionLeaderboard_ListHeader';

function CompetitionLeaderboardComponent({
  entries,
  title = 'Leaderboard',
}: CompetitionLeaderboardProps): React.JSX.Element {
  const renderEntry = useCallback(
    ({ item }: { item: LeaderboardEntry }) => <LeaderboardEntryRow entry={item} />,
    [],
  );

  const headerComponent = useCallback(
    () => <ListHeader title={title} />,
    [title],
  );

  return (
    <GlassCard style={styles.card}>
      <FlashList
        data={entries}
        renderItem={renderEntry}
        keyExtractor={entryKeyExtractor}
        ListHeaderComponent={headerComponent}
        scrollEnabled={false}
      />
    </GlassCard>
  );
}

CompetitionLeaderboardComponent.displayName = 'CompetitionLeaderboard';

export const CompetitionLeaderboard = memo(CompetitionLeaderboardComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  title: {
    color: theme.colors.label,
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  headerText: {
    color: theme.colors.secondaryLabel,
    ...theme.typography.caption1SemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
    overflow: 'hidden',
  },
  rowHighlighted: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
    overflow: 'hidden',
    borderRadius: theme.radii.sm,
  },
  currentUserTint: (accentColor: string) => ({
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: accentColor,
    opacity: 0.1,
  }),
  topRowTint: (accentColor: string) => ({
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: accentColor,
    opacity: 0.04,
  }),
  rankCell: {
    flex: 0.6,
    alignItems: 'center',
  },
  rankText: (color: string) => ({
    ...theme.typography.title3Bold,
    fontFamily: theme.fontFamily.mono,
    color,
  }),
  traderCell: {
    flex: 1.4,
    paddingLeft: theme.spacing.p2,
  },
  username: {
    color: theme.colors.label,
  },
  portfolioCell: {
    flex: 1.2,
    alignItems: 'flex-end',
  },
  portfolioValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  pnlCell: {
    flex: 1,
    alignItems: 'flex-end',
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
  tradesCell: {
    flex: 0.5,
    alignItems: 'center',
  },
  tradesCount: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
}));
