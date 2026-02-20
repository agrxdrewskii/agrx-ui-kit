// src/components/layouts/ReferralProgramScreenLayout.tsx
// Tier 2 Layout — Full referral program screen

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';
import { ReferralCodeDisplay } from '../composites/ReferralCodeDisplay';
import { ReferralHistoryList } from '../composites/ReferralHistoryList';
import type { ReferralStats } from '../composites/ReferralCodeDisplay';
import type { ReferralEntry } from '../composites/ReferralHistoryList';

// ── Types ───────────────────────────────────────────────────────────────────

export interface ReferralProgramScreenLayoutProps {
  stats: ReferralStats;
  entries: ReferralEntry[];
  onShare?: () => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Step Data ───────────────────────────────────────────────────────────────

interface HowItWorksStep {
  icon: 'share-outline' | 'person-add-outline' | 'gift-outline';
  title: string;
  description: string;
}

const STEPS: HowItWorksStep[] = [
  {
    icon: 'share-outline',
    title: 'Share your code',
    description: 'Send your unique referral code to friends via any channel',
  },
  {
    icon: 'person-add-outline',
    title: 'Friend signs up & deposits €5+',
    description: 'Your friend creates an AGRX account and makes a qualifying deposit',
  },
  {
    icon: 'gift-outline',
    title: 'You both get €10 credit',
    description: 'Once verified, you both receive €10 trading credit',
  },
];

// ── Component ───────────────────────────────────────────────────────────────

function ReferralProgramScreenLayoutComponent({
  stats,
  entries,
  onShare,
  onBack,
  style,
}: ReferralProgramScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleShare = useCallback(() => {
    onShare?.();
  }, [onShare]);

  return (
    <ScrollView
      style={[styles.root, style]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + theme.spacing.p4, paddingBottom: insets.bottom + theme.spacing.p6 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        {onBack && (
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
          </Pressable>
        )}
        <Text variant="title1" style={styles.title}>
          Refer & Earn
        </Text>
        <Badge variant="gain" mono>€10 each</Badge>
      </View>

      {/* Referral Code Display */}
      <ReferralCodeDisplay stats={stats} onShare={handleShare} />

      {/* How It Works */}
      <GlassCard>
        <View style={styles.howItWorksInner}>
          <Text variant="headline" style={styles.sectionTitle}>
            How It Works
          </Text>
          {STEPS.map((step, index) => (
            <View key={step.icon} style={styles.stepRow}>
              <View style={styles.stepIconCircle}>
                <View style={styles.stepIconTint} />
                <Text variant="title3" style={styles.stepNumber}>
                  {index + 1}
                </Text>
              </View>
              <View style={styles.stepContent}>
                <View style={styles.stepTitleRow}>
                  <Ionicons name={step.icon} size={16} color={theme.colors.accent} />
                  <Text variant="headline" style={styles.stepTitle}>
                    {step.title}
                  </Text>
                </View>
                <Text variant="caption1" style={styles.stepDescription}>
                  {step.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </GlassCard>

      {/* Referral History */}
      <ReferralHistoryList entries={entries} />
    </ScrollView>
  );
}

ReferralProgramScreenLayoutComponent.displayName = 'ReferralProgramScreenLayout';

export const ReferralProgramScreenLayout = memo(ReferralProgramScreenLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p5,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: theme.colors.label,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  howItWorksInner: {
    gap: theme.spacing.p4,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
  },
  stepRow: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
  },
  stepIconCircle: {
    width: 36,
    height: 36,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
  },
  stepIconTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.accent,
    opacity: 0.12,
  },
  stepNumber: {
    color: theme.colors.accent,
    fontFamily: theme.fontFamily.bold,
  },
  stepContent: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  stepTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  stepTitle: {
    color: theme.colors.label,
  },
  stepDescription: {
    color: theme.colors.secondaryLabel,
    lineHeight: 18,
  },
}));
