// src/components/composites/ModuleListItem.tsx
// Tier 1 Composite — Educational module card for Learn & Earn hub list

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

// ── Types ────────────────────────────────────────────────────────────────────
export type ModuleStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface LearnModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  reward: number;
  status: ModuleStatus;
  progress?: number;
  completedAt?: string;
}

export interface ModuleListItemProps {
  module: LearnModule;
  onPress?: (id: string) => void;
  style?: ViewStyle;
}

// ── Component ────────────────────────────────────────────────────────────────
function ModuleListItemComponent({
  module,
  onPress,
  style,
}: ModuleListItemProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(module.id);
  }, [onPress, module.id]);

  const isLocked = module.status === 'locked';
  const isCompleted = module.status === 'completed';
  const isInProgress = module.status === 'in_progress';

  const iconColor = isCompleted
    ? theme.colors.gain
    : isInProgress
      ? theme.colors.purple
      : isLocked
        ? theme.colors.tertiaryLabel
        : theme.colors.secondaryLabel;

  const circleBackground = isCompleted
    ? theme.colors.gainTint
    : isInProgress
      ? theme.colors.purpleTint
      : isLocked
        ? theme.colors.tertiaryBackground
        : theme.colors.tertiaryBackground;

  return (
    <Pressable
      onPress={isLocked ? undefined : handlePress}
      accessibilityLabel={`${module.title}, ${module.status === 'in_progress' ? 'in progress' : module.status}${isCompleted ? '' : `, €${module.reward} reward`}`}
      accessibilityRole="button"
      disabled={isLocked}
    >
      <GlassCard style={[styles.card, isLocked && styles.cardLocked, style]}>
        <View style={styles.row}>
          {/* Left: Icon circle */}
          <View style={[styles.iconCircle, { backgroundColor: circleBackground }]}>
            <Ionicons
              name={module.icon as keyof typeof Ionicons.glyphMap}
              size={22}
              color={iconColor}
            />
            {isLocked && (
              <View style={styles.lockOverlay}>
                <Ionicons
                  name="lock-closed"
                  size={12}
                  color={theme.colors.tertiaryLabel}
                />
              </View>
            )}
          </View>

          {/* Center: title + description + progress */}
          <View style={styles.center}>
            <Text variant="headline" style={styles.title} numberOfLines={1}>
              {module.title}
            </Text>
            <Text variant="caption1" style={styles.description} numberOfLines={1}>
              {module.description}
            </Text>
            {isInProgress && module.progress != null && (
              <View style={styles.progressContainer}>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${Math.min(100, Math.max(0, module.progress))}%` as `${number}%` },
                    ]}
                  />
                </View>
                <Text variant="caption2" style={styles.progressText}>
                  {module.progress}%
                </Text>
              </View>
            )}
          </View>

          {/* Right: reward badge or checkmark */}
          <View style={styles.right}>
            {isCompleted ? (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color={theme.colors.gain}
              />
            ) : (
              <Badge variant="accent" mono>{`€${module.reward}`}</Badge>
            )}
          </View>
        </View>
      </GlassCard>
    </Pressable>
  );
}

ModuleListItemComponent.displayName = 'ModuleListItem';

export const ModuleListItem = memo(ModuleListItemComponent);

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  card: {
    marginBottom: theme.spacing.p2,
  },
  cardLocked: {
    opacity: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: theme.radii.full,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  lockOverlay: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    gap: theme.spacing.p1,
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
    marginTop: theme.spacing.p1,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: theme.colors.accentMuted,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.full,
  },
  progressText: {
    ...theme.typography.caption2SemiBold,
    color: theme.colors.secondaryLabel,
  },
  right: {
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
