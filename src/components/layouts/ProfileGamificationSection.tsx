// src/components/layouts/ProfileGamificationSection.tsx
// Tier 2 Layout — Profile gamification section: XP, streak, achievements, challenge

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';
import { XPProgressBar } from '../composites/XPProgressBar';
import { StreakCounter } from '../composites/StreakCounter';
import {
  AchievementBadge,
  type Achievement,
} from '../composites/AchievementBadge';

const keyExtractorAchievement = (item: Achievement) => item.id;
import {
  ChallengeCard,
  type Challenge,
} from '../composites/ChallengeCard';

export interface ProfileGamificationSectionProps {
  level: number;
  currentXP: number;
  nextLevelXP: number;
  totalXP: number;
  streak: number;
  bestStreak?: number;
  achievements: Achievement[];
  dailyChallenge?: Challenge;
  onClaimChallenge?: () => void;
  style?: ViewStyle;
}

function ProfileGamificationSectionComponent({
  level,
  currentXP,
  nextLevelXP,
  totalXP,
  streak,
  bestStreak,
  achievements,
  dailyChallenge,
  onClaimChallenge,
  style,
}: ProfileGamificationSectionProps): React.JSX.Element {
  const handleClaim = useCallback(() => {
    onClaimChallenge?.();
  }, [onClaimChallenge]);

  const renderAchievement = useCallback(
    ({ item }: { item: Achievement }) => (
      <AchievementBadge achievement={item} />
    ),
    [],
  );

  return (
    <View style={[styles.container, style]}>
      {/* XP Progress */}
      <XPProgressBar
        level={level}
        currentXP={currentXP}
        nextLevelXP={nextLevelXP}
        totalXP={totalXP}
      />

      {/* Streak */}
      <StreakCounter streak={streak} bestStreak={bestStreak} />

      {/* Achievements */}
      <View style={styles.section}>
        <Text variant="title3" style={styles.sectionTitle}>
          Achievements
        </Text>
        <FlashList
          data={achievements}
          horizontal

          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.badgeRow}
          renderItem={renderAchievement}
          keyExtractor={keyExtractorAchievement}
        />
      </View>

      {/* Daily Challenge */}
      {dailyChallenge && (
        <ChallengeCard
          challenge={dailyChallenge}
          onClaim={onClaimChallenge ? handleClaim : undefined}
        />
      )}
    </View>
  );
}

ProfileGamificationSectionComponent.displayName =
  'ProfileGamificationSection';

export const ProfileGamificationSection = memo(
  ProfileGamificationSectionComponent,
);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p4,
  },
  section: {
    gap: theme.spacing.p3,
  },
  sectionTitle: {
    ...theme.typography.title3Bold,
    color: theme.colors.headingSecondary,
  },
  badgeRow: {
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
  },
}));
