// app/curated-portfolios.tsx
// Browse screen for curated Greek/ATHEX portfolios

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { CuratedPortfoliosScreenLayout } from '@/components/layouts/CuratedPortfoliosScreenLayout';
import type { CuratedPortfolioData } from '@/components/composites/PortfolioCard';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock data ────────────────────────────────────────────────────────

const MOCK_PORTFOLIOS: CuratedPortfolioData[] = [
  {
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
      { symbol: 'MYTIL', name: 'Mytilineos Holdings', weight: 13, currentPrice: 36.70 },
      { symbol: 'MOH', name: 'Motor Oil Hellas', weight: 12, currentPrice: 22.94 },
    ],
  },
  {
    id: 'dividend-stars',
    name: 'Dividend Stars',
    theme: 'dividend',
    description: 'Greek stocks with the highest and most consistent dividend yields for passive income.',
    icon: 'cash',
    returnYTD: 8.7,
    riskLevel: 'low',
    minInvestment: 25,
    totalInvestors: 892,
    assets: [
      { symbol: 'OPAP', name: 'OPAP SA', weight: 25, currentPrice: 15.86 },
      { symbol: 'MOH', name: 'Motor Oil Hellas', weight: 20, currentPrice: 22.94 },
      { symbol: 'HTO', name: 'Hellenic Telecom', weight: 18, currentPrice: 14.38 },
      { symbol: 'MYTIL', name: 'Mytilineos Holdings', weight: 15, currentPrice: 36.70 },
      { symbol: 'CENER', name: 'Cenergy Holdings', weight: 12, currentPrice: 9.44 },
      { symbol: 'ALPHA', name: 'Alpha Services', weight: 10, currentPrice: 1.52 },
    ],
  },
  {
    id: 'growth-picks',
    name: 'Growth Picks',
    theme: 'growth',
    description: 'High-growth Greek stocks with strong momentum — higher risk, higher reward potential.',
    icon: 'trending-up',
    returnYTD: 22.5,
    riskLevel: 'high',
    minInvestment: 50,
    totalInvestors: 567,
    assets: [
      { symbol: 'MYTIL', name: 'Mytilineos Holdings', weight: 22, currentPrice: 36.70 },
      { symbol: 'CENER', name: 'Cenergy Holdings', weight: 20, currentPrice: 9.44 },
      { symbol: 'EUROB', name: 'Eurobank Ergasias', weight: 18, currentPrice: 2.04 },
      { symbol: 'ALPHA', name: 'Alpha Services', weight: 16, currentPrice: 1.52 },
      { symbol: 'ADMIE', name: 'ADMIE Holdings', weight: 14, currentPrice: 2.78 },
      { symbol: 'TENERGY', name: 'Terna Energy', weight: 10, currentPrice: 18.20 },
    ],
  },
  {
    id: 'top-performers',
    name: 'Top ATHEX Performers',
    theme: 'top_performers',
    description: 'The best performing ATHEX stocks over the past 12 months based on total return.',
    icon: 'trophy',
    returnYTD: 18.9,
    riskLevel: 'medium',
    minInvestment: 10,
    totalInvestors: 2034,
    assets: [
      { symbol: 'MYTIL', name: 'Mytilineos Holdings', weight: 20, currentPrice: 36.70 },
      { symbol: 'CENER', name: 'Cenergy Holdings', weight: 18, currentPrice: 9.44 },
      { symbol: 'OPAP', name: 'OPAP SA', weight: 16, currentPrice: 15.86 },
      { symbol: 'EUROB', name: 'Eurobank Ergasias', weight: 15, currentPrice: 2.04 },
      { symbol: 'MOH', name: 'Motor Oil Hellas', weight: 12, currentPrice: 22.94 },
      { symbol: 'ALPHA', name: 'Alpha Services', weight: 10, currentPrice: 1.52 },
      { symbol: 'HTO', name: 'Hellenic Telecom', weight: 9, currentPrice: 14.38 },
    ],
  },
];

// ── Screen ───────────────────────────────────────────────────────────

export default function CuratedPortfoliosScreen() {
  const router = useRouter();

  const handlePortfolioPress = useCallback(
    (id: string) => {
      router.push({ pathname: '/portfolio-detail', params: { id } });
    },
    [router],
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Curated Portfolios">
      <View style={styles.root} accessibilityLabel="Curated Portfolios screen" accessibilityRole="none">
        <CuratedPortfoliosScreenLayout
          portfolios={MOCK_PORTFOLIOS}
          onPortfolioPress={handlePortfolioPress}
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
