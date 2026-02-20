// app/strategy-builder.tsx
// AGRX Strategy Builder screen with mock Iron Condor data

import React, { useState, useCallback, useMemo, useRef } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import {
  StrategyBuilderLayout,
} from '@/components/layouts/StrategyBuilderLayout';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary';
import type {
  StrategyLeg,
  BacktestResult,
} from '@/components/layouts/StrategyBuilderLayout';

// ── Mock Data ───────────────────────────────────────────────────────────────

const INITIAL_LEGS: StrategyLeg[] = [
  {
    id: 'leg-1',
    action: 'sell',
    type: 'put',
    strike: 1400,
    expiration: '2026-03-20',
    quantity: 1,
    premium: 8.5,
  },
  {
    id: 'leg-2',
    action: 'buy',
    type: 'put',
    strike: 1380,
    expiration: '2026-03-20',
    quantity: 1,
    premium: 3.2,
  },
];

const MOCK_BACKTEST: BacktestResult = {
  startDate: '2026-01-01',
  endDate: '2026-02-15',
  totalReturn: 12.5,
  maxDrawdown: -4.2,
  winRate: 68,
  totalTrades: 25,
  netPnl: 312.5,
};

// ── Screen ──────────────────────────────────────────────────────────────────

export default function StrategyBuilderScreen() {
  const router = useRouter();
  const nextLegIdRef = useRef(3);
  const [legs, setLegs] = useState<StrategyLeg[]>(INITIAL_LEGS);
  const [backtestResult, setBacktestResult] = useState<
    BacktestResult | undefined
  >(undefined);

  const netDebitCredit = useMemo(() => {
    return legs.reduce((sum, leg) => {
      const value = leg.premium * leg.quantity;
      return leg.action === 'sell' ? sum + value : sum - value;
    }, 0);
  }, [legs]);

  const handleAddLeg = useCallback(() => {
    const newLeg: StrategyLeg = {
      id: `leg-${nextLegIdRef.current++}`,
      action: 'buy',
      type: 'call',
      strike: 0,
      expiration: '2026-03-20',
      quantity: 1,
      premium: 0,
    };
    setLegs((prev) => [...prev, newLeg]);
  }, []);

  const handleUpdateLeg = useCallback(
    (id: string, updates: Partial<StrategyLeg>) => {
      setLegs((prev) =>
        prev.map((leg) => (leg.id === id ? { ...leg, ...updates } : leg)),
      );
    },
    [],
  );

  const handleRemoveLeg = useCallback((id: string) => {
    setLegs((prev) => prev.filter((leg) => leg.id !== id));
  }, []);

  const handleExecute = useCallback(() => {
    Alert.alert('Strategy Submitted', 'Your options strategy has been submitted for execution');
  }, []);

  const handleBacktest = useCallback(() => {
    setBacktestResult(MOCK_BACKTEST);
  }, []);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleBrowseTemplates = useCallback(() => {
    router.push('/strategy-templates');
  }, [router]);

  return (
    <TabErrorBoundary tabName="Strategy Builder">
      <View style={styles.root} accessibilityLabel="Strategy Builder screen" accessibilityRole="none">
      <StrategyBuilderLayout
        legs={legs}
        underlying="FTSE25"
        currentPrice={1428.5}
        netDebitCredit={netDebitCredit}
        onAddLeg={handleAddLeg}
        onUpdateLeg={handleUpdateLeg}
        onRemoveLeg={handleRemoveLeg}
        onExecute={handleExecute}
        onBacktest={handleBacktest}
        backtestResult={backtestResult}
        onBack={handleBack}
        onBrowseTemplates={handleBrowseTemplates}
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
