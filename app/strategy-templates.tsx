// app/strategy-templates.tsx
// AGRX Strategy Templates browse screen with mock templates

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import {
  TemplateLibraryLayout,
} from '@/components/layouts/TemplateLibraryLayout';
import type { StrategyTemplate } from '@/components/composites/StrategyTemplateCard';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_TEMPLATES: StrategyTemplate[] = [
  {
    id: 'tpl-covered-call',
    name: 'Covered Call',
    description:
      'Sell a call against a long stock position to generate income. Best for mildly bullish markets.',
    legs: [
      { action: 'buy', type: 'call', quantity: 1 },
      { action: 'sell', type: 'call', quantity: 1 },
    ],
    maxProfit: 'Limited to net credit',
    maxLoss: 'Limited to stock cost minus premium',
    difficulty: 'beginner',
    category: 'bullish',
  },
  {
    id: 'tpl-protective-put',
    name: 'Protective Put',
    description:
      'Buy a put to protect a long stock position against downside risk. Insurance for your portfolio.',
    legs: [
      { action: 'buy', type: 'put', quantity: 1 },
      { action: 'sell', type: 'put', quantity: 1 },
    ],
    maxProfit: 'Unlimited',
    maxLoss: 'Limited to net debit',
    difficulty: 'beginner',
    category: 'bearish',
  },
  {
    id: 'tpl-bull-call-spread',
    name: 'Bull Call Spread',
    description:
      'Buy a lower-strike call and sell a higher-strike call. Profit from moderate upward moves.',
    legs: [
      { action: 'buy', type: 'call', quantity: 1 },
      { action: 'sell', type: 'call', quantity: 1 },
    ],
    maxProfit: 'Limited to spread width minus debit',
    maxLoss: 'Limited to net debit',
    difficulty: 'intermediate',
    category: 'bullish',
  },
  {
    id: 'tpl-iron-condor',
    name: 'Iron Condor',
    description:
      'Sell an OTM call spread and an OTM put spread. Profit when the underlying stays range-bound.',
    legs: [
      { action: 'sell', type: 'put', quantity: 1 },
      { action: 'buy', type: 'put', quantity: 1 },
      { action: 'sell', type: 'call', quantity: 1 },
      { action: 'buy', type: 'call', quantity: 1 },
    ],
    maxProfit: 'Limited to net credit',
    maxLoss: 'Limited to spread width minus credit',
    difficulty: 'advanced',
    category: 'neutral',
  },
  {
    id: 'tpl-long-straddle',
    name: 'Long Straddle',
    description:
      'Buy a call and a put at the same strike. Profit from large moves in either direction.',
    legs: [
      { action: 'buy', type: 'call', quantity: 1 },
      { action: 'buy', type: 'put', quantity: 1 },
    ],
    maxProfit: 'Unlimited',
    maxLoss: 'Limited to total premium paid',
    difficulty: 'intermediate',
    category: 'volatile',
  },
  {
    id: 'tpl-butterfly-spread',
    name: 'Butterfly Spread',
    description:
      'Combine a bull and bear spread for a low-cost, limited-risk strategy that profits near the center strike.',
    legs: [
      { action: 'buy', type: 'call', quantity: 1 },
      { action: 'sell', type: 'call', quantity: 2 },
      { action: 'buy', type: 'call', quantity: 1 },
      { action: 'sell', type: 'put', quantity: 1 },
    ],
    maxProfit: 'Limited to spread width minus debit',
    maxLoss: 'Limited to net debit',
    difficulty: 'advanced',
    category: 'neutral',
  },
];

// ── Screen ──────────────────────────────────────────────────────────────────

export default function StrategyTemplatesScreen() {
  const router = useRouter();

  const handleSelectTemplate = useCallback(
    (_id: string) => {
      // In production, this would pre-populate the strategy builder with the template
      router.push('/strategy-builder');
    },
    [router],
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Strategy Templates">
      <View style={styles.root} accessibilityLabel="Strategy Templates screen" accessibilityRole="none">
        <TemplateLibraryLayout
          templates={MOCK_TEMPLATES}
          onSelectTemplate={handleSelectTemplate}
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
