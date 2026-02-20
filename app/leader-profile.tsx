// app/leader-profile.tsx
// AGRX Leader Profile screen with mock data for nikos_alpha

import React, { useCallback, useState, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LeaderProfileLayout } from '@/components/layouts/LeaderProfileLayout';
import { CopyTraderConfirmationLayout } from '@/components/layouts/CopyTraderConfirmationLayout';
import type { LeaderData } from '@/components/composites/LeaderboardItem';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

const LEADER: LeaderData = {
  id: '1',
  username: 'nikos_alpha',
  bio: 'ATHEX specialist. 8 years experience. Focus on dividend stocks and value investing.',
  riskScore: 3,
  return30d: 32.5,
  return90d: 45.8,
  returnAllTime: 156.2,
  followers: 1250,
  copiers: 342,
  totalTrades: 1245,
};

const HOLDINGS = [
  { symbol: 'OPAP', allocation: 25 },
  { symbol: 'ALPHA', allocation: 20 },
  { symbol: 'EUROB', allocation: 15 },
  { symbol: 'HTO', allocation: 12 },
  { symbol: 'MYTIL', allocation: 10 },
  { symbol: 'Cash', allocation: 18 },
];

function generateChartData(): Array<{ timestamp: number; value: number }> {
  const data: Array<{ timestamp: number; value: number }> = [];
  const now = Date.now();
  const dayMs = 86400000;
  let value = 100;

  for (let i = 90; i >= 0; i--) {
    const change = (Math.random() - 0.45) * 2;
    value = Math.max(90, value + change);
    data.push({
      timestamp: now - i * dayMs,
      value: parseFloat(value.toFixed(2)),
    });
  }

  // Ensure ending near ~132
  const lastIdx = data.length - 1;
  data[lastIdx] = { ...data[lastIdx]!, value: 132.1 };

  return data;
}

export default function LeaderProfileScreen() {
  const router = useRouter();
  useLocalSearchParams<{ id?: string }>();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [allocation, setAllocation] = useState(500);
  const [stopLoss, setStopLoss] = useState(15);

  const chartData = useMemo(() => generateChartData(), []);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleCopy = useCallback(() => {
    setShowConfirmation(true);
  }, []);

  const handleConfirm = useCallback(() => {
    setShowConfirmation(false);
    // In production: dispatch copy trading action
  }, []);

  const handleCancel = useCallback(() => {
    setShowConfirmation(false);
  }, []);

  const handleAllocationChange = useCallback((amount: number) => {
    setAllocation(amount);
  }, []);

  const handleStopLossChange = useCallback((percent: number) => {
    setStopLoss(percent);
  }, []);

  return (
    <TabErrorBoundary tabName="Leader Profile">
      <View style={styles.root} accessibilityLabel="Leader Profile screen" accessibilityRole="none">
        <LeaderProfileLayout
          leader={LEADER}
          chartData={chartData}
          holdings={HOLDINGS}
          onCopy={handleCopy}
          onBack={handleBack}
        />
  
        {showConfirmation && (
          <CopyTraderConfirmationLayout
            leader={LEADER}
            allocation={allocation}
            stopLoss={stopLoss}
            maxAllocation={10000}
            onAllocationChange={handleAllocationChange}
            onStopLossChange={handleStopLossChange}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
        )}
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
})) ; 
