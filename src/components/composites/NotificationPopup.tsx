// src/components/composites/NotificationPopup.tsx
// Tier 1 Composite — In-app notification toast/popup at top of screen

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export type NotificationPopupType = 'success' | 'warning' | 'error' | 'info';

export interface NotificationPopupProps {
  visible: boolean;
  type: NotificationPopupType;
  title: string;
  message: string;
  onDismiss: () => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const TYPE_CONFIG: Record<
  NotificationPopupType,
  { icon: keyof typeof Ionicons.glyphMap; colorKey: 'gain' | 'warn' | 'loss' | 'accent' | 'amberBright' | 'orange' }
> = {
  success: { icon: 'checkmark-circle', colorKey: 'gain' },
  warning: { icon: 'alert-circle', colorKey: 'amberBright' },
  error:   { icon: 'close-circle', colorKey: 'loss' },
  info:    { icon: 'information-circle', colorKey: 'orange' },
};

// ── Component ───────────────────────────────────────────────────────────────

function NotificationPopupComponent({
  visible,
  type,
  title,
  message,
  onDismiss,
  style,
}: NotificationPopupProps): React.JSX.Element | null {
  const { theme } = useUnistyles();

  const handleDismiss = useCallback(() => {
    onDismiss();
  }, [onDismiss]);

  if (!visible) return null;

  const config = TYPE_CONFIG[type];
  const accentColor = theme.colors[config.colorKey];

  return (
    <View style={[styles.positioner, style]}>
      <GlassCard variant="elevated" style={styles.card}>
        {/* Colored left border accent */}
        <View style={[styles.borderAccent, { backgroundColor: accentColor }]} />

        <View style={styles.row}>
          {/* Type icon */}
          <Ionicons name={config.icon} size={24} color={accentColor} />

          {/* Content */}
          <View style={styles.content}>
            <Text variant="headline" style={styles.title}>
              {title}
            </Text>
            <Text variant="caption1" style={styles.message}>
              {message}
            </Text>
          </View>

          {/* Dismiss button */}
          <Pressable
            onPress={handleDismiss}
            style={styles.dismissButton}
            accessibilityLabel="Dismiss notification"
            accessibilityRole="button"
          >
            <Ionicons name="close" size={20} color={theme.colors.secondaryLabel} />
          </Pressable>
        </View>
      </GlassCard>
    </View>
  );
}

NotificationPopupComponent.displayName = 'NotificationPopup';

export const NotificationPopup = memo(NotificationPopupComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  positioner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p2,
  },
  card: {
    overflow: 'hidden',
  },
  borderAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: theme.radii.lg,
    borderBottomLeftRadius: theme.radii.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.p3,
    paddingLeft: theme.spacing.p2,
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
  dismissButton: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
}));
