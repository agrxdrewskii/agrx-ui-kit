// src/components/layouts/CopyTradingLeaderboardLayout.tsx
// Tier 2 Layout - Full copy trading leaderboard screen

import React, { memo, useCallback, useMemo, useState } from 'react';
import { View, ScrollView, TextInput, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TAB_BAR_TOTAL_HEIGHT } from '../navigation/FloatingTabBar';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import { LeaderboardItem } from '../composites/LeaderboardItem';
import type { LeaderData } from '../composites/LeaderboardItem';

export type SortBy = 'performance' | 'followers' | 'risk';

export interface CopyTradingLeaderboardLayoutProps {
  leaders: LeaderData[];
  onLeaderPress?: (id: string) => void;
  onSearch?: (query: string) => void;
  onBack?: () => void;
}

const SORT_OPTIONS: Array<{ key: SortBy; label: string }> = [
  { key: 'performance', label: 'Performance' },
  { key: 'followers', label: 'Followers' },
  { key: 'risk', label: 'Risk' },
];

function CopyTradingLeaderboardLayoutComponent({
  leaders,
  onLeaderPress,
  onSearch,
  onBack,
}: CopyTradingLeaderboardLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('performance');

  const handleSearchChange = useCallback((text: string) => {
    setSearchQuery(text);
    onSearch?.(text);
  }, [onSearch]);

  const handleSortChange = useCallback((sort: SortBy) => {
    setSortBy(sort);
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = [...leaders];

    // Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((l) => l.username.toLowerCase().includes(query));
    }

    // Sort
    switch (sortBy) {
      case 'performance':
        result.sort((a, b) => b.return30d - a.return30d);
        break;
      case 'followers':
        result.sort((a, b) => b.followers - a.followers);
        break;
      case 'risk':
        result.sort((a, b) => a.riskScore - b.riskScore);
        break;
    }

    return result;
  }, [leaders, searchQuery, sortBy]);

  const renderLeaderItem = useCallback(
    ({ item }: { item: LeaderData }) => (
      <LeaderboardItem leader={item} onPress={onLeaderPress} />
    ),
    [onLeaderPress],
  );

  const leaderKeyExtractor = useCallback((item: LeaderData) => item.id, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          {onBack && (
            <Pressable
              onPress={handleBack}
              style={styles.backButton}
              accessibilityLabel="Go back"
              accessibilityRole="button"
            >
              <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
            </Pressable>
          )}
          <Text variant="title1" style={styles.title}>
            AGRX Leaders
          </Text>
        </View>
        <Text variant="caption1" style={styles.subtitle}>
          Follow top Greek traders
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={theme.colors.tertiaryLabel} />
        <TextInput
          value={searchQuery}
          onChangeText={handleSearchChange}
          placeholder="Search traders..."
          placeholderTextColor={theme.colors.tertiaryLabel}
          style={[styles.searchInput, { color: theme.colors.label }]}
          accessibilityLabel="Search traders"
        />
      </View>

      {/* Sort Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sortRow}
      >
        {SORT_OPTIONS.map((opt) => (
          <Pressable
            key={opt.key}
            onPress={() => handleSortChange(opt.key)}
            accessibilityLabel={`Sort by ${opt.label}`}
            accessibilityRole="button"
            style={[
              styles.sortPill,
              sortBy === opt.key && { backgroundColor: theme.colors.accentTintStrong },
            ]}
          >
            <Text
              variant="caption1"
              style={sortBy === opt.key
                ? { color: theme.colors.accent, ...theme.typography.caption1SemiBold }
                : styles.sortPillText}
            >
              {opt.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Leaders List */}
      <View style={styles.list}>
        <FlashList
          data={filteredAndSorted}
          renderItem={renderLeaderItem}
          keyExtractor={leaderKeyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
          <GlassCard style={styles.emptyCard}>
            <Ionicons name="people-outline" size={40} color={theme.colors.tertiaryLabel} />
            <Text variant="headline" style={styles.emptyTitle}>
              No leaders found
            </Text>
            <Text variant="caption1" style={styles.emptySubtitle}>
              {searchQuery ? 'Try a different search' : 'Check back later'}
            </Text>
          </GlassCard>
        }
        ListFooterComponent={<View style={{ height: TAB_BAR_TOTAL_HEIGHT + insets.bottom + theme.spacing.p4 }} />}
        />
      </View>
    </View>
  );
}

CopyTradingLeaderboardLayoutComponent.displayName = 'CopyTradingLeaderboardLayout';

export default memo(CopyTradingLeaderboardLayoutComponent);
export { CopyTradingLeaderboardLayoutComponent as CopyTradingLeaderboardLayout };

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    gap: theme.spacing.p1,
  },
  title: {
    color: theme.colors.label,
  },
  subtitle: {
    color: theme.colors.secondaryLabel,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    marginHorizontal: theme.spacing.p4,
    marginBottom: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
  },
  searchInput: {
    flex: 1,
    ...theme.typography.callout,
    paddingVertical: theme.spacing.p1,
  },
  sortRow: {
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  sortPill: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  sortPillText: {
    color: theme.colors.secondaryLabel,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: theme.spacing.p4,
  },
  emptyCard: {
    alignItems: 'center',
    gap: theme.spacing.p3,
    padding: theme.spacing.p6,
  },
  emptyTitle: {
    color: theme.colors.label,
  },
  emptySubtitle: {
    color: theme.colors.tertiaryLabel,
  },
}));
