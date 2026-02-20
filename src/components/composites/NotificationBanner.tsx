// src/components/composites/NotificationBanner.tsx
// Tier 1 Composite — Dismissible market event notification banner

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export type NotificationBannerType =
  | 'earnings'
  | 'dividend'
  | 'ipo'
  | 'milestone'
  | 'market_open'
  | 'market_close';

export interface NotificationBannerProps {
  type: NotificationBannerType;
  message: string;
  onDismiss?: () => void;
  onPress?: () => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const BANNER_ICONS: Record<NotificationBannerType, keyof typeof Ionicons.glyphMap> = {
  earnings: 'bar-chart',
  dividend: 'cash',
  ipo: 'rocket',
  milestone: 'flag',
  market_open: 'time',
  market_close: 'moon',
};

// ── Component ───────────────────────────────────────────────────────────────

function NotificationBannerComponent({
  type,
  message,
  onDismiss,
  onPress,
  style,
}: NotificationBannerProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const borderColor = useMemo(() => {
    switch (type) {
      case 'earnings':
        return theme.colors.purple;
      case 'dividend':
        return theme.colors.gain;
      case 'ipo':
        return theme.colors.amberBright;
      case 'milestone':
        return theme.colors.amberBright;
      case 'market_open':
        return theme.colors.gain;
      case 'market_close':
        return theme.colors.loss;
    }
  }, [type, theme.colors]);

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const handleDismiss = useCallback(() => {
    onDismiss?.();
  }, [onDismiss]);

  const content = (
    <GlassCard style={[styles.card, { borderLeftWidth: 4, borderLeftColor: borderColor }, style]}>
      <View style={styles.row}>
        {/* Icon */}
        <Ionicons name={BANNER_ICONS[type]} size={20} color={borderColor} />

        {/* Message */}
        <Text variant="body" style={styles.message}>
          {message}
        </Text>

        {/* Dismiss button */}
        {onDismiss ? (
          <Pressable
            onPress={handleDismiss}
            hitSlop={8}
            accessibilityLabel="Dismiss notification"
            accessibilityRole="button"
          >
            <Ionicons name="close" size={18} color={theme.colors.secondaryLabel} />
          </Pressable>
        ) : null}
      </View>
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={message}
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

NotificationBannerComponent.displayName = 'NotificationBanner';

export const NotificationBanner = memo(NotificationBannerComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  message: {
    flex: 1,
    color: theme.colors.label,
  },
}));
