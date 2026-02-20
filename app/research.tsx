// app/research.tsx
// Research Center screen route with mock OPAP data

import React, { useState, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { ResearchCenterLayout } from '@/components/layouts';
import type { ScreenerFilter, ScreenerResult } from '@/components/composites';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ────────────────────────────────────────────────────
const MOCK_SCREENER_RESULTS: ScreenerResult[] = [
  { symbol: 'OPAP', name: 'OPAP S.A.', price: 16.84, change: 1.42, marketCap: '5.1B', pe: 14.2, dividendYield: 3.8 },
  { symbol: 'ALPHA', name: 'Alpha Services', price: 1.68, change: -0.59, marketCap: '4.1B', pe: 6.8, dividendYield: 2.1 },
  { symbol: 'EUROB', name: 'Eurobank Ergasias', price: 2.34, change: 0.86, marketCap: '8.6B', pe: 5.2, dividendYield: 1.9 },
  { symbol: 'HTO', name: 'Hellenic Telecom', price: 14.52, change: 0.28, marketCap: '7.0B', pe: 18.4, dividendYield: 4.5 },
  { symbol: 'MYTIL', name: 'Mytilineos Holdings', price: 38.90, change: -1.15, marketCap: '5.6B', pe: 9.1, dividendYield: 2.7 },
];

// ── Screen ───────────────────────────────────────────────────────
export default function ResearchScreen() {
  const router = useRouter();
  const [results, setResults] = useState<ScreenerResult[] | undefined>(MOCK_SCREENER_RESULTS);

  const handleApplyScreener = useCallback((_filters: ScreenerFilter) => {
    // In production, filter the data here
    setResults(MOCK_SCREENER_RESULTS);
  }, []);

  const handleStockPress = useCallback((symbol: string) => {
    router.push({ pathname: '/market-data', params: { symbol } });
  }, [router]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Research">
      <View style={styles.root} accessibilityLabel="Research screen" accessibilityRole="none">
        <ResearchCenterLayout
          screenerResults={results}
          onApplyScreener={handleApplyScreener}
          onStockPress={handleStockPress}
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
