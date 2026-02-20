// app/copy-trading.tsx
// AGRX Copy Trading Leaderboard screen

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { CopyTradingLeaderboardLayout } from '@/components/layouts/CopyTradingLeaderboardLayout';
import type { LeaderData } from '@/components/composites/LeaderboardItem';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

const MOCK_LEADERS: LeaderData[] = [
  {
    id: '1',
    username: 'nikos_alpha',
    riskScore: 3,
    return30d: 32.5,
    followers: 1250,
    copiers: 342,
    totalTrades: 1245,
  },
  {
    id: '2',
    username: 'maria_trades',
    riskScore: 5,
    return30d: 18.7,
    followers: 890,
    copiers: 215,
    totalTrades: 890,
  },
  {
    id: '3',
    username: 'dimitris_fx',
    riskScore: 8,
    return30d: 45.2,
    followers: 2100,
    copiers: 128,
    totalTrades: 2340,
  },
  {
    id: '4',
    username: 'eleni_invest',
    riskScore: 2,
    return30d: 12.3,
    followers: 650,
    copiers: 445,
    totalTrades: 560,
  },
  {
    id: '5',
    username: 'kostas_options',
    riskScore: 7,
    return30d: 28.9,
    followers: 1500,
    copiers: 89,
    totalTrades: 1800,
  },
  {
    id: '6',
    username: 'anna_steady',
    riskScore: 1,
    return30d: 8.5,
    followers: 420,
    copiers: 567,
    totalTrades: 320,
  },
];

export default function CopyTradingScreen() {
  const router = useRouter();

  const handleLeaderPress = useCallback((id: string) => {
    router.push({ pathname: '/leader-profile', params: { id } });
  }, [router]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Copy Trading">
      <View style={styles.root} accessibilityLabel="Copy Trading screen" accessibilityRole="none">
        <CopyTradingLeaderboardLayout
          leaders={MOCK_LEADERS}
          onLeaderPress={handleLeaderPress}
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
