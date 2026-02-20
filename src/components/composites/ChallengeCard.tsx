// src/components/composites/ChallengeCard.tsx
// Tier 1 Composite — Daily trading challenge card with progress bar

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  reward: number;
  progress: number;
  target: number;
  isCompleted: boolean;
  expiresAt: string;
}

export interface ChallengeCardProps {
  challenge: Challenge;
  onClaim?: () => void;
  style?: ViewStyle;
}

function ChallengeCardComponent({
  challenge,
  onClaim,
  style,
}: ChallengeCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleClaim = useCallback(() => {
    onClaim?.();
  }, [onClaim]);

  const progressRatio = useMemo(
    () => Math.min(challenge.progress / challenge.target, 1),
    [challenge.progress, challenge.target],
  );

  const progressPercent = useMemo(
    () => Math.round(progressRatio * 100),
    [progressRatio],
  );

  const hoursRemaining = useMemo(() => {
    const diff = new Date(challenge.expiresAt).getTime() - Date.now();
    return Math.max(0, Math.round(diff / (1000 * 60 * 60)));
  }, [challenge.expiresAt]);

  const isClaimed = challenge.isCompleted && !onClaim;

  return (
    <GlassCard style={[styles.card, style]}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="headline" style={styles.sectionLabel}>
          Daily Challenge
        </Text>
        <Badge variant="accent" mono>{`\u20AC${challenge.reward}`}</Badge>
      </View>

      {/* Title + description */}
      <Text variant="title3" style={styles.title}>
        {challenge.title}
      </Text>
      <Text variant="caption1" style={styles.description}>
        {challenge.description}
      </Text>

      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${progressPercent}%` as `${number}%` },
            ]}
          />
        </View>
        <Text variant="caption2" style={styles.progressText}>
          {progressPercent}%
        </Text>
      </View>

      {/* Action area */}
      {challenge.isCompleted && !isClaimed && onClaim && (
        <Pressable
          onPress={handleClaim}
          style={styles.claimButton}
          accessibilityLabel="Claim challenge reward"
          accessibilityRole="button"
        >
          <Text variant="headline" style={styles.claimText}>
            Claim Reward
          </Text>
        </Pressable>
      )}

      {isClaimed && (
        <View style={styles.completedRow}>
          <Ionicons
            name="checkmark-circle"
            size={18}
            color={theme.colors.gain}
          />
          <Text variant="caption1" style={styles.completedText}>
            Completed
          </Text>
        </View>
      )}

      {/* Expiry */}
      <Text variant="caption2" style={styles.expiryText}>
        Expires in {hoursRemaining} hour{hoursRemaining !== 1 ? 's' : ''}
      </Text>
    </GlassCard>
  );
}

ChallengeCardComponent.displayName = 'ChallengeCard';

export const ChallengeCard = memo(ChallengeCardComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionLabel: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  title: {
    color: theme.colors.label,
  },
  description: {
    color: theme.colors.secondaryLabel,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.full,
  },
  progressText: {
    color: theme.colors.secondaryLabel,
    ...theme.typography.caption2SemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  claimButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
  },
  claimText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
  completedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  completedText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.gain,
  },
  expiryText: {
    color: theme.colors.tertiaryLabel,
  },
}));
