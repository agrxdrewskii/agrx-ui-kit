// app/api-settings.tsx
// AGRX Feature 24 — API & Third-Party Integrations screen route

import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { ApiSettingsLayout } from '@/components/layouts/ApiSettingsLayout';
import { GenerateApiKeyForm } from '@/components/composites/GenerateApiKeyForm';
import { RevokeApiKeyConfirmation } from '@/components/composites/RevokeApiKeyConfirmation';
import type { ApiKey, ApiPermission } from '@/components/composites/ApiKeyRow';
import type { WebhookConfig } from '@/components/composites/WebhookConfigCard';
import type { ApiEndpoint } from '@/components/composites/ApiDocsPreview';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock data ───────────────────────────────────────────────────────

const MOCK_KEYS: ApiKey[] = [
  {
    id: 'key-1',
    label: 'Trading Bot',
    keyPrefix: 'agrx_pk_8f3a',
    permissions: ['read', 'trade'],
    createdAt: 'Jan 15, 2025',
    lastUsed: '2h ago',
  },
  {
    id: 'key-2',
    label: 'Portfolio Tracker',
    keyPrefix: 'agrx_pk_2b7c',
    permissions: ['read', 'stream'],
    createdAt: 'Feb 1, 2025',
    lastUsed: '30m ago',
  },
];

const MOCK_WEBHOOK: WebhookConfig = {
  id: 'wh-1',
  url: 'https://myserver.com/agrx-webhook',
  events: ['trade_executed', 'order_placed'],
  active: true,
  secret: 'whsec_...',
  failureCount: 0,
};

const MOCK_ENDPOINTS: ApiEndpoint[] = [
  { method: 'GET', path: '/v1/account', description: 'Get account info', auth: true },
  { method: 'GET', path: '/v1/portfolio', description: 'Get portfolio holdings', auth: true },
  { method: 'POST', path: '/v1/orders', description: 'Place a new order', auth: true },
  { method: 'DELETE', path: '/v1/orders/:id', description: 'Cancel an order', auth: true },
  { method: 'GET', path: '/v1/market/:symbol', description: 'Get market data for symbol', auth: false },
  { method: 'GET', path: '/v1/stream', description: 'WebSocket real-time stream', auth: true },
];

// ── Screen ──────────────────────────────────────────────────────────

export default function ApiSettingsScreen() {
  const router = useRouter();
  const [keys, setKeys] = useState<ApiKey[]>(MOCK_KEYS);
  const [webhook, setWebhook] = useState<WebhookConfig>(MOCK_WEBHOOK);

  // Generate key modal
  const [showGenerate, setShowGenerate] = useState(false);
  // Revoke key modal
  const [revokeTarget, setRevokeTarget] = useState<ApiKey | undefined>(undefined);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  // ── Key management ──

  const handleOpenGenerate = useCallback(() => {
    setShowGenerate(true);
  }, []);

  const handleCloseGenerate = useCallback(() => {
    setShowGenerate(false);
  }, []);

  const handleGenerate = useCallback((label: string, permissions: ApiPermission[]) => {
    const newKey: ApiKey = {
      id: `key-${Date.now()}`,
      label,
      keyPrefix: `agrx_pk_${Math.random().toString(36).substring(2, 6)}`,
      permissions,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setKeys((prev) => [...prev, newKey]);
    setShowGenerate(false);
  }, []);

  const handleRequestRevoke = useCallback(
    (id: string) => {
      const target = keys.find((k) => k.id === id);
      if (target) setRevokeTarget(target);
    },
    [keys],
  );

  const handleConfirmRevoke = useCallback(() => {
    if (revokeTarget) {
      setKeys((prev) => prev.filter((k) => k.id !== revokeTarget.id));
    }
    setRevokeTarget(undefined);
  }, [revokeTarget]);

  const handleCancelRevoke = useCallback(() => {
    setRevokeTarget(undefined);
  }, []);

  // ── Webhook management ──

  const handleSaveWebhook = useCallback((config: { url: string; events: string[] }) => {
    setWebhook((prev) => ({ ...prev, url: config.url, events: config.events }));
  }, []);

  const handleTestWebhook = useCallback((_id: string) => {
    // In production: trigger test delivery
  }, []);

  const handleToggleWebhook = useCallback((_id: string, active: boolean) => {
    setWebhook((prev) => ({ ...prev, active }));
  }, []);

  return (
    <TabErrorBoundary tabName="Api Settings">
      <View style={styles.root} accessibilityLabel="API Settings screen" accessibilityRole="none">
        <ApiSettingsLayout
          keys={keys}
          webhook={webhook}
          endpoints={MOCK_ENDPOINTS}
          usageStats={{ requests24h: 1245, rateLimit: 10000, rateLimitUsed: 1245 }}
          onRevokeKey={handleRequestRevoke}
          onGenerateKey={handleOpenGenerate}
          onSaveWebhook={handleSaveWebhook}
          onTestWebhook={handleTestWebhook}
          onToggleWebhook={handleToggleWebhook}
          onBack={handleBack}
        />
  
        <GenerateApiKeyForm
          visible={showGenerate}
          onClose={handleCloseGenerate}
          onGenerate={handleGenerate}
        />
  
        <RevokeApiKeyConfirmation
          visible={!!revokeTarget}
          apiKey={revokeTarget}
          onConfirm={handleConfirmRevoke}
          onCancel={handleCancelRevoke}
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
