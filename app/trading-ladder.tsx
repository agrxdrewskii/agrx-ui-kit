// app/trading-ladder.tsx
// Trading Ladder (DOM) screen with mock FTSE25 futures data

import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { TradingLadderLayout } from '@/components/layouts/TradingLadderLayout';
import type { PriceLevel } from '@/components/composites/PriceLevelRow';
import type { WorkingOrder } from '@/components/composites/WorkingOrderIndicator';
import { useRouter } from 'expo-router';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// 21 price levels: 1,426.00 → 1,431.00 in 0.25 increments
// Current price = 1,428.50 | POC = 1,428.75 (highest volume)
function generateMockLevels(): PriceLevel[] {
  const data: Array<{ price: number; bid: number; ask: number; vol: number }> = [
    { price: 1431.00, bid:  55, ask: 420, vol:  800 },
    { price: 1430.75, bid:  70, ask: 380, vol:  950 },
    { price: 1430.50, bid:  90, ask: 350, vol: 1100 },
    { price: 1430.25, bid: 120, ask: 310, vol: 1400 },
    { price: 1430.00, bid: 150, ask: 280, vol: 1800 },
    { price: 1429.75, bid: 180, ask: 250, vol: 2200 },
    { price: 1429.50, bid: 220, ask: 200, vol: 2800 },
    { price: 1429.25, bid: 280, ask: 170, vol: 3200 },
    { price: 1429.00, bid: 350, ask: 130, vol: 3800 },
    { price: 1428.75, bid: 500, ask:  90, vol: 5000 }, // POC
    { price: 1428.50, bid: 400, ask: 100, vol: 4200 }, // Current price
    { price: 1428.25, bid: 380, ask: 120, vol: 3600 },
    { price: 1428.00, bid: 320, ask: 150, vol: 3000 },
    { price: 1427.75, bid: 260, ask: 190, vol: 2500 },
    { price: 1427.50, bid: 200, ask: 230, vol: 2000 },
    { price: 1427.25, bid: 170, ask: 270, vol: 1600 },
    { price: 1427.00, bid: 130, ask: 320, vol: 1200 },
    { price: 1426.75, bid: 100, ask: 360, vol:  900 },
    { price: 1426.50, bid:  80, ask: 400, vol:  700 },
    { price: 1426.25, bid:  60, ask: 430, vol:  500 },
    { price: 1426.00, bid:  50, ask: 450, vol:  350 },
  ];

  return data.map((d) => ({
    price: d.price,
    bidSize: d.bid,
    askSize: d.ask,
    totalVolume: d.vol,
    isCurrentPrice: d.price === 1428.5,
  }));
}

const MOCK_WORKING_ORDERS: WorkingOrder[] = [
  {
    id: 'wo-1',
    side: 'buy',
    price: 1427.5,
    quantity: 5,
    type: 'limit',
  },
  {
    id: 'wo-2',
    side: 'sell',
    price: 1430.0,
    quantity: 3,
    type: 'limit',
  },
];

export default function TradingLadderScreen() {
  const router = useRouter();

  const levels = useMemo(() => generateMockLevels(), []);
  const [workingOrders, setWorkingOrders] = useState<WorkingOrder[]>(MOCK_WORKING_ORDERS);
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = useCallback((qty: number) => {
    setQuantity(qty);
  }, []);

  const handleBidPress = useCallback(
    (price: number) => {
      // In production, place a buy limit order at this price
      console.log(`Buy limit @ ${price.toFixed(2)}, qty ${quantity}`);
    },
    [quantity],
  );

  const handleAskPress = useCallback(
    (price: number) => {
      // In production, place a sell limit order at this price
      console.log(`Sell limit @ ${price.toFixed(2)}, qty ${quantity}`);
    },
    [quantity],
  );

  const handleCancelOrder = useCallback((orderId: string) => {
    setWorkingOrders((prev) => prev.filter((o) => o.id !== orderId));
  }, []);

  const handleCancelAll = useCallback(() => {
    setWorkingOrders([]);
  }, []);

  const handleFlatten = useCallback(() => {
    setWorkingOrders([]);
    console.log('Position flattened');
  }, []);

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  return (
    <TabErrorBoundary tabName="Trading Ladder">
      <View style={styles.root} accessibilityLabel="Trading Ladder screen" accessibilityRole="none">
      <TradingLadderLayout
        symbol="FTSE25"
        levels={levels}
        workingOrders={workingOrders}
        quantity={quantity}
        onQuantityChange={handleQuantityChange}
        onBidPress={handleBidPress}
        onAskPress={handleAskPress}
        onCancelOrder={handleCancelOrder}
        onCancelAll={handleCancelAll}
        onFlatten={handleFlatten}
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
