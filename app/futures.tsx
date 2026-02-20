// app/futures.tsx
// Futures trading screen with comprehensive mock data

import React, { useState, useCallback, useMemo } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import FuturesTabLayout from '@/components/layouts/FuturesTabLayout';
import type { FuturesContract } from '@/components/composites/ContractCard';
import type { FuturesPosition } from '@/components/composites/FuturesPositionListItem';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ---------- Mock contracts ----------
const MOCK_CONTRACTS: FuturesContract[] = [
  {
    id: 'ftse25-mar26',
    symbol: 'FTSE25-MAR26',
    name: 'FTSE25 March 2026',
    lastPrice: 1428.5,
    change: 0.85,
    bid: 1428.0,
    ask: 1429.0,
    volume: 12450,
    openInterest: 8920,
    tickSize: 0.25,
    multiplier: 5,
    marginRequired: 2850,
    expiry: '2026-03-20T00:00:00.000Z',
  },
  {
    id: 'ftse25-jun26',
    symbol: 'FTSE25-JUN26',
    name: 'FTSE25 June 2026',
    lastPrice: 1435.2,
    change: -0.42,
    bid: 1434.75,
    ask: 1435.75,
    volume: 8320,
    openInterest: 6140,
    tickSize: 0.25,
    multiplier: 5,
    marginRequired: 2900,
    expiry: '2026-06-19T00:00:00.000Z',
  },
  {
    id: 'ftse25-sep26',
    symbol: 'FTSE25-SEP26',
    name: 'FTSE25 September 2026',
    lastPrice: 1441.0,
    change: 0.32,
    bid: 1440.5,
    ask: 1441.5,
    volume: 4210,
    openInterest: 3580,
    tickSize: 0.25,
    multiplier: 5,
    marginRequired: 2950,
    expiry: '2026-09-18T00:00:00.000Z',
  },
  {
    id: 'ftse25-dec26',
    symbol: 'FTSE25-DEC26',
    name: 'FTSE25 December 2026',
    lastPrice: 1448.75,
    change: 0.18,
    bid: 1448.25,
    ask: 1449.25,
    volume: 2180,
    openInterest: 1920,
    tickSize: 0.25,
    multiplier: 5,
    marginRequired: 3000,
    expiry: '2026-12-18T00:00:00.000Z',
  },
];

// ---------- Mock positions ----------
const MOCK_POSITIONS: FuturesPosition[] = [
  {
    contract: MOCK_CONTRACTS[0]!,
    side: 'long',
    quantity: 2,
    entryPrice: 1415.0,
    markPrice: 1428.5,
    unrealizedPL: 135.0,
    marginUsed: 5700,
    marginHealth: 78,
    liquidationPrice: 1301.5,
  },
  {
    contract: MOCK_CONTRACTS[1]!,
    side: 'short',
    quantity: 1,
    entryPrice: 1442.0,
    markPrice: 1435.2,
    unrealizedPL: 34.0,
    marginUsed: 2900,
    marginHealth: 82,
    liquidationPrice: 1584.0,
  },
];

export default function FuturesScreen() {
  const router = useRouter();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const [selectedContractId, setSelectedContractId] = useState(MOCK_CONTRACTS[0]!.id);

  const selectedContract = useMemo(
    () => MOCK_CONTRACTS.find((c) => c.id === selectedContractId) ?? MOCK_CONTRACTS[0]!,
    [selectedContractId],
  );

  const handleContractSelect = useCallback((id: string) => {
    setSelectedContractId(id);
  }, []);

  const handleBuy = useCallback(() => {
    if (!selectedContract) return;
    Alert.alert('Buy Order', 'Buy order for ' + selectedContract.symbol + ' placed successfully');
  }, [selectedContract]);

  const handleSell = useCallback(() => {
    if (!selectedContract) return;
    Alert.alert('Sell Order', 'Sell order for ' + selectedContract.symbol + ' placed successfully');
  }, [selectedContract]);

  return (
    <TabErrorBoundary tabName="Futures">
      <View style={styles.root} accessibilityLabel="Futures screen" accessibilityRole="none">
        <FuturesTabLayout
          contracts={MOCK_CONTRACTS}
          selectedContract={selectedContract!}
          positions={MOCK_POSITIONS}
          marginHealth={72}
          onContractSelect={handleContractSelect}
          onBuy={handleBuy}
          onSell={handleSell}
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
