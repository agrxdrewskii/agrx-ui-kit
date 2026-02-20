// src/components/composites/NotificationItem.tsx
// Tier 1 Composite — Single notification row for notification center

import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export type NotificationCategory =
  | 'price_alert'
  | 'margin_warning'
  | 'dividend'
  | 'market_event'
  | 'order_status'
  | 'account_update';

export interface NotificationItemData {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface NotificationItemProps {
  notification: NotificationItemData;
  onPress?: (id: string) => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const CATEGORY_CONFIG: Record<
  NotificationCategory,
  {
    icon: keyof typeof Ionicons.glyphMap;
    colorKey:
      | 'accent'
      | 'warn'
      | 'gain'
      | 'loss'
      | 'secondaryLabel'
      | 'orange'
      | 'amberBright'
      | 'purple'
      | 'lime';
    tintKey:
      | 'accentTint'
      | 'warnTint'
      | 'gainTint'
      | 'lossTint'
      | 'orangeTint'
      | 'amberBrightTint'
      | 'purpleTint'
      | 'limeTint';
  }
> = {
  price_alert: { icon: 'trending-up', colorKey: 'orange', tintKey: 'orangeTint' },
  margin_warning: { icon: 'alert-circle', colorKey: 'amberBright', tintKey: 'amberBrightTint' },
  dividend: { icon: 'cash', colorKey: 'gain', tintKey: 'gainTint' },
  market_event: { icon: 'calendar', colorKey: 'purple', tintKey: 'purpleTint' },
  order_status: { icon: 'checkmark-circle', colorKey: 'gain', tintKey: 'gainTint' },
  account_update: { icon: 'person', colorKey: 'purple', tintKey: 'purpleTint' },
};

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function formatRelativeTime(isoTimestamp: string): string {
  const now = Date.now();
  const then = new Date(isoTimestamp).getTime();
  const diffMs = now - then;
  const minutes = Math.floor(diffMs / 60_000);
  const hours = Math.floor(diffMs / 3_600_000);
  const days = Math.floor(diffMs / 86_400_000);

  if (days >= 7) {
    const date = new Date(isoTimestamp);
    return `${MONTH_NAMES[date.getMonth()]} ${date.getDate()}`;
  }
  if (days >= 2) return `${days} days ago`;
  if (hours >= 24) return 'yesterday';
  if (hours >= 1) return `${hours}h ago`;
  if (minutes >= 1) return `${minutes}m ago`;
  return 'just now';
}

// ── Component ───────────────────────────────────────────────────────────────

function NotificationItemComponent({
  notification,
  onPress,
  style,
}: NotificationItemProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const config = useMemo(() => CATEGORY_CONFIG[notification.category], [notification.category]);

  const iconColor = useMemo(() => theme.colors[config.colorKey], [theme.colors, config.colorKey]);

  const tintColor = useMemo(() => theme.colors[config.tintKey], [theme.colors, config.tintKey]);

  const relativeTime = useMemo(() => {
    void tick; // Force re-computation every 60s
    return formatRelativeTime(notification.timestamp);
  }, [notification.timestamp, tick]);

  const handlePress = useCallback(() => {
    onPress?.(notification.id);
  }, [onPress, notification.id]);

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`${notification.read ? '' : 'Unread '}notification: ${notification.title}`}
      accessibilityRole="button"
    >
      <GlassCard style={[styles.card, notification.read && styles.readCard, style]}>
        <View style={styles.row}>
          {/* Icon circle */}
          <View style={styles.iconWrapper}>
            <View
              style={[styles.iconCircle, { borderColor: iconColor, backgroundColor: tintColor }]}
            >
              <Ionicons name={config.icon} size={20} color={iconColor} />
            </View>
            {!notification.read && <View style={styles.unreadDot} />}
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text variant="headline" style={styles.title} numberOfLines={1}>
              {notification.title}
            </Text>
            <Text variant="caption1" style={styles.message} numberOfLines={2}>
              {notification.message}
            </Text>
          </View>

          {/* Timestamp */}
          <Text variant="caption1" style={styles.timestamp}>
            {relativeTime}
          </Text>
        </View>
      </GlassCard>
    </Pressable>
  );
}

NotificationItemComponent.displayName = 'NotificationItem';

export const NotificationItem = memo(NotificationItemComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    marginBottom: theme.spacing.p2,
  },
  readCard: {
    opacity: 0.55,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  iconWrapper: {
    position: 'relative',
  },
  iconCircle: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  unreadDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: sizes.badgeDot + 2,
    height: sizes.badgeDot + 2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.orange,
    borderWidth: 2,
    borderColor: theme.colors.background,
  },
  content: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  title: {
    color: theme.colors.label,
  },
  message: {
    color: theme.colors.secondaryLabel,
  },
  timestamp: {
    color: theme.colors.tertiaryLabel,
    flexShrink: 0,
  },
}));
