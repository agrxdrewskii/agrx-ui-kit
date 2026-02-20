// app/referral.tsx
// Feature 14 — Referral Program screen with mock data

import React, { useCallback } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { ReferralProgramScreenLayout } from '@/components/layouts/ReferralProgramScreenLayout';
import type { ReferralStats } from '@/components/composites/ReferralCodeDisplay';
import type { ReferralEntry } from '@/components/composites/ReferralHistoryList';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_STATS: ReferralStats = {
  code: 'AGRX-ANDREAS42',
  link: 'https://agrx.app/r/AGRX-ANDREAS42',
  successfulReferrals: 7,
  totalEarnings: 70,
};

const MOCK_ENTRIES: ReferralEntry[] = [
  {
    id: 'r1',
    username: 'maria_k',
    signupDate: 'Jan 15, 2026',
    status: 'credited',
    depositDate: 'Jan 17, 2026',
    creditEarned: 10,
  },
  {
    id: 'r2',
    username: 'nikos_t',
    signupDate: 'Jan 22, 2026',
    status: 'credited',
    depositDate: 'Jan 24, 2026',
    creditEarned: 10,
  },
  {
    id: 'r3',
    username: 'eleni_p',
    signupDate: 'Feb 3, 2026',
    status: 'credited',
    depositDate: 'Feb 5, 2026',
    creditEarned: 10,
  },
  {
    id: 'r4',
    username: 'dimitris_v',
    signupDate: 'Feb 10, 2026',
    status: 'completed',
    depositDate: 'Feb 12, 2026',
  },
  {
    id: 'r5',
    username: 'sofia_m',
    signupDate: 'Feb 14, 2026',
    status: 'pending',
  },
];

// ── Screen ──────────────────────────────────────────────────────────────────

export default function ReferralScreen() {
  const router = useRouter();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleShare = useCallback(() => {
    Clipboard.setStringAsync('Join AGRX with my code AGRX-ANDREAS42! https://agrx.app/r/AGRX-ANDREAS42');
    Alert.alert('Copied!', 'Referral link copied to clipboard');
  }, []);

  return (
    <TabErrorBoundary tabName="Referral">
      <View style={styles.root} accessibilityLabel="Referral screen" accessibilityRole="none">
        <ReferralProgramScreenLayout
          stats={MOCK_STATS}
          entries={MOCK_ENTRIES}
          onShare={handleShare}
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
