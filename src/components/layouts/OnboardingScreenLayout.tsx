// src/components/layouts/OnboardingScreenLayout.tsx
// Tier 2 Layout - Onboarding screen layout with guided setup

import React, { memo, useCallback } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, GradientButton } from '../primitives';

export type AccountType = 'demo' | 'live';
export type InterfaceMode = 'simple' | 'advanced';

export interface OnboardingScreenLayoutProps {
  accountType: AccountType;
  onAccountTypeChange: (type: AccountType) => void;
  interfaceMode: InterfaceMode;
  onInterfaceModeChange: (mode: InterfaceMode) => void;
  onComplete?: () => void;
  onBack?: () => void;
}

function OnboardingScreenLayoutComponent({
  accountType,
  onAccountTypeChange,
  interfaceMode,
  onInterfaceModeChange,
  onComplete,
  onBack,
}: OnboardingScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleSelectDemo = useCallback(() => {
    onAccountTypeChange('demo');
  }, [onAccountTypeChange]);

  const handleSelectLive = useCallback(() => {
    onAccountTypeChange('live');
  }, [onAccountTypeChange]);

  const handleSelectSimple = useCallback(() => {
    onInterfaceModeChange('simple');
  }, [onInterfaceModeChange]);

  const handleSelectAdvanced = useCallback(() => {
    onInterfaceModeChange('advanced');
  }, [onInterfaceModeChange]);

  const handleComplete = useCallback(() => {
    onComplete?.();
  }, [onComplete]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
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

        {/* Welcome Header */}
        <View style={styles.welcomeHeader}>
          <Ionicons
            name="rocket-outline"
            size={48}
            color={theme.colors.accent}
          />
          <Text variant="largeTitle" style={styles.welcomeTitle}>
            Welcome to AGRX
          </Text>
          <Text variant="body" style={styles.welcomeSubtitle}>
            Let's set up your trading experience
          </Text>
        </View>

        {/* Account Type Card */}
        <GlassCard style={styles.sectionCard}>
          <Text variant="headline" style={styles.sectionTitle}>
            Choose Account Type
          </Text>

          <Pressable
            onPress={handleSelectDemo}
            style={[
              styles.optionRow,
              accountType === 'demo' && {
                borderColor: theme.colors.accent,
                borderWidth: 1,
              },
            ]}
            accessibilityLabel="Demo account - Practice with 100K virtual euros"
            accessibilityRole="button"
            accessibilityState={{ selected: accountType === 'demo' }}
          >
            <Ionicons
              name="play-outline"
              size={24}
              color={
                accountType === 'demo'
                  ? theme.colors.accent
                  : theme.colors.secondaryLabel
              }
            />
            <View style={styles.optionTextContainer}>
              <Text variant="callout" style={styles.optionLabel}>
                Demo
              </Text>
              <Text variant="caption1" style={styles.optionDescription}>
                Practice with €100K virtual
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={handleSelectLive}
            style={[
              styles.optionRow,
              accountType === 'live' && {
                borderColor: theme.colors.accent,
                borderWidth: 1,
              },
            ]}
            accessibilityLabel="Live account - Trade with real money"
            accessibilityRole="button"
            accessibilityState={{ selected: accountType === 'live' }}
          >
            <Ionicons
              name="wallet-outline"
              size={24}
              color={
                accountType === 'live'
                  ? theme.colors.accent
                  : theme.colors.secondaryLabel
              }
            />
            <View style={styles.optionTextContainer}>
              <Text variant="callout" style={styles.optionLabel}>
                Live
              </Text>
              <Text variant="caption1" style={styles.optionDescription}>
                Trade with real money
              </Text>
            </View>
          </Pressable>
        </GlassCard>

        {/* Interface Mode Card */}
        <GlassCard style={styles.sectionCard}>
          <Text variant="headline" style={styles.sectionTitle}>
            Trading Interface
          </Text>

          <Pressable
            onPress={handleSelectSimple}
            style={[
              styles.optionRow,
              interfaceMode === 'simple' && {
                borderColor: theme.colors.accent,
                borderWidth: 1,
              },
            ]}
            accessibilityLabel="Simple mode - Perfect for beginners"
            accessibilityRole="button"
            accessibilityState={{ selected: interfaceMode === 'simple' }}
          >
            <Ionicons
              name="bulb-outline"
              size={24}
              color={
                interfaceMode === 'simple'
                  ? theme.colors.accent
                  : theme.colors.secondaryLabel
              }
            />
            <View style={styles.optionTextContainer}>
              <Text variant="callout" style={styles.optionLabel}>
                Simple
              </Text>
              <Text variant="caption1" style={styles.optionDescription}>
                Perfect for beginners
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={handleSelectAdvanced}
            style={[
              styles.optionRow,
              interfaceMode === 'advanced' && {
                borderColor: theme.colors.accent,
                borderWidth: 1,
              },
            ]}
            accessibilityLabel="Advanced mode - Full professional tools"
            accessibilityRole="button"
            accessibilityState={{ selected: interfaceMode === 'advanced' }}
          >
            <Ionicons
              name="code-outline"
              size={24}
              color={
                interfaceMode === 'advanced'
                  ? theme.colors.accent
                  : theme.colors.secondaryLabel
              }
            />
            <View style={styles.optionTextContainer}>
              <Text variant="callout" style={styles.optionLabel}>
                Advanced
              </Text>
              <Text variant="caption1" style={styles.optionDescription}>
                Full professional tools
              </Text>
            </View>
          </Pressable>
        </GlassCard>
      </ScrollView>

      {/* Fixed bottom: Start Trading */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <GradientButton onPress={handleComplete}>
          Start Trading
        </GradientButton>
      </View>
    </View>
  );
}

OnboardingScreenLayoutComponent.displayName = 'OnboardingScreenLayout';
export const OnboardingScreenLayout = memo(OnboardingScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p4,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  welcomeHeader: {
    alignItems: 'center',
    paddingVertical: theme.spacing.p8,
    gap: theme.spacing.p2,
  },
  welcomeTitle: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  sectionCard: {
    marginBottom: theme.spacing.p4,
    gap: theme.spacing.p3,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.secondaryBackground,
    borderWidth: 0.5,
    borderColor: 'transparent',
  },
  optionTextContainer: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  optionLabel: {
    color: theme.colors.label,
  },
  optionDescription: {
    color: theme.colors.secondaryLabel,
  },
  bottomBar: {
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
  },
  completeButton: {
    backgroundColor: theme.colors.accent,
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completeButtonText: {
    color: theme.colors.accentButtonText,
  },
}));
