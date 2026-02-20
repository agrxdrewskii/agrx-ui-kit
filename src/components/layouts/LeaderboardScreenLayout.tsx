// src/components/layouts/LeaderboardScreenLayout.tsx
// Tier 2 Layout — Full leaderboard screen with category filters and period toggle

import React, { memo, useState, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, GlassCard } from '../primitives';
import {
  LeaderboardRow,
  type LeaderboardRowEntry,
} from '../composites/LeaderboardRow';

export type LeaderboardCategory =
  | 'top_gainers'
  | 'most_active'
  | 'best_streak'
  | 'top_options';

export type LeaderboardPeriod = 'weekly' | 'monthly';

const CATEGORIES: { value: LeaderboardCategory; label: string }[] = [
  { value: 'top_gainers', label: 'Top Gainers' },
  { value: 'most_active', label: 'Most Active' },
  { value: 'best_streak', label: 'Best Streak' },
  { value: 'top_options', label: 'Top Options' },
];

const PERIODS: { value: LeaderboardPeriod; label: string }[] = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

export interface LeaderboardScreenLayoutProps {
  entries: LeaderboardRowEntry[];
  currentUserEntry?: { rank: number; score: number };
  onCategoryChange?: (cat: LeaderboardCategory) => void;
  onPeriodChange?: (period: LeaderboardPeriod) => void;
  style?: ViewStyle;
}

function LeaderboardScreenLayoutComponent({
  entries,
  currentUserEntry,
  onCategoryChange,
  onPeriodChange,
  style,
}: LeaderboardScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] =
    useState<LeaderboardCategory>('top_gainers');
  const [selectedPeriod, setSelectedPeriod] =
    useState<LeaderboardPeriod>('weekly');

  const handleCategoryPress = useCallback(
    (cat: LeaderboardCategory) => {
      setSelectedCategory(cat);
      onCategoryChange?.(cat);
    },
    [onCategoryChange],
  );

  const handlePeriodPress = useCallback(
    (period: LeaderboardPeriod) => {
      setSelectedPeriod(period);
      onPeriodChange?.(period);
    },
    [onPeriodChange],
  );

  const renderLeaderboardRow = useCallback(
    ({ item }: { item: LeaderboardRowEntry }) => (
      <LeaderboardRow entry={item} />
    ),
    [],
  );

  const leaderboardKeyExtractor = useCallback(
    (item: LeaderboardRowEntry) => String(item.rank),
    [],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }, style]}>
      {/* Title */}
      <Text variant="title1" style={styles.title}>
        Leaderboards
      </Text>

      {/* Category pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pillRow}
        style={styles.pillScroll}
      >
        {CATEGORIES.map((cat) => {
          const active = cat.value === selectedCategory;
          return (
            <Pressable
              key={cat.value}
              onPress={() => handleCategoryPress(cat.value)}
              style={[styles.pill, active && styles.pillActive]}
              accessibilityLabel={`Filter by ${cat.label}`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={active ? styles.pillTextActive : styles.pillText}
              >
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Period toggle */}
      <View style={styles.periodRow}>
        {PERIODS.map((p) => {
          const active = p.value === selectedPeriod;
          return (
            <Pressable
              key={p.value}
              onPress={() => handlePeriodPress(p.value)}
              style={[styles.periodPill, active && styles.periodPillActive]}
              accessibilityLabel={`Show ${p.label} leaderboard`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={active ? styles.pillTextActive : styles.pillText}
              >
                {p.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Your rank card */}
      {currentUserEntry && (
        <GlassCard style={styles.yourRankCard}>
          <Text variant="caption1" style={styles.yourRankLabel}>
            Your Rank
          </Text>
          <View style={styles.yourRankRow}>
            <Text variant="title2" style={styles.yourRankValue}>
              #{currentUserEntry.rank}
            </Text>
            <Text variant="headline" style={styles.yourScoreValue}>
              {currentUserEntry.score.toLocaleString()}
            </Text>
          </View>
        </GlassCard>
      )}

      {/* Leaderboard list */}
      <View style={styles.list}>
        <FlashList
          data={entries}
          renderItem={renderLeaderboardRow}
          keyExtractor={leaderboardKeyExtractor}

          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: insets.bottom + theme.spacing.p6 }} />}
        />
      </View>
    </View>
  );
}

LeaderboardScreenLayoutComponent.displayName = 'LeaderboardScreenLayout';

export const LeaderboardScreenLayout = memo(LeaderboardScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  title: {
    color: theme.colors.label,
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p4,
    paddingBottom: theme.spacing.p2,
  },
  pillScroll: {
    flexGrow: 0,
    marginBottom: theme.spacing.p3,
  },
  pillRow: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p2,
    flexDirection: 'row',
  },
  pill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillActive: {
    backgroundColor: theme.colors.accent,
  },
  pillText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  pillTextActive: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  periodRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p4,
    marginBottom: theme.spacing.p3,
  },
  periodPill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  periodPillActive: {
    backgroundColor: theme.colors.accent,
  },
  yourRankCard: {
    marginHorizontal: theme.spacing.p4,
    marginBottom: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  yourRankLabel: {
    color: theme.colors.secondaryLabel,
  },
  yourRankRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  yourRankValue: {
    color: theme.colors.accent,
    ...theme.typography.title2,
    fontFamily: theme.fontFamily.mono,
  },
  yourScoreValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  list: {
    flex: 1,
    paddingHorizontal: theme.spacing.p4,
  },
  listContent: {
    gap: theme.spacing.p1,
  },
}));
