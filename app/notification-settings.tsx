// app/notification-settings.tsx
// Feature 16 — Notification settings screen

import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { NotificationSettingsLayout } from '@/components/layouts/NotificationSettingsLayout';
import type { NotificationCategory } from '@/components/composites/NotificationItem';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Screen ──────────────────────────────────────────────────────────────────

export default function NotificationSettingsScreen() {
  const router = useRouter();

  const [settings, setSettings] = useState<Record<NotificationCategory, boolean>>({
    price_alert: true,
    margin_warning: true,
    dividend: true,
    market_event: true,
    order_status: true,
    account_update: true,
  });

  const handleToggle = useCallback(
    (category: NotificationCategory, enabled: boolean) => {
      setSettings((prev) => ({ ...prev, [category]: enabled }));
    },
    [],
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Notification Settings">
      <View style={styles.root} accessibilityLabel="Notification Settings screen" accessibilityRole="none">
        <NotificationSettingsLayout
          settings={settings}
          onToggle={handleToggle}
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
