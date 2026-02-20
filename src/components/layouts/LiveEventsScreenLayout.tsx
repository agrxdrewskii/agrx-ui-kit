// src/components/layouts/LiveEventsScreenLayout.tsx
// Tier 2 Layout — Full live market events screen

import React, { memo, useCallback, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import { CountdownTimer } from '../composites/CountdownTimer';
import { NotificationBanner } from '../composites/NotificationBanner';
import type { NotificationBannerType } from '../composites/NotificationBanner';
import { EventCalendarView } from '../composites/EventCalendarView';
import { PredictionPoll } from '../composites/PredictionPoll';
import type { MarketEvent } from '../composites/EventCard';
import type { PredictionPollData } from '../composites/PredictionPoll';

// ── Types ───────────────────────────────────────────────────────────────────

export interface LiveEventsScreenLayoutProps {
  events: MarketEvent[];
  activeBanner?: { type: NotificationBannerType; message: string };
  poll?: PredictionPollData;
  onEventPress?: (id: string) => void;
  onVote?: (pollId: string, optionId: string) => void;
  onDismissBanner?: () => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function LiveEventsScreenLayoutComponent({
  events,
  activeBanner,
  poll,
  onEventPress,
  onVote,
  onDismissBanner,
  onBack,
  style,
}: LiveEventsScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleEventPress = useCallback(
    (id: string) => onEventPress?.(id),
    [onEventPress],
  );

  const handleVote = useCallback(
    (pollId: string, optionId: string) => onVote?.(pollId, optionId),
    [onVote],
  );

  const handleDismissBanner = useCallback(() => {
    onDismissBanner?.();
  }, [onDismissBanner]);

  // Find the nearest future event for the countdown
  const nearestEvent = useMemo(() => {
    const now = Date.now();
    const future = events
      .filter((e) => new Date(e.date).getTime() > now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return future[0] ?? null;
  }, [events]);

  return (
    <ScrollView
      style={[styles.root, style]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + theme.spacing.p4, paddingBottom: insets.bottom + theme.spacing.p6 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        {onBack && (
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
          </Pressable>
        )}
        <Text variant="title1" style={styles.title}>
          Live Events
        </Text>
      </View>

      {/* Notification banner */}
      {activeBanner ? (
        <NotificationBanner
          type={activeBanner.type}
          message={activeBanner.message}
          onDismiss={handleDismissBanner}
        />
      ) : null}

      {/* Next Up — countdown to nearest event */}
      {nearestEvent ? (
        <GlassCard style={styles.nextUpCard}>
          <Text variant="caption1" style={styles.nextUpLabel}>
            NEXT UP
          </Text>
          <Text variant="headline" style={styles.nextUpTitle}>
            {nearestEvent.title}
          </Text>
          <View style={styles.countdownWrap}>
            <CountdownTimer targetDate={nearestEvent.date} />
          </View>
        </GlassCard>
      ) : null}

      {/* Event calendar with filters */}
      <EventCalendarView events={events} onEventPress={handleEventPress} />

      {/* Prediction poll */}
      {poll ? <PredictionPoll poll={poll} onVote={handleVote} /> : null}
    </ScrollView>
  );
}

LiveEventsScreenLayoutComponent.displayName = 'LiveEventsScreenLayout';

export const LiveEventsScreenLayout = memo(LiveEventsScreenLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p5,
  },
  title: {
    color: theme.colors.label,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  nextUpCard: {
    gap: theme.spacing.p3,
    alignItems: 'center',
  },
  nextUpLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
    textTransform: 'uppercase',
  },
  nextUpTitle: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  countdownWrap: {
    paddingTop: theme.spacing.p2,
  },
}));
