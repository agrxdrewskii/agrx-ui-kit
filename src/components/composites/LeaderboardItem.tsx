// src/components/composites/LeaderboardItem.tsx
// Tier 1 Composite - Leader card in copy trading leaderboard

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';
import { SparklineChart } from '../charts/composites/SparklineChart';
import type { TimeSeriesPoint } from '../charts/core/chartTypes';

export interface LeaderData {
  id: string;
  username: string;
  avatarUrl?: string;
  bio?: string;
  riskScore: number;
  return30d: number;
  return90d?: number;
  returnAllTime?: number;
  followers: number;
  copiers: number;
  totalTrades: number;
  /** 30-day performance sparkline data */
  sparkline?: TimeSeriesPoint[];
}

export interface LeaderboardItemProps {
  leader: LeaderData;
  onPress?: (id: string) => void;
}

function LeaderboardItemComponent({ leader, onPress }: LeaderboardItemProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(leader.id);
  }, [onPress, leader.id]);

  const riskInfo = useMemo(() => {
    if (leader.riskScore <= 3) return { variant: 'gain' as const, label: 'Low' };
    if (leader.riskScore <= 6) return { variant: 'warn' as const, label: 'Med' };
    return { variant: 'loss' as const, label: 'High' };
  }, [leader.riskScore]);

  const returnDisplay = useMemo(() => {
    const val = leader.return30d;
    const formatted = Math.abs(val).toFixed(1);
    return val >= 0 ? `+${formatted}%` : `-${formatted}%`;
  }, [leader.return30d]);

  const returnColor = leader.return30d >= 0 ? theme.colors.gain : theme.colors.loss;

  const avatarInitial = leader.username.charAt(0).toUpperCase();

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`View ${leader.username} profile`}
      accessibilityRole="button"
    >
      <GlassCard style={styles.card}>
        <View style={styles.row}>
          {/* Avatar */}
          <View style={[styles.avatar, { backgroundColor: theme.colors.accentTint }]}>
            <Text variant="headline" style={{ color: theme.colors.accent }}>
              {avatarInitial}
            </Text>
          </View>

          {/* Username + followers */}
          <View style={styles.info}>
            <Text variant="headline" style={styles.username}>
              {leader.username}
            </Text>
            <Text variant="caption2" style={styles.followers}>
              {leader.followers.toLocaleString()} followers
            </Text>
          </View>

          {/* 30d Sparkline */}
          {leader.sparkline && leader.sparkline.length > 1 && (
            <View style={styles.sparklineContainer}>
              <SparklineChart
                data={leader.sparkline}
                height={28}
                strokeWidth={1.5}
              />
            </View>
          )}

          {/* Return */}
          <View style={styles.returnCol}>
            <Text variant="title3Bold" style={{ color: returnColor, fontFamily: theme.fontFamily.mono }}>
              {returnDisplay}
            </Text>
            <Text variant="caption2" style={styles.returnLabel}>
              30d
            </Text>
          </View>

          {/* Risk Badge */}
          <Badge variant={riskInfo.variant}>
            {riskInfo.label}
          </Badge>
        </View>
      </GlassCard>
    </Pressable>
  );
}

LeaderboardItemComponent.displayName = 'LeaderboardItem';

export default memo(LeaderboardItemComponent);
export { LeaderboardItemComponent as LeaderboardItem };

const styles = StyleSheet.create((theme) => ({
  card: {
    marginBottom: theme.spacing.p2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  username: {
    color: theme.colors.label,
  },
  followers: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  sparklineContainer: {
    width: theme.sizes.sparklineWidth,
  },
  returnCol: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  returnLabel: {
    color: theme.colors.tertiaryLabel,
  },
}));
