// app/notifications.tsx
// Feature 16 — Notification center screen with mock data

import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { NotificationCenterLayout } from '@/components/layouts/NotificationCenterLayout';
import type { NotificationItemData } from '@/components/composites/NotificationItem';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_NOTIFICATIONS: NotificationItemData[] = [
  {
    id: 'n1',
    category: 'price_alert',
    title: 'OPAP reached €16.80',
    message: 'Your price alert for OPAP has been triggered. The stock is now trading at €16.80.',
    timestamp: new Date(Date.now() - 5 * 60_000).toISOString(),
    read: false,
  },
  {
    id: 'n2',
    category: 'margin_warning',
    title: 'Futures margin at 45%',
    message: 'Your margin level has dropped to 45%. Consider adding funds or reducing positions.',
    timestamp: new Date(Date.now() - 30 * 60_000).toISOString(),
    read: false,
  },
  {
    id: 'n3',
    category: 'dividend',
    title: 'ALPHA Bank dividend €0.32/share',
    message: 'A dividend of €0.32 per share has been credited to your account for ALPHA Bank.',
    timestamp: new Date(Date.now() - 2 * 3_600_000).toISOString(),
    read: true,
  },
  {
    id: 'n4',
    category: 'market_event',
    title: 'Athens Exchange now open',
    message: 'The Athens Stock Exchange has opened for trading. Good luck today!',
    timestamp: new Date(Date.now() - 6 * 3_600_000).toISOString(),
    read: true,
  },
  {
    id: 'n5',
    category: 'order_status',
    title: 'OPAP buy order filled at €16.62',
    message: 'Your buy order for 50 shares of OPAP has been executed at €16.62 per share.',
    timestamp: new Date(Date.now() - 86_400_000).toISOString(),
    read: true,
  },
  {
    id: 'n6',
    category: 'account_update',
    title: 'Identity verification complete',
    message: 'Your identity verification is now complete. All features are unlocked.',
    timestamp: new Date(Date.now() - 3 * 86_400_000).toISOString(),
    read: true,
  },
];

// ── Screen ──────────────────────────────────────────────────────────────────

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<NotificationItemData[]>(MOCK_NOTIFICATIONS);

  const handleNotificationPress = useCallback((id: string) => {
    // Navigate based on notification category
    const target = notifications.find((n) => n.id === id);
    if (target) {
      const cat = target.category;
      if (cat === 'price_alert' || cat === 'order_status') router.push({ pathname: '/market-data', params: { symbol: 'OPAP' } });
      else if (cat === 'margin_warning') router.push('/futures');
      else if (cat === 'dividend') router.push('/(tabs)/portfolio');
      else if (cat === 'market_event') router.push('/events');
      else if (cat === 'account_update') router.push('/settings');
    }

    // Mark as read (pure state update, no side effects)
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, [router, notifications]);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const handleClearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Notifications">
      <View style={styles.root} accessibilityLabel="Notifications screen" accessibilityRole="none">
        <NotificationCenterLayout
          notifications={notifications}
          onNotificationPress={handleNotificationPress}
          onMarkAllRead={handleMarkAllRead}
          onClearAll={handleClearAll}
          onBack={handleBack}
        />
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
})) ; 
