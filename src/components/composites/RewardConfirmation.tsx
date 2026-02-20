// src/components/composites/RewardConfirmation.tsx
// Tier 1 Composite — Reward celebration modal for Learn & Earn

import React, { memo, useCallback } from 'react';
import { View, Modal, Pressable } from 'react-native';
import Animated, { FadeIn, FadeOut, Easing } from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ────────────────────────────────────────────────────────────────────
export interface RewardConfirmationProps {
  visible: boolean;
  reward: number;
  moduleName: string;
  onContinue: () => void;
}

// ── Component ────────────────────────────────────────────────────────────────
function RewardConfirmationComponent({
  visible,
  reward,
  moduleName,
  onContinue,
}: RewardConfirmationProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleContinue = useCallback(() => {
    onContinue();
  }, [onContinue]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleContinue}
    >
      <Animated.View
        entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
        exiting={FadeOut.duration(200).easing(Easing.out(Easing.cubic))}
        style={styles.overlay}
      >
        <GlassCard variant="elevated" style={styles.card}>
          {/* Checkmark circle */}
          <View style={styles.iconContainer}>
            <View style={[styles.checkCircle, { backgroundColor: theme.colors.gainSoft }]}>
              <Ionicons
                name="checkmark-circle"
                size={56}
                color={theme.colors.gain}
              />
            </View>
          </View>

          {/* Headline */}
          <Text variant="title2" style={styles.headline}>
            Congratulations!
          </Text>

          {/* Body */}
          <Text variant="body" style={styles.bodyText}>
            You completed {moduleName}
          </Text>

          {/* Reward amount */}
          <Text variant="largeTitle" style={styles.rewardAmount}>
            €{reward}
          </Text>
          <Text variant="caption1" style={styles.rewardCaption}>
            credited to your account
          </Text>

          {/* Continue button */}
          <Pressable
            onPress={handleContinue}
            style={styles.continueButton}
            accessibilityLabel="Continue learning"
            accessibilityRole="button"
          >
            <Text variant="headline" style={styles.continueText}>
              Continue Learning
            </Text>
          </Pressable>
        </GlassCard>
      </Animated.View>
    </Modal>
  );
}

RewardConfirmationComponent.displayName = 'RewardConfirmation';

export const RewardConfirmation = memo(RewardConfirmationComponent);

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  overlay: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.p6,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p8,
    paddingHorizontal: theme.spacing.p6,
  },
  iconContainer: {
    marginBottom: theme.spacing.p2,
  },
  checkCircle: {
    width: 88,
    height: 88,
    borderRadius: theme.radii.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headline: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  bodyText: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  rewardAmount: {
    color: theme.colors.accent,
    textAlign: 'center',
    marginTop: theme.spacing.p2,
  },
  rewardCaption: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p6,
    alignItems: 'center',
    alignSelf: 'stretch',
    marginTop: theme.spacing.p4,
  },
  continueText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
}));
