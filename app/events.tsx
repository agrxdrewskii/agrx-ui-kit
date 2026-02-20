// app/events.tsx
// Feature 13 — Live Market Events screen with mock ATHEX data

import React, { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { LiveEventsScreenLayout } from '@/components/layouts/LiveEventsScreenLayout';
import type { MarketEvent } from '@/components/composites/EventCard';
import type { PredictionPollData } from '@/components/composites/PredictionPoll';
import type { NotificationBannerType } from '@/components/composites/NotificationBanner';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_EVENTS: MarketEvent[] = [
  {
    id: 'ev-1',
    type: 'earnings',
    title: 'OPAP Q4 Earnings Report',
    symbol: 'OPAP',
    date: '2026-03-05T09:00:00.000Z',
    description: 'Quarterly earnings release for OPAP S.A. — consensus EPS €0.42',
    impact: 'high',
  },
  {
    id: 'ev-2',
    type: 'dividend',
    title: 'ALPHA Bank Dividend Ex-Date',
    symbol: 'ALPHA',
    date: '2026-03-12T07:00:00.000Z',
    description: 'Ex-dividend date for Alpha Services & Holdings — €0.07/share',
    impact: 'medium',
  },
  {
    id: 'ev-3',
    type: 'ipo',
    title: 'Dimand Real Estate IPO',
    symbol: 'DIMAND',
    date: '2026-03-20T07:00:00.000Z',
    description: 'Public offering of Dimand S.A. — price range €7.80–€8.40',
    impact: 'high',
  },
  {
    id: 'ev-4',
    type: 'milestone',
    title: 'FTSE25 Reaches 1500 Points',
    date: '2026-03-01T14:30:00.000Z',
    description: 'FTSE/ATHEX Large Cap index breaks 1 500 for the first time since 2008',
    impact: 'low',
  },
  {
    id: 'ev-5',
    type: 'earnings',
    title: 'EUROB Annual Results',
    symbol: 'EUROB',
    date: '2026-03-15T09:00:00.000Z',
    description: 'Eurobank FY2025 results — net interest income expected at €2.1B',
    impact: 'medium',
  },
  {
    id: 'ev-6',
    type: 'dividend',
    title: 'Motor Oil Dividend Payment',
    symbol: 'MOH',
    date: '2026-03-22T07:00:00.000Z',
    description: 'Final dividend payment for Motor Oil Hellas — €0.90/share',
    impact: 'low',
  },
];

const MOCK_POLL: PredictionPollData = {
  id: 'poll-1',
  question: 'Where will OPAP close after Q4 earnings?',
  symbol: 'OPAP',
  options: [
    { id: 'opt-beat', label: 'Beat (€17+)', votes: 45 },
    { id: 'opt-meet', label: 'Meet (€16–17)', votes: 32 },
    { id: 'opt-miss', label: 'Miss (<€16)', votes: 18 },
  ],
  totalVotes: 95,
  expiresAt: '2026-03-05T09:00:00.000Z',
};

const INITIAL_BANNER: { type: NotificationBannerType; message: string } = {
  type: 'earnings',
  message: 'OPAP earnings call in 3 days — Set your prediction now!',
};

// ── Screen ──────────────────────────────────────────────────────────────────

export default function EventsScreen() {
  const router = useRouter();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const [banner, setBanner] = useState<
    { type: NotificationBannerType; message: string } | undefined
  >(INITIAL_BANNER);

  const handleEventPress = useCallback((id: string) => {
    const event = MOCK_EVENTS.find((e) => e.id === id);
    if (event) Alert.alert(event.title, event.description);
  }, []);

  const handleVote = useCallback((_pollId: string, _optionId: string) => {
    Alert.alert('Vote Submitted', 'Your prediction has been recorded');
  }, []);

  const handleDismissBanner = useCallback(() => {
    setBanner(undefined);
  }, []);

  return (
    <TabErrorBoundary tabName="Events">
      <View style={styles.root} accessibilityLabel="Events screen" accessibilityRole="none">
        <LiveEventsScreenLayout
          events={MOCK_EVENTS}
          activeBanner={banner}
          poll={MOCK_POLL}
          onEventPress={handleEventPress}
          onVote={handleVote}
          onDismissBanner={handleDismissBanner}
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
