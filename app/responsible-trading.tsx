// app/responsible-trading.tsx
// Feature 15 — Responsible Trading screen with mock data

import React, { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { ResponsibleTradingSettingsLayout } from '@/components/layouts/ResponsibleTradingSettingsLayout';
import type { LossLimits } from '@/components/composites/LossLimitSetting';
import type { BreakDuration } from '@/components/composites/TakeABreakModal';
import type { NudgeData } from '@/components/composites/EducationalNudge';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const INITIAL_LIMITS: LossLimits = {
  daily: { limit: 500, used: 180, enabled: true },
  weekly: { limit: 2000, used: 720, enabled: true },
  monthly: { limit: 5000, used: 1250, enabled: true },
};

const MOCK_NUDGES: NudgeData[] = [
  {
    id: 'nudge-concentration',
    title: 'High Concentration Risk',
    message:
      'Your OPAP position represents 28% of your portfolio. Consider reducing to under 20%.',
    learnMoreUrl: 'https://learn.agrx.app/diversification',
  },
  {
    id: 'nudge-options-risk',
    title: 'Options Risk Awareness',
    message:
      "You've been trading options frequently. Make sure you understand time decay and implied volatility.",
    learnMoreUrl: 'https://learn.agrx.app/options-risk',
  },
];

// ── Screen ──────────────────────────────────────────────────────────────────

export default function ResponsibleTradingScreen() {
  const router = useRouter();
  const [limits, setLimits] = useState<LossLimits>(INITIAL_LIMITS);
  const [nudges, setNudges] = useState<NudgeData[]>(MOCK_NUDGES);

  const handleLimitChange = useCallback(
    (period: 'daily' | 'weekly' | 'monthly', value: number) => {
      setLimits((prev) => ({
        ...prev,
        [period]: { ...prev[period], limit: value },
      }));
    },
    [],
  );

  const handleToggle = useCallback(
    (period: 'daily' | 'weekly' | 'monthly', enabled: boolean) => {
      setLimits((prev) => ({
        ...prev,
        [period]: { ...prev[period], enabled },
      }));
    },
    [],
  );

  const handleTakeBreak = useCallback((duration: BreakDuration) => {
    Alert.alert('Break Activated', 'Trading is paused for ' + duration);
  }, []);

  const handleDismissNudge = useCallback((id: string) => {
    setNudges((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const handleLearnMore = useCallback((_id: string) => {
    Alert.alert('Learn More', 'Opening educational content...');
  }, []);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Responsible Trading">
      <View style={styles.root} accessibilityLabel="Responsible Trading screen" accessibilityRole="none">
      <ResponsibleTradingSettingsLayout
        limits={limits}
        diversificationScore={68}
        riskLevel="medium"
        topHoldingPercent={28}
        assetClasses={4}
        nudges={nudges}
        onLimitChange={handleLimitChange}
        onToggle={handleToggle}
        onTakeBreak={handleTakeBreak}
        onDismissNudge={handleDismissNudge}
        onLearnMore={handleLearnMore}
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
