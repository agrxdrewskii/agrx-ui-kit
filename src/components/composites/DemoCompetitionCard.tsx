// src/components/composites/DemoCompetitionCard.tsx
// Tier 1 Composite — Competition card for demo mode

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

export interface DemoCompetition {
  id: string;
  name: string;
  endDate: string;
  prize: string;
  participants: number;
  isJoined: boolean;
}

export interface DemoCompetitionCardProps {
  competition: DemoCompetition;
  onJoin?: () => void;
}

function DemoCompetitionCardComponent({
  competition,
  onJoin,
}: DemoCompetitionCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleJoin = useCallback(() => {
    onJoin?.();
  }, [onJoin]);

  const formattedEndDate = competition.endDate.split('T')[0];

  return (
    <GlassCard style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="title3" style={styles.name}>
          {competition.name}
        </Text>
        <Badge variant="gain">Active</Badge>
      </View>

      {/* Details row */}
      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Ionicons name="calendar-outline" size={14} color={theme.colors.secondaryLabel} />
          <Text variant="caption1" style={styles.detailText}>
            Ends {formattedEndDate}
          </Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="people-outline" size={14} color={theme.colors.secondaryLabel} />
          <Text variant="caption1" style={styles.detailText}>
            {competition.participants} traders
          </Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="trophy-outline" size={14} color={theme.colors.secondaryLabel} />
          <Text variant="caption1" style={styles.detailText}>
            {competition.prize}
          </Text>
        </View>
      </View>

      {/* Join button */}
      <Pressable
        onPress={handleJoin}
        disabled={competition.isJoined}
        style={competition.isJoined ? styles.joinedButton : styles.joinButton}
        accessibilityLabel={
          competition.isJoined
            ? `Already joined ${competition.name}`
            : `Join ${competition.name}`
        }
        accessibilityRole="button"
      >
        <Text
          variant="headline"
          style={competition.isJoined ? styles.joinedText : styles.joinText}
        >
          {competition.isJoined ? 'Joined' : 'Join Competition'}
        </Text>
      </Pressable>
    </GlassCard>
  );
}

DemoCompetitionCardComponent.displayName = 'DemoCompetitionCard';

export const DemoCompetitionCard = memo(DemoCompetitionCardComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    color: theme.colors.label,
    flex: 1,
    marginRight: theme.spacing.p2,
  },
  detailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p3,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  detailText: {
    color: theme.colors.secondaryLabel,
  },
  joinButton: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.accent,
  },
  joinedButton: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  joinText: {
    color: theme.colors.accentButtonText,
  },
  joinedText: {
    color: theme.colors.secondaryLabel,
  },
}));
