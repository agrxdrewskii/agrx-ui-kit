// app/portfolio-detail.tsx
// Detail screen for Greek Blue Chips curated portfolio

import React, { useState, useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter, useLocalSearchParams } from 'expo-router';
import { PortfolioDetailLayout } from '@/components/layouts/PortfolioDetailLayout';
import { InvestmentInputSheetLayout } from '@/components/composites/InvestmentInputSheetLayout';
import type { CuratedPortfolioData } from '@/components/composites/PortfolioCard';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock portfolio ───────────────────────────────────────────────────

const BLUE_CHIPS_PORTFOLIO: CuratedPortfolioData = {
  id: 'blue-chips',
  name: 'Greek Blue Chips',
  theme: 'blue_chips',
  description: 'The largest and most established companies on ATHEX — stable, liquid, and proven.',
  icon: 'briefcase',
  returnYTD: 14.2,
  riskLevel: 'low',
  minInvestment: 10,
  totalInvestors: 1245,
  assets: [
    { symbol: 'OPAP', name: 'OPAP SA', weight: 22, currentPrice: 15.86 },
    { symbol: 'ALPHA', name: 'Alpha Services', weight: 20, currentPrice: 1.52 },
    { symbol: 'EUROB', name: 'Eurobank Ergasias', weight: 18, currentPrice: 2.04 },
    { symbol: 'HTO', name: 'Hellenic Telecom', weight: 15, currentPrice: 14.38 },
    { symbol: 'MYTIL', name: 'Mytilineos Holdings', weight: 13, currentPrice: 36.7 },
    { symbol: 'MOH', name: 'Motor Oil Hellas', weight: 12, currentPrice: 22.94 },
  ],
};

// ── Mock chart: 90 days from 100 → ~114 ──────────────────────────────

function generateChartData(): Array<{ timestamp: number; value: number }> {
  const points: Array<{ timestamp: number; value: number }> = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const totalDays = 90;
  const startValue = 100;
  const endValue = 114;
  const trend = (endValue - startValue) / totalDays;

  for (let i = 0; i <= totalDays; i++) {
    const noise = (Math.random() - 0.5) * 2.5;
    const value = startValue + trend * i + noise;
    points.push({
      timestamp: now - (totalDays - i) * dayMs,
      value: Math.round(value * 100) / 100,
    });
  }
  return points;
}

// ── Screen ───────────────────────────────────────────────────────────

export default function PortfolioDetailScreen() {
  const router = useRouter();
  useLocalSearchParams<{ id?: string }>();
  const [sheetVisible, setSheetVisible] = useState(false);

  const chartData = useMemo(() => generateChartData(), []);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleInvest = useCallback(() => {
    setSheetVisible(true);
  }, []);

  const handleCloseSheet = useCallback(() => {
    setSheetVisible(false);
  }, []);

  const handleConfirmInvest = useCallback((_amount: number) => {
    setSheetVisible(false);
    // In production, dispatch investment action
  }, []);

  const handleAssetPress = useCallback(
    (symbol: string) => {
      router.push({ pathname: '/market-data', params: { symbol } });
    },
    [router],
  );

  return (
    <TabErrorBoundary tabName="Portfolio Detail">
      <View style={styles.root} accessibilityLabel="Portfolio Detail screen" accessibilityRole="none">
        <PortfolioDetailLayout
          portfolio={BLUE_CHIPS_PORTFOLIO}
          chartData={chartData}
          onInvest={handleInvest}
          onBack={handleBack}
          onAssetPress={handleAssetPress}
        />
        <InvestmentInputSheetLayout
          portfolioName={BLUE_CHIPS_PORTFOLIO.name}
          minInvestment={BLUE_CHIPS_PORTFOLIO.minInvestment}
          assets={BLUE_CHIPS_PORTFOLIO.assets}
          visible={sheetVisible}
          onClose={handleCloseSheet}
          onInvest={handleConfirmInvest}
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
