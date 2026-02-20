// app/gamification.tsx
// Feature 10 — Gamification screen with mock data

import React, { useCallback } from 'react';
import { ScrollView, View, Alert, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/primitives';
import {
  ProfileGamificationSection,
} from '@/components/layouts/ProfileGamificationSection';
import {
  LeaderboardScreenLayout,
} from '@/components/layouts/LeaderboardScreenLayout';
import type { Achievement } from '@/components/composites/AchievementBadge';
import type { Challenge } from '@/components/composites/ChallengeCard';
import type { LeaderboardRowEntry } from '@/components/composites/LeaderboardRow';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ;

// ── Mock Data ───────────────────────────────────────────────────────────────

const ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', name: 'First Trade', description: 'Execute your first trade', icon: 'trophy', unlocked: true, unlockedAt: '2025-09-14T10:00:00Z' },
  { id: 'a2', name: '10-Day Streak', description: 'Log in 10 days in a row', icon: 'flame', unlocked: true, unlockedAt: '2025-10-02T08:30:00Z' },
  { id: 'a3', name: 'Options Pro', description: 'Complete 50 options trades', icon: 'ribbon', unlocked: true, unlockedAt: '2025-11-18T14:15:00Z' },
  { id: 'a4', name: '100 Trades', description: 'Execute 100 trades', icon: 'bar-chart', unlocked: false },
  { id: 'a5', name: 'Portfolio Master', description: 'Reach €100k portfolio value', icon: 'star', unlocked: false },
];

const DAILY_CHALLENGE: Challenge = {
  id: 'dc-1',
  title: 'Execute 3 trades today',
  description: 'Place and fill at least 3 trades before market close.',
  reward: 3,
  progress: 1,
  target: 3,
  isCompleted: false,
  expiresAt: new Date(new Date().setHours(23, 59, 59, 999)).toISOString(),
};

const LEADERBOARD_ENTRIES: LeaderboardRowEntry[] = [
  { rank: 1, username: 'TradeMaster_GR', score: 48.2 },
  { rank: 2, username: 'AlphaCapital', score: 37.6 },
  { rank: 3, username: 'NikosTrader', score: 31.9 },
  { rank: 4, username: 'DrewskiiAGRX', score: 28.4, isCurrentUser: true },
  { rank: 5, username: 'MariaEU_Opts', score: 24.1 },
  { rank: 6, username: 'DeltaHunter', score: 19.7 },
  { rank: 7, username: 'PiRho_Capital', score: 16.3 },
  { rank: 8, username: 'SteliosInvest', score: 12.8 },
  { rank: 9, username: 'CryptoElena', score: 9.5 },
  { rank: 10, username: 'AthensBull', score: 7.1 },
];

// ── Screen ──────────────────────────────────────────────────────────────────

export default function GamificationScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();
  const router = useRouter();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleClaimChallenge = useCallback(() => {
    Alert.alert('Reward Claimed!', 'You earned €3 trading credit');
  }, []);

  return (
    <TabErrorBoundary tabName="Gamification">
      <ScrollView
        style={styles.root}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + theme.spacing.p4, paddingBottom: insets.bottom + theme.spacing.p6 },
        ]}
        showsVerticalScrollIndicator={false}
        accessibilityLabel="Gamification screen"
        accessibilityRole="none"
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
          </Pressable>
          <Text variant="headline" style={styles.headerTitle}>Gamification</Text>
          <View style={styles.backPlaceholder} />
        </View>

        {/* Gamification stats */}
        <ProfileGamificationSection
          level={12}
          currentXP={4250}
          nextLevelXP={5000}
          totalXP={52250}
          streak={14}
          bestStreak={21}
          achievements={ACHIEVEMENTS}
          dailyChallenge={DAILY_CHALLENGE}
          onClaimChallenge={handleClaimChallenge}
        />

        {/* Leaderboard */}
        <View style={styles.leaderboardWrapper}>
          <LeaderboardScreenLayout
            entries={LEADERBOARD_ENTRIES}
            currentUserEntry={{ rank: 4, score: 28.4 }}
          />
        </View>
      </ScrollView>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    marginHorizontal: -theme.spacing.p4,
  },
  backButton: {
      width: theme.sizes.avatarMd,
      height: theme.sizes.avatarMd,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.radii.full,
    },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: theme.colors.label,
  },
  backPlaceholder: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
  },
  leaderboardWrapper: {
    marginHorizontal: -theme.spacing.p4,
    minHeight: 600,
  },
}));
