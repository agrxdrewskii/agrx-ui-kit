// app/league-detail.tsx
// AGRX League Detail screen — "Office Trading Club" with mock members

import React, { useCallback } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import {
  LeagueDetailLayout,
  type LeagueMember,
} from '@/components/layouts/LeagueDetailLayout';
import type { CompetitionData } from '@/components/composites/CompetitionCard';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const LEAGUE: CompetitionData = {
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
};

const MEMBERS: LeagueMember[] = [
  { rank: 1, username: 'andreas', pnlPercent: 8.2, isCurrentUser: true },
  { rank: 2, username: 'nikos_t', pnlPercent: 6.5 },
  { rank: 3, username: 'maria_k', pnlPercent: 4.1 },
  { rank: 4, username: 'dimitris', pnlPercent: 2.8 },
  { rank: 5, username: 'eleni_p', pnlPercent: 1.2 },
  { rank: 6, username: 'kostas', pnlPercent: -0.5 },
  { rank: 7, username: 'sofia_m', pnlPercent: -2.1 },
  { rank: 8, username: 'giorgos', pnlPercent: -3.4 },
];

const INVITE_CODE = 'OFFICE-TRADE-2026';

// ── Screen ──────────────────────────────────────────────────────────────────

export default function LeagueDetailScreen() {
  const router = useRouter();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleInvite = useCallback(() => {
    Clipboard.setStringAsync('OFFICE-TRADE-2026');
    Alert.alert('Invite Code Copied', 'Share code: OFFICE-TRADE-2026');
  }, []);

  const handleLeave = useCallback(() => {
    Alert.alert('Leave League', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Leave', style: 'destructive', onPress: () => router.back() },
    ]);
  }, [router]);

  return (
    <TabErrorBoundary tabName="League Detail">
      <View style={styles.root} accessibilityLabel="League Detail screen" accessibilityRole="none">
        <LeagueDetailLayout
          league={LEAGUE}
          members={MEMBERS}
          inviteCode={INVITE_CODE}
          onBack={handleBack}
          onInvite={handleInvite}
          onLeave={handleLeave}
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
