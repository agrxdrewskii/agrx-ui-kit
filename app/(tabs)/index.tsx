// app/(tabs)/index.tsx
// Home tab — thin route delegating to HomeScreenLayout

import React, { useCallback } from 'react';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary';
import Animated, { FadeIn, Easing } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { useModeStore } from '@/stores/useModeStore';
import { HomeScreenLayout } from '@/components/layouts/HomeScreenLayout';
import type { WatchlistItem, QuickAction, IndexData } from '@/components/layouts/HomeScreenLayout';
import type { TimeSeriesPoint } from '@/components/charts/core/chartTypes';

// ── Mock sparkline generator ─────────────────────────────────────────────────

const now = Date.now();
function mockSparkline(base: number, volatility: number): TimeSeriesPoint[] {
  const points: TimeSeriesPoint[] = [];
  let value = base;
  for (let i = 0; i < 20; i++) {
    value += (Math.random() - 0.48) * volatility;
    points.push({ timestamp: now - (20 - i) * 3600000, value });
  }
  return points;
}

// ── Mock Data ────────────────────────────────────────────────────────────────

const WATCHLIST: WatchlistItem[] = [
  { symbol: 'OPAP', name: 'OPAP S.A.', price: '€16.62', change: '+1.47%', gain: true, sparkline: mockSparkline(16, 0.15) },
  { symbol: 'ALPHA', name: 'Alpha Bank', price: '€1.92', change: '+0.84%', gain: true, sparkline: mockSparkline(1.85, 0.04) },
  { symbol: 'EUROB', name: 'Eurobank', price: '€2.34', change: '−0.42%', gain: false, sparkline: mockSparkline(2.38, 0.03) },
  { symbol: 'HTO', name: 'Hellenic Telecom', price: '€14.28', change: '+2.12%', gain: true, sparkline: mockSparkline(13.8, 0.2) },
  { symbol: 'MYTIL', name: 'Mytilineos', price: '€38.50', change: '+0.78%', gain: true, sparkline: mockSparkline(37.9, 0.4) },
];

const FTSE25_INDEX: IndexData = {
  value: '1,428.50',
  change: '+0.85%',
  gain: true,
  sparkline: mockSparkline(1420, 5),
};

const QUICK_ACTIONS: QuickAction[] = [
  { icon: 'swap-horizontal-outline', label: 'Trade', route: '/(tabs)/trade' },
  { icon: 'options-outline', label: 'Options', route: '/options' },
  { icon: 'bar-chart-outline', label: 'Futures', route: '/futures' },
  { icon: 'play-outline', label: 'Demo', route: '/demo' },
];

const EXPLORE_ITEMS: QuickAction[] = [
  { icon: 'swap-horizontal-outline', label: 'Trade Now', route: '/(tabs)/trade' },
  { icon: 'people-outline', label: 'Copy Leaders', route: '/copy-trading' },
  { icon: 'school-outline', label: 'Learn & Earn', route: '/learn' },
  { icon: 'trophy-outline', label: 'Compete', route: '/competitions' },
];

// ── Screen ───────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const router = useRouter();
  const mode = useModeStore((s) => s.mode);

  const handleQuickAction = useCallback(
    (route: string) => router.push(route),
    [router],
  );

  const handleWatchlistPress = useCallback(
    (symbol: string) =>
      router.push({ pathname: '/market-data', params: { symbol } }),
    [router],
  );

  return (
    <TabErrorBoundary tabName="Home">
      <Animated.View
        entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
        style={styles.root}
        accessibilityLabel="Home screen"
        accessibilityRole="none"
      >
        <HomeScreenLayout
          userName="Andreas"
          mode={mode}
          portfolioValue="€48,352.80"
          dailyPnl="+€342.15"
          dailyPnlPercent="+0.71%"
          isGain
          indexData={FTSE25_INDEX}
          isMarketOpen
          quickActions={QUICK_ACTIONS}
          watchlist={WATCHLIST}
          exploreItems={EXPLORE_ITEMS}
          onWatchlistPress={handleWatchlistPress}
          onQuickAction={handleQuickAction}
          onExploreAction={handleQuickAction}
          onNotifications={() => router.push('/notifications')}
          onSettings={() => router.push('/settings')}
        />
      </Animated.View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
})) ; 
