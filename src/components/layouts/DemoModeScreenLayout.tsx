// src/components/layouts/DemoModeScreenLayout.tsx
// Tier 2 Layout — Demo mode main screen layout

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { DemoBanner } from '../composites/DemoBanner';
import { DemoPortfolioHeader } from '../composites/DemoPortfolioHeader';
import { PerformanceChart } from '../composites/PerformanceChart';
import { DemoCompetitionCard, type DemoCompetition } from '../composites/DemoCompetitionCard';
import { CompetitionLeaderboard, type LeaderboardEntry } from '../composites/CompetitionLeaderboard';
import { GoLiveCTA } from '../composites/GoLiveCTA';

export interface DemoModeScreenLayoutProps {
  balance: number;
  dailyPnl: number;
  totalPnl: number;
  chartData: Array<{ timestamp: number; value: number }>;
  competition: DemoCompetition;
  leaderboardEntries: LeaderboardEntry[];
  onReset?: () => void;
  onJoinCompetition?: () => void;
  onGoLive?: () => void;
  onBack?: () => void;
}

function DemoModeScreenLayoutComponent({
  balance,
  dailyPnl,
  totalPnl,
  chartData,
  competition,
  leaderboardEntries,
  onReset,
  onJoinCompetition,
  onGoLive,
  onBack,
}: DemoModeScreenLayoutProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleReset = useCallback(() => {
    onReset?.();
  }, [onReset]);

  const handleJoinCompetition = useCallback(() => {
    onJoinCompetition?.();
  }, [onJoinCompetition]);

  const handleGoLive = useCallback(() => {
    onGoLive?.();
  }, [onGoLive]);

  return (
    <View style={styles.root(insets.top)}>
      {onBack && (
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
          </Pressable>
          <Text variant="headline" style={styles.headerTitle}>Demo Mode</Text>
          <View style={styles.backPlaceholder} />
        </View>
      )}
      <DemoBanner onGoLive={onGoLive != null ? handleGoLive : undefined} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content(insets.bottom)}
        showsVerticalScrollIndicator={false}
      >
        <DemoPortfolioHeader
          balance={balance}
          dailyPnl={dailyPnl}
          totalPnl={totalPnl}
          onReset={handleReset}
        />

        <PerformanceChart data={chartData} />

        <DemoCompetitionCard
          competition={competition}
          onJoin={handleJoinCompetition}
        />

        <CompetitionLeaderboard
          entries={leaderboardEntries}
          title="Weekly Ranking"
        />

        {onGoLive != null && <GoLiveCTA onGoLive={handleGoLive} />}
      </ScrollView>
    </View>
  );
}

DemoModeScreenLayoutComponent.displayName = 'DemoModeScreenLayout';
export const DemoModeScreenLayout = memo(DemoModeScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  root: (topInset: number) => ({
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: topInset,
  }),
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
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
    color: theme.colors.headingPrimary,
  },
  backPlaceholder: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
  },
  scroll: {
    flex: 1,
  },
  content: (bottomInset: number) => ({
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p4,
    paddingBottom: bottomInset + theme.spacing.p6,
  }),
}));
