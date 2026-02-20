// src/components/composites/LeaderboardRow.tsx
// Tier 1 Composite — Leaderboard row with rank medals and current-user highlight

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';

export interface LeaderboardRowEntry {
  rank: number;
  username: string;
  avatarUrl?: string;
  score: number;
  isCurrentUser?: boolean;
}

export interface LeaderboardRowProps {
  entry: LeaderboardRowEntry;
  scoreLabel?: string;
  onPress?: () => void;
  style?: ViewStyle;
}

function LeaderboardRowComponent({
  entry,
  scoreLabel = 'P&L %',
  onPress,
  style,
}: LeaderboardRowProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const rankDisplay = useMemo(() => {
    if (entry.rank === 1) return { text: '\uD83E\uDD47', color: theme.colors.warn };
    if (entry.rank === 2)
      return { text: '\uD83E\uDD48', color: theme.colors.secondaryLabel };
    if (entry.rank === 3) return { text: '\uD83E\uDD49', color: theme.colors.gain };
    return { text: `#${entry.rank}`, color: theme.colors.tertiaryLabel };
  }, [entry.rank, theme.colors]);

  const inner = (
    <GlassCard
      style={[
        styles.card,
        entry.isCurrentUser && {
          borderWidth: 1,
          borderColor: theme.colors.accent,
        },
        style,
      ]}
    >
      {/* Rank */}
      <View style={styles.rankContainer}>
        <Text
          variant="title3Bold"
          style={{ color: rankDisplay.color, fontFamily: theme.fontFamily.mono }}
        >
          {rankDisplay.text}
        </Text>
      </View>

      {/* Username */}
      <View style={styles.nameContainer}>
        <Text variant="headline" style={styles.username}>
          {entry.username}
        </Text>
        {entry.isCurrentUser && <Badge variant="accent">You</Badge>}
      </View>

      {/* Score */}
      <View style={styles.scoreContainer}>
        <Text variant="caption2" style={styles.scoreLabel}>
          {scoreLabel}
        </Text>
        <Text variant="title3" style={styles.scoreValue}>
          {entry.score.toLocaleString()}
        </Text>
      </View>
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`Rank ${entry.rank}, ${entry.username}, score ${entry.score}`}
        accessibilityRole="button"
      >
        {inner}
      </Pressable>
    );
  }

  return inner;
}

LeaderboardRowComponent.displayName = 'LeaderboardRow';

export const LeaderboardRow = memo(LeaderboardRowComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    marginBottom: theme.spacing.p2,
  },
  rankContainer: {
    width: 44,
    alignItems: 'center',
  },
  nameContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  username: {
    color: theme.colors.label,
  },
  scoreContainer: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  scoreLabel: {
    color: theme.colors.secondaryLabel,
  },
  scoreValue: {
    color: theme.colors.label,
    ...theme.typography.title3SemiBold,
    fontFamily: theme.fontFamily.mono,
  },
}));
