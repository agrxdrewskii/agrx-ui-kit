// src/components/layouts/OnboardingModuleLayout.tsx
// Tier 2 Layout — Onboarding intro screen for Learn & Earn

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge, GradientButton } from '../primitives';
import type { LearnModule } from '../composites/ModuleListItem';

// ── Types ────────────────────────────────────────────────────────────────────
export interface OnboardingModuleLayoutProps {
  firstModule?: LearnModule;
  onStartLearning?: () => void;
  onSkip?: () => void;
}

// ── Step data ────────────────────────────────────────────────────────────────
const STEPS = [
  { icon: 'book-outline' as keyof typeof Ionicons.glyphMap, label: 'Read short lessons' },
  { icon: 'help-circle-outline' as keyof typeof Ionicons.glyphMap, label: 'Take quick quizzes' },
  { icon: 'cash-outline' as keyof typeof Ionicons.glyphMap, label: 'Earn trading credits' },
] as const;

// ── Component ────────────────────────────────────────────────────────────────
function OnboardingModuleLayoutComponent({
  firstModule,
  onStartLearning,
  onSkip,
}: OnboardingModuleLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleStart = useCallback(() => {
    onStartLearning?.();
  }, [onStartLearning]);

  const handleSkip = useCallback(() => {
    onSkip?.();
  }, [onSkip]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={[styles.heroIcon, { backgroundColor: theme.colors.accentTint }]}>
            <Ionicons name="school" size={56} color={theme.colors.accent} />
          </View>
          <Text variant="title1" style={styles.heroTitle}>
            Learn & Earn
          </Text>
          <Text variant="body" style={styles.heroSubtitle}>
            Learn. Quiz. Earn.
          </Text>
        </View>

        {/* How It Works */}
        <GlassCard style={styles.stepsCard}>
          <Text variant="headline" style={styles.stepsTitle}>
            How it Works
          </Text>
          <View style={styles.stepsList}>
            {STEPS.map((step, index) => (
              <View key={step.icon} style={styles.stepRow}>
                <View style={[styles.stepNumber, { backgroundColor: theme.colors.accentTint }]}>
                  <Text variant="headline" style={styles.stepNumberText}>
                    {index + 1}
                  </Text>
                </View>
                <Ionicons name={step.icon} size={22} color={theme.colors.accent} />
                <Text variant="body" style={styles.stepLabel}>
                  {step.label}
                </Text>
              </View>
            ))}
          </View>
        </GlassCard>

        {/* First module preview */}
        {firstModule && (
          <GlassCard style={styles.previewCard}>
            <Text variant="caption1" style={styles.previewLabel}>
              Start with
            </Text>
            <View style={styles.previewRow}>
              <View style={[styles.previewIcon, { backgroundColor: theme.colors.accentTint }]}>
                <Ionicons
                  name={firstModule.icon as keyof typeof Ionicons.glyphMap}
                  size={22}
                  color={theme.colors.accent}
                />
              </View>
              <View style={styles.previewInfo}>
                <Text variant="headline" style={styles.previewTitle}>
                  {firstModule.title}
                </Text>
                <Text variant="caption1" style={styles.previewDesc} numberOfLines={1}>
                  {firstModule.description}
                </Text>
              </View>
              <Badge variant="accent" mono>{`€${firstModule.reward}`}</Badge>
            </View>
          </GlassCard>
        )}

        {/* Buttons */}
        <View style={styles.buttons}>
          <GradientButton onPress={handleStart}>
            Start Learning
          </GradientButton>

          <Pressable
            onPress={handleSkip}
            style={styles.skipButton}
            accessibilityLabel="Skip for now"
            accessibilityRole="button"
          >
            <Text variant="headline" style={styles.skipButtonText}>
              Skip for Now
            </Text>
          </Pressable>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: insets.bottom + theme.spacing.p6 }} />
      </ScrollView>
    </View>
  );
}

OnboardingModuleLayoutComponent.displayName = 'OnboardingModuleLayout';

export const OnboardingModuleLayout = memo(OnboardingModuleLayoutComponent);

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p5,
  },
  hero: {
    alignItems: 'center',
    paddingTop: theme.spacing.p8,
    gap: theme.spacing.p3,
  },
  heroIcon: {
    width: 96,
    height: 96,
    borderRadius: theme.radii.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.p2,
  },
  heroTitle: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  heroSubtitle: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  stepsCard: {
    gap: theme.spacing.p4,
  },
  stepsTitle: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  stepsList: {
    gap: theme.spacing.p3,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: theme.radii.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accent,
  },
  stepLabel: {
    color: theme.colors.label,
    flex: 1,
  },
  previewCard: {
    gap: theme.spacing.p3,
  },
  previewLabel: {
    color: theme.colors.tertiaryLabel,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  previewIcon: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  previewInfo: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  previewTitle: {
    color: theme.colors.label,
  },
  previewDesc: {
    color: theme.colors.secondaryLabel,
  },
  buttons: {
    gap: theme.spacing.p3,
    marginTop: theme.spacing.p2,
  },
  startButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p4,
    alignItems: 'center',
  },
  startButtonText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
  skipButton: {
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
  },
  skipButtonText: {
    color: theme.colors.secondaryLabel,
  },
}));
