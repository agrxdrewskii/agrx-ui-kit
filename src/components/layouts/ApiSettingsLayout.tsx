// src/components/layouts/ApiSettingsLayout.tsx
// Tier 2 Layout — Full API & Integrations settings screen, all data via props

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import { ApiKeyList } from '../composites/ApiKeyList';
import { WebhookConfigCard } from '../composites/WebhookConfigCard';
import { ApiDocsPreview } from '../composites/ApiDocsPreview';
import type { ApiKey } from '../composites/ApiKeyRow';
import type { WebhookConfig } from '../composites/WebhookConfigCard';
import type { ApiEndpoint } from '../composites/ApiDocsPreview';

export interface ApiSettingsLayoutProps {
  keys: ApiKey[];
  webhook?: WebhookConfig;
  endpoints: ApiEndpoint[];
  usageStats: {
    requests24h: number;
    rateLimit: number;
    rateLimitUsed: number;
  };
  onRevokeKey?: (id: string) => void;
  onGenerateKey?: () => void;
  onSaveWebhook: (config: { url: string; events: string[] }) => void;
  onTestWebhook?: (id: string) => void;
  onToggleWebhook?: (id: string, active: boolean) => void;
  onBack?: () => void;
  style?: ViewStyle;
}

function ApiSettingsLayoutComponent({
  keys,
  webhook,
  endpoints,
  usageStats,
  onRevokeKey,
  onGenerateKey,
  onSaveWebhook,
  onTestWebhook,
  onToggleWebhook,
  onBack,
  style,
}: ApiSettingsLayoutProps) {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const remaining = usageStats.rateLimit - usageStats.rateLimitUsed;
  const ratioUsed = usageStats.rateLimit > 0 ? usageStats.rateLimitUsed / usageStats.rateLimit : 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top }, style]}>
      {/* Header */}
      <View style={styles.header}>
        {onBack ? (
          <Pressable
            onPress={handleBack}
            accessibilityLabel="Go back"
            accessibilityRole="button"
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={24} style={styles.backIcon} />
          </Pressable>
        ) : null}
        <Text variant="title2" style={styles.title}>
          API & Integrations
        </Text>
        <Ionicons name="code-outline" size={22} style={styles.headerIcon} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + theme.spacing.p6 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Usage stats */}
        <GlassCard style={styles.usageCard}>
          <Text variant="subhead" style={styles.usageLabel}>
            24h Requests
          </Text>
          <Text variant="title1" style={styles.usageCount}>
            {usageStats.requests24h.toLocaleString()}
          </Text>

          {/* Rate limit bar */}
          <View style={styles.rateLimitSection}>
            <View style={styles.rateLimitHeader}>
              <Text variant="caption1" style={styles.rateLimitLabel}>
                Rate Limit
              </Text>
              <Text variant="caption1" style={styles.rateLimitValue}>
                {usageStats.rateLimitUsed.toLocaleString()} / {usageStats.rateLimit.toLocaleString()}
              </Text>
            </View>
            <View style={styles.rateLimitBar}>
              <View
                style={[
                  styles.rateLimitFill,
                  {
                    width: `${Math.min(ratioUsed * 100, 100)}%` as `${number}%`,
                    backgroundColor: ratioUsed > 0.8 ? theme.colors.loss : theme.colors.accent,
                  },
                ]}
              />
            </View>
            <Text variant="caption2" style={styles.remainingText}>
              {remaining.toLocaleString()} requests remaining
            </Text>
          </View>
        </GlassCard>

        {/* API Keys */}
        <ApiKeyList keys={keys} onRevoke={onRevokeKey} onGenerate={onGenerateKey} />

        {/* Webhook */}
        <WebhookConfigCard
          webhook={webhook}
          onSave={onSaveWebhook}
          onTest={onTestWebhook}
          onToggle={onToggleWebhook}
        />

        {/* Docs */}
        <ApiDocsPreview endpoints={endpoints} />
      </ScrollView>
    </View>
  );
}

ApiSettingsLayoutComponent.displayName = 'ApiSettingsLayout';
export const ApiSettingsLayout = memo(ApiSettingsLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  backIcon: {
    color: theme.colors.accent,
  },
  title: {
    flex: 1,
    color: theme.colors.label,
  },
  headerIcon: {
    color: theme.colors.tertiaryLabel,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p4,
  },
  usageCard: {
    gap: theme.spacing.p3,
  },
  usageLabel: {
    color: theme.colors.secondaryLabel,
  },
  usageCount: {
    color: theme.colors.label,
  },
  rateLimitSection: {
    gap: theme.spacing.p2,
  },
  rateLimitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rateLimitLabel: {
    color: theme.colors.tertiaryLabel,
  },
  rateLimitValue: {
    color: theme.colors.secondaryLabel,
  },
  rateLimitBar: {
    height: 6,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  rateLimitFill: {
    height: '100%',
    borderRadius: theme.radii.full,
  },
  remainingText: {
    color: theme.colors.tertiaryLabel,
  },
}));
