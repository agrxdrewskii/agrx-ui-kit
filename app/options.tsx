// app/options.tsx
// Options trading screen — FTSE/ATHEX 25 Index Options with mock data

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { OptionsTabLayout } from '@/components/layouts/OptionsTabLayout';
import type { OptionContract } from '@/components/composites/OptionsChainRow';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

const CURRENT_PRICE = 1428.5;
const CHANGE_PERCENT = 0.85;
const SYMBOL = 'FTSE25';

const EXPIRATIONS = [
  '2026-03-20',
  '2026-04-17',
  '2026-05-15',
  '2026-06-19',
];

const STRIKES = [1380, 1400, 1420, 1440, 1460, 1480];

function generateContract(
  strike: number,
  type: 'call' | 'put',
): OptionContract {
  const isCall = type === 'call';
  const isITM = isCall
    ? strike < CURRENT_PRICE
    : strike > CURRENT_PRICE;

  const moneyness = Math.abs(CURRENT_PRICE - strike) / CURRENT_PRICE;
  const baseIV = 0.22 + moneyness * 0.4;

  // Realistic pricing
  const intrinsic = isCall
    ? Math.max(CURRENT_PRICE - strike, 0)
    : Math.max(strike - CURRENT_PRICE, 0);
  const timeValue = 8 + Math.random() * 6;
  const mid = intrinsic + timeValue;
  const spread = 0.3 + Math.random() * 0.4;

  // Greeks
  const delta = isCall
    ? 0.3 + (1 - moneyness) * 0.4
    : -(0.3 + (1 - moneyness) * 0.4);
  const gamma = 0.002 + Math.random() * 0.003;
  const theta = -(0.15 + Math.random() * 0.2);
  const vega = 0.4 + Math.random() * 0.3;

  return {
    id: `${type}-${strike}`,
    strike,
    expirationDate: EXPIRATIONS[0]!,
    type,
    bid: Math.round((mid - spread / 2) * 100) / 100,
    ask: Math.round((mid + spread / 2) * 100) / 100,
    last: Math.round(mid * 100) / 100,
    volume: Math.floor(50 + Math.random() * 500),
    openInterest: Math.floor(200 + Math.random() * 2000),
    iv: Math.round(baseIV * 1000) / 1000,
    greeks: {
      delta: Math.round(delta * 10000) / 10000,
      gamma: Math.round(gamma * 100000) / 100000,
      theta: Math.round(theta * 10000) / 10000,
      vega: Math.round(vega * 10000) / 10000,
    },
    isITM,
  };
}

const mockCalls: Record<number, OptionContract> = {};
const mockPuts: Record<number, OptionContract> = {};

for (const strike of STRIKES) {
  mockCalls[strike] = generateContract(strike, 'call');
  mockPuts[strike] = generateContract(strike, 'put');
}

export default function OptionsScreen() {
  const router = useRouter();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Options">
      <View style={styles.root} accessibilityLabel="Options screen" accessibilityRole="none">
        <OptionsTabLayout
          symbol={SYMBOL}
          currentPrice={CURRENT_PRICE}
          changePercent={CHANGE_PERCENT}
          strikes={STRIKES}
          calls={mockCalls}
          puts={mockPuts}
          expirations={EXPIRATIONS}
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
