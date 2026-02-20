// src/components/composites/ReferralHistoryList.tsx
// Tier 1 Composite — Referral history list with status badges

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export type ReferralStatus = 'pending' | 'completed' | 'credited';

export interface ReferralEntry {
  id: string;
  username: string;
  avatarUrl?: string;
  signupDate: string;
  status: ReferralStatus;
  depositDate?: string;
  creditEarned?: number;
}

export interface ReferralHistoryListProps {
  entries: ReferralEntry[];
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function getStatusBadgeVariant(status: ReferralStatus): 'warn' | 'accent' | 'gain' {
  switch (status) {
    case 'pending':
      return 'warn';
    case 'completed':
      return 'accent';
    case 'credited':
      return 'gain';
  }
}

function getStatusLabel(status: ReferralStatus): string {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'completed':
      return 'Completed';
    case 'credited':
      return 'Credited';
  }
}

// ── Component ───────────────────────────────────────────────────────────────

function ReferralHistoryListComponent({
  entries,
  style,
}: ReferralHistoryListProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const renderEntry = useCallback(
    ({ item: entry }: { item: ReferralEntry }) => {
      const initial = entry.username.charAt(0).toUpperCase();
      return (
        <View style={styles.entryRow}>
          <View style={styles.avatar}>
            <Text variant="headline" style={styles.avatarLetter}>
              {initial}
            </Text>
          </View>
          <View style={styles.entryInfo}>
            <Text variant="headline" style={styles.username}>
              {entry.username}
            </Text>
            <Text variant="caption1" style={styles.date}>
              {entry.signupDate}
            </Text>
          </View>
          <View style={styles.entryRight}>
            <Badge variant={getStatusBadgeVariant(entry.status)}>
              {getStatusLabel(entry.status)}
            </Badge>
            {entry.status === 'credited' && entry.creditEarned != null && (
              <Text variant="caption1" style={styles.creditAmount}>
                €{entry.creditEarned}
              </Text>
            )}
          </View>
        </View>
      );
    },
    [],
  );

  const entryKeyExtractor = useCallback((item: ReferralEntry) => item.id, []);

  const HeaderComponent = useCallback(
    () => (
      <Text variant="headline" style={styles.header}>
        Referral History ({entries.length})
      </Text>
    ),
    [entries.length],
  );

  if (entries.length === 0) {
    return (
      <GlassCard style={style}>
        <View style={styles.emptyContainer}>
          <Ionicons name="people-outline" size={48} color={theme.colors.tertiaryLabel} />
          <Text variant="headline" style={styles.emptyTitle}>
            No referrals yet
          </Text>
          <Text variant="caption1" style={styles.emptySubtitle}>
            Share your code to get started
          </Text>
        </View>
      </GlassCard>
    );
  }

  return (
    <GlassCard style={style}>
      <View style={styles.inner}>
        <FlashList
          data={entries}
          renderItem={renderEntry}
          keyExtractor={entryKeyExtractor}
          ListHeaderComponent={HeaderComponent}
          scrollEnabled={false}
        />
      </View>
    </GlassCard>
  );
}

ReferralHistoryListComponent.displayName = 'ReferralHistoryList';

export const ReferralHistoryList = memo(ReferralHistoryListComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  inner: {
    gap: theme.spacing.p3,
  },
  header: {
    color: theme.colors.label,
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.bold,
  },
  entryInfo: {
    flex: 1,
    gap: theme.spacing.p0_5,
  },
  username: {
    color: theme.colors.label,
  },
  date: {
    color: theme.colors.secondaryLabel,
  },
  entryRight: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  creditAmount: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.bold,
  },
  emptyContainer: {
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p6,
  },
  emptyTitle: {
    color: theme.colors.label,
  },
  emptySubtitle: {
    color: theme.colors.secondaryLabel,
  },
}));
