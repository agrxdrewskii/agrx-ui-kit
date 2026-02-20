// src/components/composites/CompetitionCard.tsx
// Tier 1 Composite — Competition browse card with mode/league badges

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';
import { CountdownTimer } from './CountdownTimer';

// ── Types ───────────────────────────────────────────────────────────────────

export type CompetitionMode = 'live' | 'demo';
export type CompetitionStatus = 'active' | 'upcoming' | 'ended';

export interface CompetitionData {
  id: string;
  title: string;
  description: string;
  mode: CompetitionMode;
  status: CompetitionStatus;
  startDate: string;
  endDate: string;
  prize: string;
  participants: number;
  isJoined: boolean;
  isLeague?: boolean;
  creatorUsername?: string;
}

export interface CompetitionCardProps {
  competition: CompetitionData;
  onPress?: (id: string) => void;
  onJoin?: (id: string) => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatDateRange(start: string, end: string): string {
  const fmt = (d: string) => {
    const date = new Date(d);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  return `${fmt(start)} – ${fmt(end)}`;
}

// ── Component ───────────────────────────────────────────────────────────────

function CompetitionCardComponent({
  competition,
  onPress,
  onJoin,
  style,
}: CompetitionCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(competition.id);
  }, [onPress, competition.id]);

  const handleJoin = useCallback(() => {
    onJoin?.(competition.id);
  }, [onJoin, competition.id]);

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`Competition: ${competition.title}`}
      accessibilityRole="button"
    >
      <GlassCard style={[styles.card, style]}>
        {/* Header: title + badges */}
        <View style={styles.header}>
          <Text variant="headline" style={styles.title} numberOfLines={1}>
            {competition.title}
          </Text>
          <View style={styles.badges}>
            <Badge variant={competition.mode === 'live' ? 'accent' : 'warn'}>
              {competition.mode === 'live' ? 'Live' : 'Demo'}
            </Badge>
            {competition.isLeague && <Badge variant="neutral">League</Badge>}
          </View>
        </View>

        {/* Description */}
        <Text variant="body" style={styles.description} numberOfLines={2}>
          {competition.description}
        </Text>

        {/* Date row — countdown for active/upcoming, static for ended */}
        {competition.status === 'ended' ? (
          <View style={styles.row}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={theme.colors.secondaryLabel}
            />
            <Text variant="caption1" style={styles.secondaryText}>
              {formatDateRange(competition.startDate, competition.endDate)}
            </Text>
          </View>
        ) : (
          <CountdownTimer
            targetDate={competition.status === 'active' ? competition.endDate : competition.startDate}
            compact
            label={competition.status === 'active' ? 'Ends in' : 'Starts in'}
          />
        )}

        {/* Stats row */}
        <View style={styles.row}>
          <Ionicons
            name="people-outline"
            size={14}
            color={theme.colors.secondaryLabel}
          />
          <Text variant="caption1" style={styles.secondaryText}>
            {competition.participants.toLocaleString()} participants
          </Text>
          <View style={styles.dot} />
          <Ionicons
            name="trophy-outline"
            size={14}
            color={theme.colors.warn}
          />
          <Text variant="caption1" style={styles.prizeText}>
            {competition.prize}
          </Text>
        </View>

        {/* Bottom: Join button or Joined indicator */}
        {competition.isJoined ? (
          <View style={styles.joinedRow}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={theme.colors.gain}
            />
            <Text variant="caption1" style={styles.joinedText}>
              Joined
            </Text>
          </View>
        ) : (
          <Pressable
            onPress={handleJoin}
            style={styles.joinButton}
            accessibilityLabel={`Join ${competition.title}`}
            accessibilityRole="button"
          >
            <Text variant="headline" style={styles.joinButtonText}>
              Join
            </Text>
          </Pressable>
        )}
      </GlassCard>
    </Pressable>
  );
}

CompetitionCardComponent.displayName = 'CompetitionCard';

export const CompetitionCard = memo(CompetitionCardComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p2,
    marginBottom: theme.spacing.p3,
  },
  header: {
    gap: theme.spacing.p2,
  },
  title: {
    color: theme.colors.label,
  },
  badges: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  description: {
    color: theme.colors.secondaryLabel,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  secondaryText: {
    color: theme.colors.secondaryLabel,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryLabel,
  },
  prizeText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.label,
  },
  joinedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    marginTop: theme.spacing.p1,
  },
  joinedText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.gain,
  },
  joinButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.p5,
    paddingVertical: theme.spacing.p2,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    marginTop: theme.spacing.p1,
  },
  joinButtonText: {
    color: theme.colors.accentButtonText,
  },
}));
