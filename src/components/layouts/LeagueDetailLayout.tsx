// src/components/layouts/LeagueDetailLayout.tsx
// Tier 2 Layout — Friends league detail with leaderboard and invite

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';
import {
  LeaderboardRow,
  type LeaderboardRowEntry,
} from '../composites/LeaderboardRow';
import { InviteFriendButton } from '../composites/InviteFriendButton';
import type { CompetitionData } from '../composites/CompetitionCard';

// ── Types ───────────────────────────────────────────────────────────────────

export interface LeagueMember {
  rank: number;
  username: string;
  avatarUrl?: string;
  pnlPercent: number;
  isCurrentUser?: boolean;
}

export interface LeagueDetailLayoutProps {
  league: CompetitionData;
  members: LeagueMember[];
  inviteCode: string;
  onInvite?: () => void;
  onLeave?: () => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatDateRange(start: string, end: string): string {
  const fmt = (d: string) => {
    const date = new Date(d);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  return `${fmt(start)} – ${fmt(end)}`;
}

function memberToLeaderboardEntry(member: LeagueMember): LeaderboardRowEntry {
  return {
    rank: member.rank,
    username: member.username,
    avatarUrl: member.avatarUrl,
    score: member.pnlPercent,
    isCurrentUser: member.isCurrentUser,
  };
}

// ── Component ───────────────────────────────────────────────────────────────

function LeagueDetailLayoutComponent({
  league,
  members,
  inviteCode,
  onInvite,
  onLeave,
  onBack,
  style,
}: LeagueDetailLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleInvite = useCallback(() => {
    onInvite?.();
  }, [onInvite]);

  const handleLeave = useCallback(() => {
    onLeave?.();
  }, [onLeave]);

  const renderMemberItem = useCallback(
    ({ item: member }: { item: LeagueMember }) => (
      <LeaderboardRow
        entry={memberToLeaderboardEntry(member)}
        scoreLabel="Return"
      />
    ),
    [],
  );

  const keyExtractorMember = useCallback(
    (item: LeagueMember) => String(item.rank),
    [],
  );

  const ListHeader = useCallback(
    () => (
      <>
        {/* Info card */}
        <GlassCard style={styles.infoCard}>
          <View style={styles.infoBadges}>
            <Badge variant={league.mode === 'live' ? 'accent' : 'warn'}>
              {league.mode === 'live' ? 'Live' : 'Demo'}
            </Badge>
            {league.isLeague && <Badge variant="neutral">League</Badge>}
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={theme.colors.secondaryLabel}
            />
            <Text variant="caption1" style={styles.infoText}>
              {formatDateRange(league.startDate, league.endDate)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="trophy-outline"
              size={14}
              color={theme.colors.warn}
            />
            <Text variant="caption1" style={styles.infoTextBold}>
              {league.prize}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="people-outline"
              size={14}
              color={theme.colors.secondaryLabel}
            />
            <Text variant="caption1" style={styles.infoText}>
              {league.participants} participants
            </Text>
          </View>

          {league.creatorUsername && (
            <View style={styles.infoRow}>
              <Ionicons
                name="person-outline"
                size={14}
                color={theme.colors.secondaryLabel}
              />
              <Text variant="caption1" style={styles.infoText}>
                Created by {league.creatorUsername}
              </Text>
            </View>
          )}
        </GlassCard>

        {/* Leaderboard section */}
        <Text variant="headline" style={styles.sectionTitle}>
          Leaderboard
        </Text>
      </>
    ),
    [league, theme.colors.secondaryLabel, theme.colors.warn],
  );

  const ListEmpty = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="people-outline"
          size={40}
          color={theme.colors.tertiaryLabel}
        />
        <Text variant="caption1" style={styles.emptyText}>
          No members yet
        </Text>
      </View>
    ),
    [theme.colors.tertiaryLabel],
  );

  const ListFooter = useCallback(
    () => (
      <>
        {/* Bottom section: Invite + Leave */}
        <View style={styles.bottomSection}>
          <InviteFriendButton
            referralCode={inviteCode}
            onPress={handleInvite}
          />

          <Pressable
            onPress={handleLeave}
            style={styles.leaveButton}
            accessibilityLabel="Leave this league"
            accessibilityRole="button"
          >
            <Ionicons
              name="exit-outline"
              size={18}
              color={theme.colors.loss}
            />
            <Text variant="caption1" style={styles.leaveText}>
              Leave League
            </Text>
          </Pressable>
        </View>

        {/* Bottom spacer */}
        <View style={{ height: insets.bottom + theme.spacing.p6 }} />
      </>
    ),
    [inviteCode, handleInvite, handleLeave, theme.colors.loss, insets.bottom, theme.spacing.p6],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }, style]}>
      {/* Header: back + title */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          style={styles.backButton}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color={theme.colors.label}
          />
        </Pressable>
        <Text variant="title2" style={styles.headerTitle} numberOfLines={1}>
          {league.title}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.scrollView}>
        <FlashList
          data={members}
          renderItem={renderMemberItem}
          keyExtractor={keyExtractorMember}

          ListHeaderComponent={ListHeader}
          ListEmptyComponent={ListEmpty}
          ListFooterComponent={ListFooter}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

LeagueDetailLayoutComponent.displayName = 'LeagueDetailLayout';

export const LeagueDetailLayout = memo(LeagueDetailLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p3,
    paddingBottom: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  backButton: {
    padding: theme.spacing.p1,
  },
  headerTitle: {
    flex: 1,
    color: theme.colors.headingPrimary,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 32,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
  },
  infoCard: {
    gap: theme.spacing.p3,
    marginBottom: theme.spacing.p5,
  },
  infoBadges: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  infoText: {
    color: theme.colors.secondaryLabel,
  },
  infoTextBold: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.label,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
    marginBottom: theme.spacing.p3,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.p8,
    gap: theme.spacing.p2,
  },
  emptyText: {
    color: theme.colors.tertiaryLabel,
  },
  bottomSection: {
    marginTop: theme.spacing.p6,
    gap: theme.spacing.p3,
  },
  leaveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.loss,
  },
  leaveText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.loss,
  },
}));
