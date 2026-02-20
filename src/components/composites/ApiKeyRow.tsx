// src/components/composites/ApiKeyRow.tsx
// Tier 1 Composite — Displays a single API key row with permissions, dates, and revoke action

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';
import type { BadgeVariant } from '../primitives';

export type ApiPermission = 'read' | 'trade' | 'withdraw' | 'stream';

export interface ApiKey {
  id: string;
  label: string;
  keyPrefix: string;
  permissions: ApiPermission[];
  createdAt: string;
  lastUsed?: string;
}

export interface ApiKeyRowProps {
  apiKey: ApiKey;
  onRevoke?: (id: string) => void;
  style?: ViewStyle;
}

const PERMISSION_VARIANT: Record<ApiPermission, BadgeVariant> = {
  read: 'gain',
  trade: 'accent',
  withdraw: 'orange',
  stream: 'purple',
};

const PERMISSION_LABEL: Record<ApiPermission, string> = {
  read: 'Read',
  trade: 'Trade',
  withdraw: 'Withdraw',
  stream: 'Stream',
};

function ApiKeyRowComponent({ apiKey, onRevoke, style }: ApiKeyRowProps) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { theme } = useUnistyles();

  const handleRevoke = useCallback(() => {
    onRevoke?.(apiKey.id);
  }, [onRevoke, apiKey.id]);

  return (
    <GlassCard style={[styles.card, style]}>
      {/* Header: label + key prefix */}
      <View style={styles.headerRow}>
        <Text variant="headline" style={styles.label}>
          {apiKey.label}
        </Text>
        <Text variant="caption1" style={styles.keyPrefix}>
          {apiKey.keyPrefix}...
        </Text>
      </View>

      {/* Permissions */}
      <View style={styles.permissionsRow}>
        {apiKey.permissions.map((perm) => (
          <Badge key={perm} variant={PERMISSION_VARIANT[perm]}>
            {PERMISSION_LABEL[perm]}
          </Badge>
        ))}
      </View>

      {/* Footer: dates + revoke */}
      <View style={styles.footerRow}>
        <View style={styles.dates}>
          <Text variant="caption1" style={styles.dateText}>
            Created {apiKey.createdAt}
          </Text>
          {apiKey.lastUsed ? (
            <Text variant="caption1" style={styles.dateText}>
              Last used {apiKey.lastUsed}
            </Text>
          ) : null}
        </View>
        {onRevoke ? (
          <Pressable
            onPress={handleRevoke}
            accessibilityLabel={`Revoke ${apiKey.label} API key`}
            accessibilityRole="button"
            hitSlop={8}
          >
            <Text variant="caption1" style={styles.revokeText}>
              Revoke
            </Text>
          </Pressable>
        ) : null}
      </View>
    </GlassCard>
  );
}

ApiKeyRowComponent.displayName = 'ApiKeyRow';

export const ApiKeyRow = memo(ApiKeyRowComponent);
export default ApiKeyRow;

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  keyPrefix: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  permissionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p2,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  dates: {
    gap: theme.spacing.p1,
  },
  dateText: {
    color: theme.colors.tertiaryLabel,
  },
  revokeText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.loss,
  },
}));
