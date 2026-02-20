// src/components/layouts/CompetitionsListLayout.tsx
// Tier 2 Layout — Full competitions browse screen with tab filtering

import React, { memo, useCallback, useMemo, useState } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import {
  CompetitionCard,
  type CompetitionData,
} from '../composites/CompetitionCard';

// ── Types ───────────────────────────────────────────────────────────────────

export type CompetitionTab = 'active' | 'upcoming' | 'leagues';

export interface CompetitionsListLayoutProps {
  competitions: CompetitionData[];
  onCompetitionPress?: (id: string) => void;
  onJoin?: (id: string) => void;
  onCreateLeague?: () => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Constants ───────────────────────────────────────────────────────────────

const TAB_OPTIONS: { key: CompetitionTab; label: string }[] = [
  { key: 'active', label: 'Active' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'leagues', label: 'My Leagues' },
];

// ── Component ───────────────────────────────────────────────────────────────

function CompetitionsListLayoutComponent({
  competitions,
  onCompetitionPress,
  onJoin,
  onCreateLeague,
  onBack,
  style,
}: CompetitionsListLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState<CompetitionTab>('active');

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleTabPress = useCallback((tab: CompetitionTab) => {
    setSelectedTab(tab);
  }, []);

  const handleCompetitionPress = useCallback(
    (id: string) => {
      onCompetitionPress?.(id);
    },
    [onCompetitionPress],
  );

  const handleJoin = useCallback(
    (id: string) => {
      onJoin?.(id);
    },
    [onJoin],
  );

  const handleCreateLeague = useCallback(() => {
    onCreateLeague?.();
  }, [onCreateLeague]);

  const filteredCompetitions = useMemo(() => {
    switch (selectedTab) {
      case 'active':
        return competitions.filter((c) => c.status === 'active');
      case 'upcoming':
        return competitions.filter((c) => c.status === 'upcoming');
      case 'leagues':
        return competitions.filter((c) => c.isLeague || c.isJoined);
      default:
        return competitions;
    }
  }, [competitions, selectedTab]);

  const renderCompetitionItem = useCallback(
    ({ item }: { item: CompetitionData }) => (
      <CompetitionCard
        competition={item}
        onPress={handleCompetitionPress}
        onJoin={handleJoin}
      />
    ),
    [handleCompetitionPress, handleJoin],
  );

  const competitionKeyExtractor = useCallback(
    (item: CompetitionData) => item.id,
    [],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }, style]}>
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
          <Ionicons
            name="trophy-outline"
            size={24}
            color={theme.colors.accent}
          />
          <Text variant="title1" style={styles.headerTitle}>
            Competitions
          </Text>
        </View>
      </View>

      {/* Tab pills */}
      <View style={styles.tabRow}>
        {TAB_OPTIONS.map((tab) => {
          const isSelected = selectedTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => handleTabPress(tab.key)}
              style={[styles.tabPill, isSelected && styles.tabPillSelected]}
              accessibilityLabel={`Filter: ${tab.label}`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={isSelected ? styles.tabTextSelected : styles.tabText}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Competition cards list */}
      <View style={styles.list}>
        <FlashList
          data={filteredCompetitions}
          renderItem={renderCompetitionItem}
          keyExtractor={competitionKeyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons
                name="trophy-outline"
                size={48}
                color={theme.colors.tertiaryLabel}
              />
              <Text variant="headline" style={styles.emptyTitle}>
                No competitions found
              </Text>
              <Text variant="caption1" style={styles.emptySubtext}>
                {selectedTab === 'leagues'
                  ? 'Join a league or create your own'
                  : 'Check back later for new competitions'}
              </Text>
            </View>
          }
          ListFooterComponent={<View style={{ height: theme.spacing.p16 }} />}
        />
      </View>

      {/* Floating Create League button */}
      <Pressable
        onPress={handleCreateLeague}
        style={[styles.fab, { bottom: insets.bottom + theme.spacing.p4 }]}
        accessibilityLabel="Create a friends league"
        accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color={theme.colors.accentButtonText} />
      </Pressable>
    </View>
  );
}

CompetitionsListLayoutComponent.displayName = 'CompetitionsListLayout';

export const CompetitionsListLayout = memo(CompetitionsListLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  headerTitle: {
    color: theme.colors.headingPrimary,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p2,
    marginBottom: theme.spacing.p3,
  },
  tabPill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
  },
  tabPillSelected: {
    backgroundColor: theme.colors.accent,
  },
  tabText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  tabTextSelected: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: theme.spacing.p4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: theme.spacing.p16,
    gap: theme.spacing.p3,
  },
  emptyTitle: {
    color: theme.colors.label,
  },
  emptySubtext: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: theme.spacing.p4,
    width: theme.sizes.avatarLg,
    height: theme.sizes.avatarLg,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
