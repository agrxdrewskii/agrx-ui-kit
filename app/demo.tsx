// app/demo.tsx
// Demo mode screen — sandboxed trading with virtual €100K portfolio

import React, { useCallback, useMemo } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { DemoModeScreenLayout } from '@/components/layouts/DemoModeScreenLayout';
import type { LeaderboardEntry } from '@/components/composites/CompetitionLeaderboard';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock data ────────────────────────────────────────────────────────────────

const BALANCE = 101_245.80;
const DAILY_PNL = 342.15;
const TOTAL_PNL = 1_245.80;

function generateChartData(): Array<{ timestamp: number; value: number }> {
  const points: Array<{ timestamp: number; value: number }> = [];
  const now = Date.now();
  const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  let value = 100_000;

  for (let i = 0; i < 30; i++) {
    const timestamp = now - thirtyDaysMs + i * (24 * 60 * 60 * 1000);
    // Simulate gradual growth with some noise
    value += (Math.random() - 0.35) * 500;
    points.push({ timestamp, value: Math.round(value * 100) / 100 });
  }

  // Ensure last point matches current balance
  points[points.length - 1] = { timestamp: now, value: BALANCE };
  return points;
}

const COMPETITION = {
  id: 'weekly-challenge-01',
  name: 'Weekly Trading Challenge',
  endDate: '2026-02-22',
  prize: '€500 in credits',
  participants: 156,
  isJoined: false,
};

const LEADERBOARD_ENTRIES: LeaderboardEntry[] = [
  { rank: 1, username: 'AlphaTrader',   portfolioValue: 112_340, pnlPercent: 12.3,  trades: 42 },
  { rank: 2, username: 'NordicBull',     portfolioValue: 108_750, pnlPercent: 8.8,   trades: 31 },
  { rank: 3, username: 'FinnishWolf',    portfolioValue: 106_200, pnlPercent: 6.2,   trades: 27 },
  { rank: 4, username: 'BalticTrader',   portfolioValue: 103_100, pnlPercent: 3.1,   trades: 18 },
  { rank: 5, username: 'You',            portfolioValue: 101_246, pnlPercent: 1.2,   trades: 8, isCurrentUser: true },
  { rank: 6, username: 'HelsinkiHero',   portfolioValue: 99_850,  pnlPercent: -0.2,  trades: 14 },
  { rank: 7, username: 'AthensBear',     portfolioValue: 98_420,  pnlPercent: -1.6,  trades: 45 },
  { rank: 8, username: 'SpartanSeller',  portfolioValue: 97_100,  pnlPercent: -2.9,  trades: 5 },
];

// ── Screen ───────────────────────────────────────────────────────────────────

export default function DemoScreen() {
  const router = useRouter();

  const chartData = useMemo(() => generateChartData(), []);

  const handleReset = useCallback(() => {
    Alert.alert('Portfolio Reset', 'Your demo portfolio has been reset to €100,000');
  }, []);

  const handleJoinCompetition = useCallback(() => {
    Alert.alert('Joined!', 'You have joined the Weekly Trading Challenge');
  }, []);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleGoLive = useCallback(() => {
    router.push('/register-email');
  }, [router]);

  return (
    <TabErrorBoundary tabName="Demo">
      <View style={styles.root} accessibilityLabel="Demo Mode screen" accessibilityRole="none">
        <DemoModeScreenLayout
          balance={BALANCE}
          dailyPnl={DAILY_PNL}
          totalPnl={TOTAL_PNL}
          chartData={chartData}
          competition={COMPETITION}
          leaderboardEntries={LEADERBOARD_ENTRIES}
          onReset={handleReset}
          onJoinCompetition={handleJoinCompetition}
          onGoLive={handleGoLive}
          onBack={handleBack}
        />
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
})) ; 
