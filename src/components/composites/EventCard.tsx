// src/components/composites/EventCard.tsx
// Tier 1 Composite — Market event card (earnings, dividends, IPOs, milestones)

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export type EventType = 'earnings' | 'dividend' | 'ipo' | 'milestone';

export interface MarketEvent {
  id: string;
  type: EventType;
  title: string;
  symbol?: string;
  date: string; // ISO date
  description: string;
  impact?: 'high' | 'medium' | 'low';
}

export interface EventCardProps {
  event: MarketEvent;
  onPress?: (id: string) => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const EVENT_ICONS: Record<EventType, keyof typeof Ionicons.glyphMap> = {
  earnings: 'bar-chart',
  dividend: 'cash',
  ipo: 'rocket',
  milestone: 'flag',
};

const IMPACT_VARIANT: Record<string, 'loss' | 'warn' | 'gain'> = {
  high: 'loss',
  medium: 'warn',
  low: 'gain',
};

function formatEventDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.round((target.getTime() - today.getTime()) / 86_400_000);

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays > 0 && diffDays <= 7) return `In ${diffDays}d`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ── Component ───────────────────────────────────────────────────────────────

function EventCardComponent({ event, onPress, style }: EventCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(event.id);
  }, [onPress, event.id]);

  const { iconColor, tintColor } = useMemo(() => {
    switch (event.type) {
      case 'earnings':
        return { iconColor: theme.colors.orange, tintColor: theme.colors.orangeTint };
      case 'dividend':
        return { iconColor: theme.colors.gain, tintColor: theme.colors.gainTint };
      case 'ipo':
        return { iconColor: theme.colors.pink, tintColor: theme.colors.pinkTint };
      case 'milestone':
        return { iconColor: theme.colors.purple, tintColor: theme.colors.purpleTint };
    }
  }, [event.type, theme.colors]);

  const dateLabel = useMemo(() => formatEventDate(event.date), [event.date]);

  const card = (
    <GlassCard style={[styles.card, style]}>
      <View style={styles.row}>
        {/* Left: type icon */}
        <View style={[styles.iconCircle, { backgroundColor: tintColor }]}>
          <Ionicons name={EVENT_ICONS[event.type]} size={20} color={iconColor} />
        </View>

        {/* Center: info */}
        <View style={styles.center}>
          <Text variant="headline" style={styles.title}>
            {event.title}
          </Text>
          {event.symbol ? (
            <Badge variant="accent">{event.symbol}</Badge>
          ) : null}
          <Text variant="caption1" style={styles.description} numberOfLines={2}>
            {event.description}
          </Text>
        </View>

        {/* Right: date + impact */}
        <View style={styles.right}>
          <Text variant="caption1" style={styles.dateText}>
            {dateLabel}
          </Text>
          {event.impact ? (
            <Badge variant={IMPACT_VARIANT[event.impact]}>
              {event.impact.charAt(0).toUpperCase() + event.impact.slice(1)}
            </Badge>
          ) : null}
        </View>
      </View>
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`${event.title}, ${dateLabel}`}
        accessibilityRole="button"
      >
        {card}
      </Pressable>
    );
  }

  return card;
}

EventCardComponent.displayName = 'EventCard';

export const EventCard = memo(EventCardComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.p3,
  },
  iconCircle: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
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
  right: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  dateText: {
    color: theme.colors.secondaryLabel,
  },
}));
