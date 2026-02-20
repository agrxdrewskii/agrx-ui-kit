// app/learn.tsx
// Learn & Earn hub screen with mock module data

import React, { useCallback } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { LearnAndEarnHubLayout } from '@/components/layouts';
import type { LearnModule } from '@/components/composites/ModuleListItem';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_MODULES: LearnModule[] = [
  {
    id: 'mod-1',
    title: 'Trading Basics',
    description: 'Learn the fundamentals of stock market trading',
    icon: 'book',
    reward: 10,
    status: 'completed',
    completedAt: '2026-01-10T12:00:00Z',
  },
  {
    id: 'mod-2',
    title: 'Understanding Stock Orders',
    description: 'Market, limit, and stop orders explained',
    icon: 'swap-horizontal',
    reward: 10,
    status: 'completed',
    completedAt: '2026-01-15T14:30:00Z',
  },
  {
    id: 'mod-3',
    title: 'Introduction to Options',
    description: 'Options contracts, calls, puts, and basic strategies',
    icon: 'analytics',
    reward: 15,
    status: 'in_progress',
    progress: 60,
  },
  {
    id: 'mod-4',
    title: 'Futures Trading Fundamentals',
    description: 'Understanding futures contracts and margin trading',
    icon: 'bar-chart',
    reward: 15,
    status: 'available',
  },
  {
    id: 'mod-5',
    title: 'Risk Management Essentials',
    description: 'Position sizing, stop losses, and portfolio protection',
    icon: 'shield-checkmark',
    reward: 20,
    status: 'locked',
  },
];

const TOTAL_EARNED = 20;
const MODULES_COMPLETED = 2;

// ── Screen ───────────────────────────────────────────────────────────────────
export default function LearnScreen() {
  const router = useRouter();

  const handleModulePress = useCallback(
    (id: string) => {
      const module = MOCK_MODULES.find((m) => m.id === id);
      if (module && module.status !== 'locked') {
        router.push({ pathname: '/learn-module', params: { id } });
      } else {
        Alert.alert('Locked', 'Complete previous modules first');
      }
    },
    [router],
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Learn">
      <View style={styles.root} accessibilityLabel="Learn screen" accessibilityRole="none">
        <LearnAndEarnHubLayout
          modules={MOCK_MODULES}
          totalCreditsEarned={TOTAL_EARNED}
          modulesCompleted={MODULES_COMPLETED}
          onModulePress={handleModulePress}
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
