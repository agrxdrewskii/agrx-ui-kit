// src/components/composites/MilestoneCard.tsx
// Tier 1 Composite — Milestone achievement card with share action

import React, { memo, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

export interface MilestoneData {
  id: string;
  title: string;
  description: string;
  icon: string;
  achievedAt: string;
}

export interface MilestoneCardProps {
  milestone: MilestoneData;
  onShare?: () => void;
  style?: ViewStyle;
}

function MilestoneCardComponent({
  milestone,
  onShare,
  style,
}: MilestoneCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleShare = useCallback(() => {
    onShare?.();
  }, [onShare]);

  return (
    <GlassCard style={[styles.container, style]}>
      {/* Celebration header */}
      <View style={styles.header}>
        <View style={[styles.iconCircle, { backgroundColor: theme.colors.accent }]}>
          <Ionicons
            name={milestone.icon as keyof typeof Ionicons.glyphMap}
            size={28}
            color={theme.colors.accentButtonText}
          />
        </View>
      </View>

      {/* Title + description */}
      <Text variant="title3" style={styles.title}>
        {milestone.title}
      </Text>
      <Text variant="body" style={styles.description}>
        {milestone.description}
      </Text>

      {/* Achieved date */}
      <Text variant="caption1" style={styles.date}>
        Achieved on {milestone.achievedAt}
      </Text>

      {/* Share button */}
      {onShare && (
        <Pressable
          onPress={handleShare}
          style={styles.shareButton}
          accessibilityLabel={`Share ${milestone.title} achievement`}
          accessibilityRole="button"
        >
          <Ionicons name="share-outline" size={18} color={theme.colors.accent} />
          <Text variant="headline" style={styles.shareText}>
            Share Achievement
          </Text>
        </Pressable>
      )}
    </GlassCard>
  );
}

MilestoneCardComponent.displayName = 'MilestoneCard';

export const MilestoneCard = memo(MilestoneCardComponent);
export default MilestoneCard;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  header: {
    alignItems: 'center',
  },
  iconCircle: {
    width: theme.sizes.avatarLg,
    height: theme.sizes.avatarLg,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.title3Bold,
    color: theme.colors.label,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  date: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    marginTop: theme.spacing.p1,
  },
  shareText: {
    color: theme.colors.accent,
  },
}));
