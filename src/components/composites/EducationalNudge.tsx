// src/components/composites/EducationalNudge.tsx
// Tier 1 Composite — Educational nudge card with accent left border

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface NudgeData {
  id: string;
  title: string;
  message: string;
  learnMoreUrl?: string;
}

export interface EducationalNudgeProps {
  nudge: NudgeData;
  onDismiss: (id: string) => void;
  onLearnMore?: (id: string) => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function EducationalNudgeComponent({
  nudge,
  onDismiss,
  onLearnMore,
  style,
}: EducationalNudgeProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleDismiss = useCallback(() => {
    onDismiss(nudge.id);
  }, [nudge.id, onDismiss]);

  const handleLearnMore = useCallback(() => {
    onLearnMore?.(nudge.id);
  }, [nudge.id, onLearnMore]);

  return (
    <GlassCard style={[styles.card, { borderLeftWidth: 4, borderLeftColor: theme.colors.accent }, style]}>
      <View style={styles.inner}>
        {/* Icon + content row */}
        <View style={styles.contentRow}>
          <Ionicons name="bulb-outline" size={22} color={theme.colors.accent} />
          <View style={styles.textColumn}>
            <Text variant="headline" style={styles.title}>
              {nudge.title}
            </Text>
            <Text variant="body" style={styles.message}>
              {nudge.message}
            </Text>
          </View>
        </View>

        {/* Action row */}
        <View style={styles.actionRow}>
          {nudge.learnMoreUrl && onLearnMore && (
            <Pressable
              onPress={handleLearnMore}
              accessibilityLabel={`Learn more about ${nudge.title}`}
              accessibilityRole="button"
              style={styles.learnMoreButton}
            >
              <Text variant="headline" style={styles.learnMoreText}>
                Learn More
              </Text>
            </Pressable>
          )}
          <Pressable
            onPress={handleDismiss}
            accessibilityLabel={`Dismiss ${nudge.title} nudge`}
            accessibilityRole="button"
            style={styles.dismissButton}
          >
            <Text variant="headline" style={styles.dismissText}>
              Dismiss
            </Text>
          </Pressable>
        </View>
      </View>
    </GlassCard>
  );
}

EducationalNudgeComponent.displayName = 'EducationalNudge';

export const EducationalNudge = memo(EducationalNudgeComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    overflow: 'hidden',
  },
  inner: {
    gap: theme.spacing.p4,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.p3,
  },
  textColumn: {
    flex: 1,
    gap: theme.spacing.p2,
  },
  title: {
    color: theme.colors.label,
  },
  message: {
    color: theme.colors.secondaryLabel,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: theme.spacing.p4,
  },
  learnMoreButton: {
    paddingVertical: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
  },
  learnMoreText: {
    color: theme.colors.accent,
  },
  dismissButton: {
    paddingVertical: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
  },
  dismissText: {
    color: theme.colors.secondaryLabel,
  },
}));
