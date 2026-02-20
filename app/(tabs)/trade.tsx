// app/(tabs)/trade.tsx
// Trade tab — thin route delegating to TradeScreenLayout

import React, { useCallback } from 'react';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary';
import Animated, { FadeIn, Easing } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { useModeStore } from '@/stores/useModeStore';
import { TradeScreenLayout } from '@/components/layouts/TradeScreenLayout';
import type { MarketItem, Sector } from '@/components/layouts/TradeScreenLayout';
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

const SECTORS: Sector[] = ['All', 'Banking', 'Energy', 'Telecom', 'Gaming', 'Industrial'];

const MARKETS: MarketItem[] = [
  { symbol: 'OPAP', name: 'OPAP S.A.', price: '€16.62', change: '+1.47%', gain: true, sector: 'Gaming', vol: '342K', sparkline: mockSparkline(16, 0.15) },
  { symbol: 'ALPHA', name: 'Alpha Bank', price: '€1.92', change: '+0.84%', gain: true, sector: 'Banking', vol: '1.2M', sparkline: mockSparkline(1.85, 0.04) },
  { symbol: 'EUROB', name: 'Eurobank', price: '€2.34', change: '−0.42%', gain: false, sector: 'Banking', vol: '890K', sparkline: mockSparkline(2.38, 0.03) },
  { symbol: 'HTO', name: 'Hellenic Telecom', price: '€14.28', change: '+2.12%', gain: true, sector: 'Telecom', vol: '245K', sparkline: mockSparkline(13.8, 0.2) },
  { symbol: 'MYTIL', name: 'Mytilineos', price: '€38.50', change: '+0.78%', gain: true, sector: 'Industrial', vol: '180K', sparkline: mockSparkline(37.9, 0.4) },
  { symbol: 'CENER', name: 'Cenergy Holdings', price: '€9.84', change: '+3.25%', gain: true, sector: 'Energy', vol: '156K', sparkline: mockSparkline(9.5, 0.12) },
  { symbol: 'MOH', name: 'Motor Oil', price: '€22.10', change: '−1.15%', gain: false, sector: 'Energy', vol: '210K', sparkline: mockSparkline(22.5, 0.25) },
  { symbol: 'PPC', name: 'Public Power Corp', price: '€11.56', change: '+0.52%', gain: true, sector: 'Energy', vol: '320K', sparkline: mockSparkline(11.3, 0.15) },
  { symbol: 'TPEIR', name: 'Piraeus Bank', price: '€4.12', change: '+1.98%', gain: true, sector: 'Banking', vol: '2.1M', sparkline: mockSparkline(4.0, 0.08) },
  { symbol: 'DIMAND', name: 'Dimand S.A.', price: '€8.72', change: '−0.23%', gain: false, sector: 'Industrial', vol: '45K', sparkline: mockSparkline(8.8, 0.08) },
];

// ── Screen ───────────────────────────────────────────────────────────────────

export default function TradeScreen() {
  const router = useRouter();
  const mode = useModeStore((s) => s.mode);

  const handleMarketPress = useCallback(
    (symbol: string) =>
      router.push({ pathname: '/market-data', params: { symbol } }),
    [router],
  );

  const handleOptionsPress = useCallback(
    () => router.push('/options'),
    [router],
  );

  const handleFuturesPress = useCallback(
    () => router.push('/futures'),
    [router],
  );

  return (
    <TabErrorBoundary tabName="Trade">
      <Animated.View
        entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
        style={styles.root}
        accessibilityLabel="Trade screen"
        accessibilityRole="none"
      >
        <TradeScreenLayout
          mode={mode}
          sectors={SECTORS}
          markets={MARKETS}
          onMarketPress={handleMarketPress}
          onOptionsPress={handleOptionsPress}
          onFuturesPress={handleFuturesPress}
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
