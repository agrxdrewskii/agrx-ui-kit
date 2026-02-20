// src/components/layouts/SingleFieldLayout.tsx
// Tier 2 Layout - Single field per screen layout for registration

import React, { memo, useCallback } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

export interface SingleFieldLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
  onNext: () => void;
  canGoNext: boolean;
  onNextLabel?: string;
}

function SingleFieldLayoutComponent({
  children,
  title,
  subtitle,
  currentStep,
  totalSteps,
  onBack,
  onNext,
  canGoNext,
  onNextLabel = 'Next',
}: SingleFieldLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleNext = useCallback(() => {
    if (canGoNext) onNext();
  }, [canGoNext, onNext]);

  const progressWidth = `${(currentStep / totalSteps) * 100}%`;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header: back button + progress bar */}
      <View style={styles.header}>
        {onBack ? (
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color={theme.colors.label}
            />
          </Pressable>
        ) : (
          <View style={styles.backPlaceholder} />
        )}

        <View style={styles.progressBarContainer}>
          <View style={styles.progressBarTrack}>
            <View
              style={[
                styles.progressBarFill,
                { width: progressWidth as `${number}%` },
              ]}
            />
          </View>
          <Text variant="caption1" style={styles.stepText}>
            Step {currentStep} of {totalSteps}
          </Text>
        </View>

        {/* Spacer to balance the header */}
        <View style={styles.backPlaceholder} />
      </View>

      {/* Center: title + subtitle + children */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeIn.duration(200).delay(100)} style={styles.centerContent}>
          <Text variant="largeTitle" style={styles.title}>
            {title}
          </Text>
          <Text variant="body" style={styles.subtitle}>
            {subtitle}
          </Text>
          <View style={styles.childrenSlot}>{children}</View>
        </Animated.View>
      </ScrollView>

      {/* Fixed bottom: Next button */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, theme.spacing.p4) }]}>
        <Pressable
          onPress={handleNext}
          style={[
            styles.nextButton,
            { opacity: canGoNext ? 1 : 0.4 },
          ]}
          disabled={!canGoNext}
          accessibilityLabel={onNextLabel}
          accessibilityRole="button"
          accessibilityState={{ disabled: !canGoNext }}
        >
          <Text variant="callout" style={styles.nextButtonText}>
            {onNextLabel}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

SingleFieldLayoutComponent.displayName = 'SingleFieldLayout';
export const SingleFieldLayout = memo(SingleFieldLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    gap: theme.spacing.p3,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  backPlaceholder: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
  },
  progressBarContainer: {
    flex: 1,
    alignItems: 'center',
  },
  progressBarTrack: {
    height: 4,
    width: '100%',
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.sm,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.sm,
  },
  stepText: {
    marginTop: theme.spacing.p1,
    color: theme.colors.secondaryLabel,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.p4,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    gap: theme.spacing.p3,
  },
  title: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  subtitle: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  childrenSlot: {
    marginTop: theme.spacing.p4,
  },
  bottomBar: {
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
  },
  nextButton: {
    backgroundColor: theme.colors.accent,
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: theme.colors.accentButtonText,
  },
}));
