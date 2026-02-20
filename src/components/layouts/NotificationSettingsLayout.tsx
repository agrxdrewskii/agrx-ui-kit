// src/components/layouts/NotificationSettingsLayout.tsx
// Tier 2 Layout — Notification settings screen

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import { NotificationSettingsRow } from '../composites/NotificationSettingsRow';
import type { NotificationCategory } from '../composites/NotificationItem';

// ── Types ───────────────────────────────────────────────────────────────────

export interface NotificationSettingsLayoutProps {
  settings: Record<NotificationCategory, boolean>;
  onToggle: (category: NotificationCategory, enabled: boolean) => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Settings config ─────────────────────────────────────────────────────────

const SETTINGS_ROWS: {
  category: NotificationCategory;
  title: string;
  description: string;
  iconName: string;
}[] = [
  {
    category: 'price_alert',
    title: 'Price Alerts',
    description: 'Get notified when assets hit your target prices',
    iconName: 'trending-up',
  },
  {
    category: 'margin_warning',
    title: 'Margin Warnings',
    description: 'Critical alerts for futures margin levels',
    iconName: 'alert-circle',
  },
  {
    category: 'dividend',
    title: 'Dividends',
    description: 'Notifications when dividends are credited',
    iconName: 'cash-outline',
  },
  {
    category: 'market_event',
    title: 'Market Events',
    description: 'Daily open, close, and important market updates',
    iconName: 'calendar-outline',
  },
  {
    category: 'order_status',
    title: 'Order Status',
    description: 'Updates when your orders are filled or canceled',
    iconName: 'checkmark-circle-outline',
  },
  {
    category: 'account_update',
    title: 'Account Updates',
    description: 'Verification, deposits, and important account info',
    iconName: 'person-outline',
  },
];

// ── Component ───────────────────────────────────────────────────────────────

function NotificationSettingsLayoutComponent({
  settings,
  onToggle,
  onBack,
}: NotificationSettingsLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const createToggleHandler = useCallback(
    (category: NotificationCategory) => (enabled: boolean) => {
      onToggle(category, enabled);
    },
    [onToggle],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.accent} />
        </Pressable>
        <Text variant="title2" style={styles.headerTitle}>
          Notification Settings
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Push Notifications section */}
        <GlassCard>
          <Text variant="headline" style={styles.sectionTitle}>
            Push Notifications
          </Text>

          {SETTINGS_ROWS.map((row) => (
            <NotificationSettingsRow
              key={row.category}
              title={row.title}
              description={row.description}
              iconName={row.iconName}
              enabled={settings[row.category]}
              onToggle={createToggleHandler(row.category)}
            />
          ))}
        </GlassCard>

        {/* Info card */}
        <GlassCard style={styles.infoCard}>
          <Ionicons name="information-circle-outline" size={22} color={theme.colors.accent} />
          <Text variant="headline" style={styles.infoTitle}>
            About Notifications
          </Text>
          <Text variant="caption1" style={styles.infoText}>
            Notifications are delivered instantly to your device. Manage your preferences above
            to control what you receive. You can view all past notifications in the Notification
            Center.
          </Text>
        </GlassCard>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

NotificationSettingsLayoutComponent.displayName = 'NotificationSettingsLayout';
export const NotificationSettingsLayout = memo(NotificationSettingsLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  headerTitle: {
    color: theme.colors.headingPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p4,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
    marginBottom: theme.spacing.p2,
  },
  infoCard: {
    gap: theme.spacing.p2,
  },
  infoTitle: {
    color: theme.colors.label,
  },
  infoText: {
    color: theme.colors.secondaryLabel,
    lineHeight: 20,
  },
  bottomSpacer: {
    height: theme.spacing.p6,
  },
}));
