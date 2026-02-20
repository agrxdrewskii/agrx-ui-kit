// app/(tabs)/portfolio.tsx
// Portfolio tab — Full portfolio management with Greek ATHEX holdings

import React, { useCallback, useMemo } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary';
import { PortfolioScreenLayout } from '@/components/layouts/PortfolioScreenLayout';
import type {
  StockHolding,
  OptionsPosition,
  FuturesPosition,
  Transaction,
  LatestDividend,
} from '@/components/layouts/PortfolioScreenLayout';
import type { FuturesContract } from '@/components/composites/ContractCard';
import type { AllocationSlice } from '@/components/charts/core/chartTypes';
import type { TimeSeriesPoint } from '@/components/charts/core/chartTypes';

// ── Mock Sparkline Generator ─────────────────────────────────────────────────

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

const STOCK_HOLDINGS: StockHolding[] = [
  {
    symbol: 'OPAP',
    name: 'OPAP S.A.',
    quantity: 200,
    averagePrice: 14.2,
    currentPrice: 15.85,
    unrealizedPL: 330.0,
    unrealizedPLPercent: 11.62,
    sparkline: mockSparkline(14.2, 0.3),
  },
  {
    symbol: 'ALPHA',
    name: 'Alpha Services and Holdings',
    quantity: 500,
    averagePrice: 1.42,
    currentPrice: 1.58,
    unrealizedPL: 80.0,
    unrealizedPLPercent: 11.27,
    sparkline: mockSparkline(1.42, 0.05),
  },
  {
    symbol: 'EUROB',
    name: 'Eurobank Ergasias',
    quantity: 400,
    averagePrice: 1.95,
    currentPrice: 2.12,
    unrealizedPL: 68.0,
    unrealizedPLPercent: 8.72,
    sparkline: mockSparkline(1.95, 0.04),
  },
  {
    symbol: 'HTO',
    name: 'Hellenic Telecommunications',
    quantity: 150,
    averagePrice: 13.8,
    currentPrice: 14.45,
    unrealizedPL: 97.5,
    unrealizedPLPercent: 4.71,
    sparkline: mockSparkline(13.8, 0.2),
  },
  {
    symbol: 'MYTIL',
    name: 'Mytilineos Holdings',
    quantity: 100,
    averagePrice: 36.4,
    currentPrice: 38.15,
    unrealizedPL: 175.0,
    unrealizedPLPercent: 4.81,
    sparkline: mockSparkline(36.4, 0.5),
  },
];

const OPTIONS_POSITIONS: OptionsPosition[] = [
  {
    underlying: 'FTSE25',
    type: 'call',
    strike: 1450,
    expirationDate: '2026-03-20',
    quantity: 5,
    costBasis: 28.5,
    currentPrice: 34.2,
    greeks: { delta: 0.62, gamma: 0.0035, theta: -1.85, vega: 12.4 },
    dte: 33,
  },
  {
    underlying: 'FTSE25',
    type: 'put',
    strike: 1350,
    expirationDate: '2026-03-20',
    quantity: 3,
    costBasis: 18.0,
    currentPrice: 12.4,
    greeks: { delta: -0.28, gamma: 0.0022, theta: -1.1, vega: 8.7 },
    dte: 33,
  },
];

const FTSE25_CONTRACT: FuturesContract = {
  id: 'ftse25-mar26',
  symbol: 'FTSE25-MAR26',
  name: 'FTSE/ATHEX Large Cap Mar 2026',
  lastPrice: 1442.5,
  change: 8.75,
  bid: 1441.0,
  ask: 1444.0,
  volume: 2840,
  openInterest: 12500,
  tickSize: 0.25,
  multiplier: 5,
  marginRequired: 7200,
  expiry: '2026-03-20',
};

const FUTURES_POSITIONS: FuturesPosition[] = [
  {
    contract: FTSE25_CONTRACT,
    side: 'long',
    quantity: 2,
    entryPrice: 1425.0,
    markPrice: 1442.5,
    unrealizedPL: 175.0,
    marginUsed: 7200,
    marginHealth: 0.82,
    liquidationPrice: 1310.0,
  },
];

const TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-001',
    type: 'trade',
    symbol: 'OPAP',
    description: 'Buy 200 OPAP @ €14.20',
    amount: -2840.0,
    date: '2026-02-14',
  },
  {
    id: 'tx-002',
    type: 'trade',
    symbol: 'ALPHA',
    description: 'Buy 500 ALPHA @ €1.42',
    amount: -710.0,
    date: '2026-02-12',
  },
  {
    id: 'tx-003',
    type: 'deposit',
    description: 'Bank Transfer (Piraeus Bank)',
    amount: 5000.0,
    date: '2026-02-10',
  },
  {
    id: 'tx-004',
    type: 'dividend',
    symbol: 'OPAP',
    description: 'OPAP Dividend (€0.45/share)',
    amount: 90.0,
    date: '2026-02-05',
  },
  {
    id: 'tx-005',
    type: 'withdrawal',
    description: 'Withdrawal to bank',
    amount: -1500.0,
    date: '2026-01-28',
  },
];

const LATEST_DIVIDEND: LatestDividend = {
  symbol: 'OPAP',
  amount: 0.45,
  date: '2026-02-05',
};

const TOTAL_DIVIDENDS = 312.8;

const ALLOCATION_SLICES: AllocationSlice[] = [
  { label: 'Gaming', value: 3170, color: '#06B2FE' }, // OPAP
  { label: 'Banking', value: 1638, color: '#8001FF' }, // ALPHA + EUROB
  { label: 'Telecom', value: 2167.5, color: '#FF9F0A' }, // HTO
  { label: 'Industrial', value: 3815, color: '#30D158' }, // MYTIL
  { label: 'Derivatives', value: 7200, color: '#FF375F' }, // Futures margin
];

// Generate 90 days of portfolio chart data starting ~€45,000
function generateChartData(): Array<{ timestamp: number; value: number }> {
  const points: Array<{ timestamp: number; value: number }> = [];
  const now = Date.now();
  let value = 45000;

  for (let i = 89; i >= 0; i--) {
    const timestamp = now - i * 24 * 60 * 60 * 1000;
    // Slight upward drift with noise
    value += (Math.random() - 0.45) * 400;
    value = Math.max(43000, Math.min(50000, value));
    points.push({ timestamp, value: Math.round(value * 100) / 100 });
  }

  // Ensure last point ends near the target
  points[points.length - 1] = { timestamp: now, value: 48352.8 };
  return points;
}

// ── Screen ───────────────────────────────────────────────────────────────────

export default function PortfolioScreen() {
  const chartData = useMemo(() => generateChartData(), []);

  const handleExportTransactions = useCallback(() => {
    Alert.alert('Export', 'Transaction CSV has been exported');
  }, []);

  const handleBuy = useCallback(() => {
    Alert.alert('Buy', 'Open buy order flow');
  }, []);

  const handleSell = useCallback(() => {
    Alert.alert('Sell', 'Open sell order flow');
  }, []);

  const handleDeposit = useCallback(() => {
    Alert.alert('Deposit', 'Open deposit flow');
  }, []);

  return (
    <TabErrorBoundary tabName="Portfolio">
      <View style={styles.root} accessibilityLabel="Portfolio screen" accessibilityRole="none">
        <PortfolioScreenLayout
          totalValue={48352.8}
          cashAvailable={8750.0}
          lastUpdated={new Date()}
          dailyPnl={342.15}
          totalPnl={3245.84}
          dailyPnlPercent={0.71}
          totalPnlPercent={7.2}
          chartData={chartData}
          stockHoldings={STOCK_HOLDINGS}
          optionsPositions={OPTIONS_POSITIONS}
          futuresPositions={FUTURES_POSITIONS}
          transactions={TRANSACTIONS}
          latestDividend={LATEST_DIVIDEND}
          totalDividends={TOTAL_DIVIDENDS}
          onExportTransactions={handleExportTransactions}
          allocationSlices={ALLOCATION_SLICES}
          portfolioHealth={{
            diversificationScore: 65,
            riskLevel: 'medium',
            topHoldingPercent: 15.6,
            assetClasses: 4,
          }}
          onBuy={handleBuy}
          onSell={handleSell}
          onDeposit={handleDeposit}
        />
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
}));
