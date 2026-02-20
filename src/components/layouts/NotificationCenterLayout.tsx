// src/components/layouts/NotificationCenterLayout.tsx
// Tier 2 Layout — Full notification center with category filters

import React, { memo, useCallback, useMemo, useState } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, Badge } from '../primitives';
import { NotificationItem, type NotificationItemData } from '../composites/NotificationItem';

// ── Types ───────────────────────────────────────────────────────────────────

type CategoryFilter = 'all' | 'price_alert' | 'order_status' | 'dividend' | 'market_event';

const CATEGORY_FILTERS: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'price_alert', label: 'Price Alerts' },
  { key: 'order_status', label: 'Orders' },
  { key: 'dividend', label: 'Dividends' },
  { key: 'market_event', label: 'Market' },
];

export interface NotificationCenterLayoutProps {
  notifications: NotificationItemData[];
  onNotificationPress?: (id: string) => void;
  onMarkAllRead?: () => void;
  onClearAll?: () => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function NotificationCenterLayoutComponent({
  notifications,
  onNotificationPress,
  onMarkAllRead,
  onClearAll,
  onBack,
}: NotificationCenterLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  const filteredNotifications = useMemo(() => {
    if (selectedCategory === 'all') return notifications;
    return notifications.filter((n) => n.category === selectedCategory);
  }, [notifications, selectedCategory]);

  const handleCategorySelect = useCallback((key: CategoryFilter) => {
    setSelectedCategory(key);
  }, []);

  const handleNotificationPress = useCallback(
    (id: string) => {
      onNotificationPress?.(id);
    },
    [onNotificationPress],
  );

  const handleMarkAllRead = useCallback(() => {
    onMarkAllRead?.();
  }, [onMarkAllRead]);

  const handleClearAll = useCallback(() => {
    onClearAll?.();
  }, [onClearAll]);

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const renderNotificationItem = useCallback(
    ({ item }: { item: NotificationItemData }) => (
      <NotificationItem notification={item} onPress={handleNotificationPress} />
    ),
    [handleNotificationPress],
  );

  const notificationKeyExtractor = useCallback((item: NotificationItemData) => item.id, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.accent} />
          </Pressable>
          <Text variant="title2" style={styles.headerTitle}>
            Notifications
          </Text>
          {unreadCount > 0 && (
            <Badge variant="orange" mono>
              {unreadCount}
            </Badge>
          )}
        </View>
      </View>

      {/* Action row */}
      <View style={styles.actionRow}>
        <Pressable
          onPress={handleMarkAllRead}
          style={styles.actionButton}
          accessibilityLabel="Mark all notifications as read"
          accessibilityRole="button"
        >
          <Text variant="caption1" style={styles.actionText}>
            Mark All Read
          </Text>
        </Pressable>
        <Pressable
          onPress={handleClearAll}
          style={styles.actionButton}
          accessibilityLabel="Clear all notifications"
          accessibilityRole="button"
        >
          <Text variant="caption1" style={styles.actionText}>
            Clear All
          </Text>
        </Pressable>
      </View>

      {/* Category filter pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {CATEGORY_FILTERS.map((filter) => {
          const isActive = selectedCategory === filter.key;
          return (
            <Pressable
              key={filter.key}
              onPress={() => handleCategorySelect(filter.key)}
              style={[styles.filterPill, isActive && styles.filterPillActive]}
              accessibilityLabel={`Filter by ${filter.label}`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={isActive ? styles.filterTextActive : styles.filterTextInactive}
              >
                {filter.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Notification list */}
      <View style={styles.scrollView}>
        <FlashList
          data={filteredNotifications}
          renderItem={renderNotificationItem}
          keyExtractor={notificationKeyExtractor}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons
                name="notifications-off-outline"
                size={48}
                color={theme.colors.tertiaryLabel}
              />
              <Text variant="body" style={styles.emptyTitle}>
                No notifications
              </Text>
              <Text variant="caption1" style={styles.emptySubtitle}>
                You're all caught up
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
}

NotificationCenterLayoutComponent.displayName = 'NotificationCenterLayout';
export const NotificationCenterLayout = memo(NotificationCenterLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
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
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: theme.spacing.p4,
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p2,
  },
  actionButton: {
    paddingVertical: theme.spacing.p1,
  },
  actionText: {
    color: theme.colors.accent,
  },
  filterScroll: {
    flexGrow: 0,
    paddingBottom: theme.spacing.p3,
  },
  filterContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p2,
  },
  filterPill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  filterPillActive: {
    backgroundColor: theme.colors.accent,
  },
  filterTextInactive: {
    color: theme.colors.secondaryLabel,
  },
  filterTextActive: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.cardPadding,
    paddingBottom: theme.spacing.p12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.p16,
    gap: theme.spacing.p3,
  },
  emptyTitle: {
    color: theme.colors.secondaryLabel,
  },
  emptySubtitle: {
    color: theme.colors.tertiaryLabel,
  },
}));
