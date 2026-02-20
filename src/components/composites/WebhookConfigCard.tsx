// src/components/composites/WebhookConfigCard.tsx
// Tier 1 Composite — Webhook configuration card with URL, event toggles, status, and actions

import React, { memo, useCallback, useState } from 'react';
import { View, Pressable, TextInput } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

export interface WebhookConfig {
  id: string;
  url: string;
  events: string[];
  active: boolean;
  secret: string;
  lastDelivery?: string;
  failureCount: number;
}

export interface WebhookConfigCardProps {
  webhook?: WebhookConfig;
  onSave: (config: { url: string; events: string[] }) => void;
  onTest?: (id: string) => void;
  onToggle?: (id: string, active: boolean) => void;
  style?: ViewStyle;
}

interface EventOption {
  key: string;
  label: string;
}

const EVENT_OPTIONS: EventOption[] = [
  { key: 'trade_executed', label: 'Trade Executed' },
  { key: 'order_placed', label: 'Order Placed' },
  { key: 'order_cancelled', label: 'Order Cancelled' },
  { key: 'deposit_withdrawal', label: 'Deposit/Withdrawal' },
];

function WebhookConfigCardComponent({
  webhook,
  onSave,
  onTest,
  onToggle,
  style,
}: WebhookConfigCardProps) {
  const { theme } = useUnistyles();
  const [url, setUrl] = useState(webhook?.url ?? '');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(webhook?.events ?? []);

  const handleToggleEvent = useCallback((eventKey: string) => {
    setSelectedEvents((prev) =>
      prev.includes(eventKey) ? prev.filter((e) => e !== eventKey) : [...prev, eventKey],
    );
  }, []);

  const handleSave = useCallback(() => {
    if (!url.trim()) return;
    onSave({ url: url.trim(), events: selectedEvents });
  }, [url, selectedEvents, onSave]);

  const handleTest = useCallback(() => {
    if (webhook) onTest?.(webhook.id);
  }, [webhook, onTest]);

  const handleToggle = useCallback(() => {
    if (webhook) onToggle?.(webhook.id, !webhook.active);
  }, [webhook, onToggle]);

  return (
    <GlassCard style={[styles.container, style]}>
      {/* Header */}
      <Text variant="headline" style={styles.headerTitle}>
        Webhook Configuration
      </Text>

      {/* URL input */}
      <View style={styles.inputSection}>
        <Text variant="subhead" style={styles.inputLabel}>
          Endpoint URL
        </Text>
        <TextInput
          style={styles.textInput}
          value={url}
          onChangeText={setUrl}
          placeholder="https://your-server.com/webhook"
          placeholderTextColor={theme.colors.tertiaryLabel}
          autoCapitalize="none"
          keyboardType="url"
          accessibilityLabel="Webhook endpoint URL"
        />
      </View>

      {/* Event checkboxes */}
      <View style={styles.eventsSection}>
        <Text variant="subhead" style={styles.inputLabel}>
          Events
        </Text>
        {EVENT_OPTIONS.map((opt) => {
          const selected = selectedEvents.includes(opt.key);
          return (
            <Pressable
              key={opt.key}
              onPress={() => handleToggleEvent(opt.key)}
              style={styles.eventRow}
              accessibilityLabel={`${selected ? 'Deselect' : 'Select'} ${opt.label} event`}
              accessibilityRole="button"
            >
              <Ionicons
                name={selected ? 'checkbox' : 'square-outline'}
                size={22}
                style={selected ? styles.checkOn : styles.checkOff}
              />
              <Text variant="body" style={styles.eventLabel}>
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Existing webhook status */}
      {webhook ? (
        <View style={styles.statusSection}>
          <View style={styles.statusRow}>
            <Text variant="subhead" style={styles.inputLabel}>
              Status
            </Text>
            <Badge variant={webhook.active ? 'gain' : 'neutral'}>
              {webhook.active ? 'Active' : 'Paused'}
            </Badge>
          </View>

          {webhook.failureCount > 0 ? (
            <View style={styles.failureRow}>
              <Ionicons name="alert-circle-outline" size={16} style={styles.failureIcon} />
              <Text variant="caption1" style={styles.failureText}>
                {webhook.failureCount} failed delivery{webhook.failureCount === 1 ? '' : 'ies'}
              </Text>
            </View>
          ) : null}

          <View style={styles.actionsRow}>
            <Pressable
              onPress={handleTest}
              style={styles.testButton}
              accessibilityLabel="Test webhook"
              accessibilityRole="button"
            >
              <Text variant="caption1" style={styles.testButtonText}>
                Test
              </Text>
            </Pressable>
            <Pressable
              onPress={handleToggle}
              style={styles.toggleButton}
              accessibilityLabel={webhook.active ? 'Pause webhook' : 'Activate webhook'}
              accessibilityRole="button"
            >
              <Text variant="caption1" style={styles.toggleButtonText}>
                {webhook.active ? 'Pause' : 'Activate'}
              </Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      {/* Save CTA */}
      <Pressable
        onPress={handleSave}
        style={styles.saveButton}
        accessibilityLabel="Save webhook configuration"
        accessibilityRole="button"
      >
        <Text variant="body" style={styles.saveButtonText}>
          Save Webhook
        </Text>
      </Pressable>
    </GlassCard>
  );
}

WebhookConfigCardComponent.displayName = 'WebhookConfigCard';

export const WebhookConfigCard = memo(WebhookConfigCardComponent);
export default WebhookConfigCard;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p4,
  },
  headerTitle: {
    color: theme.colors.label,
  },
  inputSection: {
    gap: theme.spacing.p2,
  },
  inputLabel: {
    color: theme.colors.secondaryLabel,
  },
  textInput: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.inputBorder,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    color: theme.colors.label,
    ...theme.typography.body,
  },
  eventsSection: {
    gap: theme.spacing.p2,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
  },
  checkOn: {
    color: theme.colors.accent,
  },
  checkOff: {
    color: theme.colors.tertiaryLabel,
  },
  eventLabel: {
    color: theme.colors.label,
  },
  statusSection: {
    gap: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  failureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  failureIcon: {
    color: theme.colors.loss,
  },
  failureText: {
    color: theme.colors.loss,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
  },
  testButton: {
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
  },
  testButtonText: {
    ...theme.typography.caption1Medium,
    color: theme.colors.secondaryLabel,
  },
  toggleButton: {
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.accent,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
  },
  toggleButtonText: {
    ...theme.typography.caption1Medium,
    color: theme.colors.accent,
  },
  saveButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
  },
  saveButtonText: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.accentButtonText,
  },
}));
