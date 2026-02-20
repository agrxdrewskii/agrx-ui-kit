// app/market-data.tsx
// Stock/Asset Detail screen — Feature 04: Market Data & Charts
// Reads `symbol` param from route to show the correct stock data

import React, { useMemo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MarketDataScreenLayout } from '@/components/layouts/MarketDataScreenLayout';
import type { MarketDataPoint } from '@/components/layouts/MarketDataScreenLayout';
import type { AssetMetric } from '@/components/composites/AssetDetails';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ─── Mock Data Lookup ────────────────────────────────────────────────────────

interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  metrics: AssetMetric[];
}

const STOCK_DB: Record<string, StockData> = {
  OPAP: {
    symbol: 'OPAP', name: 'OPAP S.A.', price: 16.62, change: 0.24, changePercent: 1.47,
    metrics: [
      { label: 'Market Cap', value: '5.12B' }, { label: 'Volume', value: '342.1K' },
      { label: 'P/E Ratio', value: '14.23' }, { label: 'EPS', value: '1.08' },
      { label: 'Day High', value: '16.84' }, { label: 'Day Low', value: '16.38' },
      { label: '52W High', value: '18.92' }, { label: '52W Low', value: '12.10' },
    ],
  },
  ALPHA: {
    symbol: 'ALPHA', name: 'Alpha Bank', price: 1.92, change: 0.016, changePercent: 0.84,
    metrics: [
      { label: 'Market Cap', value: '4.48B' }, { label: 'Volume', value: '1.2M' },
      { label: 'P/E Ratio', value: '6.82' }, { label: 'EPS', value: '0.28' },
      { label: 'Day High', value: '1.95' }, { label: 'Day Low', value: '1.89' },
      { label: '52W High', value: '2.18' }, { label: '52W Low', value: '1.24' },
    ],
  },
  EUROB: {
    symbol: 'EUROB', name: 'Eurobank', price: 2.34, change: -0.01, changePercent: -0.42,
    metrics: [
      { label: 'Market Cap', value: '8.62B' }, { label: 'Volume', value: '890K' },
      { label: 'P/E Ratio', value: '5.91' }, { label: 'EPS', value: '0.40' },
      { label: 'Day High', value: '2.38' }, { label: 'Day Low', value: '2.31' },
      { label: '52W High', value: '2.72' }, { label: '52W Low', value: '1.58' },
    ],
  },
  HTO: {
    symbol: 'HTO', name: 'Hellenic Telecom', price: 14.28, change: 0.30, changePercent: 2.12,
    metrics: [
      { label: 'Market Cap', value: '6.98B' }, { label: 'Volume', value: '245K' },
      { label: 'P/E Ratio', value: '12.45' }, { label: 'EPS', value: '1.15' },
      { label: 'Day High', value: '14.42' }, { label: 'Day Low', value: '13.98' },
      { label: '52W High', value: '15.80' }, { label: '52W Low', value: '11.20' },
    ],
  },
  MYTIL: {
    symbol: 'MYTIL', name: 'Mytilineos', price: 38.50, change: 0.30, changePercent: 0.78,
    metrics: [
      { label: 'Market Cap', value: '5.45B' }, { label: 'Volume', value: '180K' },
      { label: 'P/E Ratio', value: '8.92' }, { label: 'EPS', value: '4.32' },
      { label: 'Day High', value: '38.90' }, { label: 'Day Low', value: '37.80' },
      { label: '52W High', value: '42.50' }, { label: '52W Low', value: '28.60' },
    ],
  },
};

const DEFAULT_STOCK = STOCK_DB.OPAP;

function generateMockChartData(basePrice: number, days: number): MarketDataPoint[] {
  const now = Date.now();
  const msPerDay = 86400000;
  const data: MarketDataPoint[] = [];

  for (let i = days; i >= 0; i--) {
    const noise = (Math.random() - 0.48) * (basePrice * 0.04);
    const trend = ((days - i) / days) * (basePrice * 0.08);
    const price = basePrice * 0.92 + trend + noise;
    const open = price - (Math.random() * basePrice * 0.02 - basePrice * 0.01);
    const close = price;
    const high = Math.max(open, close) + Math.random() * basePrice * 0.01;
    const low = Math.min(open, close) - Math.random() * basePrice * 0.01;
    const volume = Math.floor(200000 + Math.random() * 500000);

    data.push({
      timestamp: now - i * msPerDay,
      price: Number(price.toFixed(2)),
      open: Number(open.toFixed(2)),
      close: Number(close.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      volume,
    });
  }

  return data;
}

// ─── Screen Component ────────────────────────────────────────────────────────

export default function MarketDataScreen() {
  const router = useRouter();
  const { symbol } = useLocalSearchParams<{ symbol?: string }>();

  const stock = STOCK_DB[symbol ?? ''] ?? DEFAULT_STOCK!;

  const chartData = useMemo(
    () => generateMockChartData(stock.price, 90),
    [stock.price],
  );

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  const handleTrade = useCallback(() => {
    router.push({
      pathname: '/trade-execute',
      params: { symbol: stock.symbol },
    });
  }, [router, stock.symbol]);

  return (
    <TabErrorBoundary tabName="Market Data">
      <View style={styles.root} accessibilityLabel="Market Data screen" accessibilityRole="none">
        <MarketDataScreenLayout
          symbol={stock.symbol}
          name={stock.name}
          currentPrice={stock.price}
          change={stock.change}
          changePercent={stock.changePercent}
          chartData={chartData}
          metrics={stock.metrics}
          onBack={handleBack}
          onTrade={handleTrade}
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
