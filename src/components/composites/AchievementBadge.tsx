// src/components/composites/AchievementBadge.tsx
// Tier 1 Composite — Achievement badge tile with lock state

import React, { memo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface AchievementBadgeProps {
  achievement: Achievement;
  onPress?: () => void;
  style?: ViewStyle;
}

function AchievementBadgeComponent({
  achievement,
  onPress,
  style,
}: AchievementBadgeProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const content = (
    <View style={[styles.tile, style]}>
      <View
        style={[
          styles.iconCircle,
          achievement.unlocked
            ? styles.iconCircleUnlocked
            : styles.iconCircleLocked,
        ]}
      >
        <Ionicons
          name={
            achievement.unlocked
              ? (achievement.icon as keyof typeof Ionicons.glyphMap)
              : 'lock-closed'
          }
          size={26}
          color={
            achievement.unlocked
              ? theme.colors.accent
              : theme.colors.tertiaryLabel
          }
        />
      </View>

      <Text
        variant="caption1"
        style={achievement.unlocked ? styles.name : styles.nameLocked}
        numberOfLines={2}
      >
        {achievement.name}
      </Text>

      {achievement.unlocked && achievement.unlockedAt && (
        <Text variant="caption2" style={styles.dateText}>
          {new Date(achievement.unlockedAt).toLocaleDateString()}
        </Text>
      )}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityLabel={`Achievement: ${achievement.name}${achievement.unlocked ? ', unlocked' : ', locked'}`}
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

AchievementBadgeComponent.displayName = 'AchievementBadge';

export const AchievementBadge = memo(AchievementBadgeComponent);

const styles = StyleSheet.create((theme) => ({
  tile: {
    alignItems: 'center',
    width: 88,
    gap: theme.spacing.p1,
  },
  iconCircle: {
    width: theme.sizes.avatarLg,
    height: theme.sizes.avatarLg,
    borderRadius: theme.radii.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircleUnlocked: {
    backgroundColor: theme.colors.accentTint,
  },
  iconCircleLocked: {
    backgroundColor: theme.colors.tertiaryBackground,
    opacity: 0.6,
  },
  name: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.label,
    textAlign: 'center',
  },
  nameLocked: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
  dateText: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
}));
