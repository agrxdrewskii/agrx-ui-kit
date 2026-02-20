// app/competitions.tsx
// AGRX Competitions browse screen with mock data

import React, { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { CompetitionsListLayout } from '@/components/layouts/CompetitionsListLayout';
import { CreateLeagueSheet } from '@/components/composites/CreateLeagueSheet';
import type { CompetitionData } from '@/components/composites/CompetitionCard';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_COMPETITIONS: CompetitionData[] = [
  {
    id: 'comp-1',
    title: 'February Trading Championship',
    description:
      'Compete against the best traders in our flagship monthly competition. Top 10 finishers win prizes.',
    mode: 'live',
    status: 'active',
    startDate: '2026-02-01',
    endDate: '2026-02-28',
    prize: '€500 + Pro Status',
    participants: 342,
    isJoined: true,
  },
  {
    id: 'comp-2',
    title: 'Demo Sprint Challenge',
    description:
      'Practice your strategies risk-free in this two-week demo competition. Perfect for beginners.',
    mode: 'demo',
    status: 'active',
    startDate: '2026-02-10',
    endDate: '2026-02-24',
    prize: '€50 Trading Credits',
    participants: 156,
    isJoined: false,
  },
  {
    id: 'comp-3',
    title: 'March Madness Trading',
    description:
      'Our biggest competition of the year returns. Massive prize pool and fierce competition awaits.',
    mode: 'live',
    status: 'upcoming',
    startDate: '2026-03-01',
    endDate: '2026-03-31',
    prize: '€1000 Prize Pool',
    participants: 89,
    isJoined: false,
  },
  {
    id: 'comp-4',
    title: 'Office Trading Club',
    description:
      'A friendly competition among colleagues. Bragging rights are on the line every month.',
    mode: 'live',
    status: 'active',
    startDate: '2026-02-01',
    endDate: '2026-02-28',
    prize: 'Bragging Rights',
    participants: 8,
    isJoined: true,
    isLeague: true,
    creatorUsername: 'andreas',
  },
  {
    id: 'comp-5',
    title: 'University Traders',
    description:
      'Demo trading league for university students. Learn the markets together risk-free.',
    mode: 'demo',
    status: 'active',
    startDate: '2026-02-15',
    endDate: '2026-03-15',
    prize: 'Free Pro Month',
    participants: 12,
    isJoined: false,
    isLeague: true,
    creatorUsername: 'maria_k',
  },
];

// ── Screen ──────────────────────────────────────────────────────────────────

export default function CompetitionsScreen() {
  const router = useRouter();
  const [sheetVisible, setSheetVisible] = useState(false);

  const handleCompetitionPress = useCallback(
    (id: string) => {
      // Navigate to league detail for leagues, otherwise competition detail
      const comp = MOCK_COMPETITIONS.find((c) => c.id === id);
      if (comp?.isLeague) {
        router.push({ pathname: '/league-detail', params: { id } });
      } else {
        Alert.alert('Competition', 'Competition details coming soon');
      }
    },
    [router],
  );

  const handleJoin = useCallback((_id: string) => {
    Alert.alert('Joined!', 'You have joined the competition');
  }, []);

  const handleCreateLeague = useCallback(() => {
    setSheetVisible(true);
  }, []);

  const handleCloseSheet = useCallback(() => {
    setSheetVisible(false);
  }, []);

  const handleCreateLeagueSubmit = useCallback((_name: string, _duration: number) => {
    // Mock create action
    setSheetVisible(false);
  }, []);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Competitions">
      <View style={styles.root} accessibilityLabel="Competitions screen" accessibilityRole="none">
        <CompetitionsListLayout
          competitions={MOCK_COMPETITIONS}
          onCompetitionPress={handleCompetitionPress}
          onJoin={handleJoin}
          onCreateLeague={handleCreateLeague}
          onBack={handleBack}
        />
        <CreateLeagueSheet
          visible={sheetVisible}
          onClose={handleCloseSheet}
          onCreate={handleCreateLeagueSubmit}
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
