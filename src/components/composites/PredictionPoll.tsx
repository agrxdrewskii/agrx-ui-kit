// src/components/composites/PredictionPoll.tsx
// Tier 1 Composite — Community prediction poll with vote / results states

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';
import { CountdownTimer } from './CountdownTimer';

// ── Types ───────────────────────────────────────────────────────────────────

export interface PredictionOption {
  id: string;
  label: string;
  votes: number;
}

export interface PredictionPollData {
  id: string;
  question: string;
  symbol: string;
  options: PredictionOption[];
  totalVotes: number;
  userVote?: string; // option id if voted
  expiresAt: string; // ISO date
}

export interface PredictionPollProps {
  poll: PredictionPollData;
  onVote: (pollId: string, optionId: string) => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function PredictionPollComponent({
  poll,
  onVote,
  style,
}: PredictionPollProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const hasVoted = poll.userVote !== undefined;

  const handleVote = useCallback(
    (optionId: string) => {
      onVote(poll.id, optionId);
    },
    [onVote, poll.id],
  );

  const percentages = useMemo(() => {
    if (poll.totalVotes === 0) return new Map<string, number>();
    const m = new Map<string, number>();
    for (const opt of poll.options) {
      m.set(opt.id, Math.round((opt.votes / poll.totalVotes) * 100));
    }
    return m;
  }, [poll.options, poll.totalVotes]);

  return (
    <GlassCard style={[styles.card, style]}>
      {/* Header: question + symbol badge */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="podium-outline" size={20} color={theme.colors.accent} />
          <Text variant="headline" style={styles.question}>
            {poll.question}
          </Text>
        </View>
        <Badge variant="accent">{poll.symbol}</Badge>
      </View>

      {/* Options — vote buttons or result bars */}
      <View style={styles.options}>
        {poll.options.map((opt) => {
          const pct = percentages.get(opt.id) ?? 0;
          const isUserVote = poll.userVote === opt.id;

          if (hasVoted) {
            // Result bar
            return (
              <View
                key={opt.id}
                style={[styles.resultRow, isUserVote && styles.resultRowHighlight]}
                accessibilityLabel={`${opt.label}, ${pct}%`}
              >
                {/* Fill bar */}
                <View
                  style={[
                    styles.resultFill,
                    {
                      width: `${Math.max(pct, 2)}%` as `${number}%`,
                      backgroundColor: isUserVote
                        ? theme.colors.accent
                        : theme.colors.tertiaryBackground,
                    },
                  ]}
                />
                <View style={styles.resultContent}>
                  <Text variant="body" style={styles.resultLabel}>
                    {opt.label}
                  </Text>
                  <Text
                    variant="headline"
                    style={isUserVote ? { color: theme.colors.accent } : styles.resultPct}
                  >
                    {pct}%
                  </Text>
                </View>
                {isUserVote ? (
                  <View style={styles.checkMark}>
                    <Ionicons name="checkmark-circle" size={16} color={theme.colors.accent} />
                  </View>
                ) : null}
              </View>
            );
          }

          // Vote button
          return (
            <Pressable
              key={opt.id}
              onPress={() => handleVote(opt.id)}
              style={styles.voteButton}
              accessibilityLabel={`Vote for ${opt.label}`}
              accessibilityRole="button"
            >
              <Text variant="body" style={styles.voteLabel}>
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Footer: total votes + expires */}
      <View style={styles.footer}>
        <Text variant="caption1" style={styles.footerText}>
          {poll.totalVotes} votes
        </Text>
        <CountdownTimer targetDate={poll.expiresAt} label="Expires" compact />
      </View>
    </GlassCard>
  );
}

PredictionPollComponent.displayName = 'PredictionPoll';

export const PredictionPoll = memo(PredictionPollComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: theme.spacing.p3,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  question: {
    flex: 1,
    color: theme.colors.label,
  },
  options: {
    gap: theme.spacing.p2,
  },
  // Vote button (pre-vote)
  voteButton: {
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  voteLabel: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  // Result bar (post-vote)
  resultRow: {
    borderRadius: theme.radii.md,
    overflow: 'hidden',
    minHeight: 44,
    justifyContent: 'center',
  },
  resultRowHighlight: {
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  resultFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    borderRadius: theme.radii.md,
    opacity: 0.25,
  },
  resultContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
  },
  resultLabel: {
    color: theme.colors.label,
  },
  resultPct: {
    color: theme.colors.secondaryLabel,
  },
  checkMark: {
    position: 'absolute',
    right: theme.spacing.p2,
    top: theme.spacing.p1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p3,
  },
  footerText: {
    color: theme.colors.tertiaryLabel,
  },
}));
