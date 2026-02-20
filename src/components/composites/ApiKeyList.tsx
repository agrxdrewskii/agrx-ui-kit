// src/components/composites/ApiKeyList.tsx
// Tier 1 Composite — API key list manager with generate button and empty state

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import { ApiKeyRow } from './ApiKeyRow';
import type { ApiKey } from './ApiKeyRow';

export interface ApiKeyListProps {
  keys: ApiKey[];
  onRevoke?: (id: string) => void;
  onGenerate?: () => void;
  style?: ViewStyle;
}

function ApiKeyListComponent({ keys, onRevoke, onGenerate, style }: ApiKeyListProps) {
  const handleGenerate = useCallback(() => {
    onGenerate?.();
  }, [onGenerate]);

  const handleRevoke = useCallback(
    (id: string) => {
      onRevoke?.(id);
    },
    [onRevoke],
  );

  const renderKey = useCallback(
    ({ item }: { item: ApiKey }) => <ApiKeyRow apiKey={item} onRevoke={handleRevoke} />,
    [handleRevoke],
  );

  const keyExtractor = useCallback((item: ApiKey) => item.id, []);

  return (
    <GlassCard style={[styles.container, style]}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="headline" style={styles.title}>
          API Keys
        </Text>
        <Text variant="caption1" style={styles.count}>
          {keys.length} key{keys.length === 1 ? '' : 's'}
        </Text>
      </View>

      {keys.length === 0 ? (
        /* Empty state */
        <View style={styles.emptyState}>
          <Ionicons name="key-outline" size={40} style={styles.emptyIcon} />
          <Text variant="headline" style={styles.emptyTitle}>
            No API keys yet
          </Text>
          <Text variant="caption1" style={styles.emptySubtitle}>
            Generate your first key
          </Text>
        </View>
      ) : (
        /* Key list */
        <View style={styles.listScroll}>
          <FlashList
            data={keys}
            renderItem={renderKey}
            keyExtractor={keyExtractor}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}

      {/* Generate button */}
      <Pressable
        onPress={handleGenerate}
        style={styles.generateButton}
        accessibilityLabel="Generate new API key"
        accessibilityRole="button"
      >
        <Ionicons name="add-circle-outline" size={20} style={styles.generateIcon} />
        <Text variant="body" style={styles.generateText}>
          Generate New Key
        </Text>
      </Pressable>
    </GlassCard>
  );
}

ApiKeyListComponent.displayName = 'ApiKeyList';

export const ApiKeyList = memo(ApiKeyListComponent);
export default ApiKeyList;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: theme.colors.label,
  },
  count: {
    color: theme.colors.tertiaryLabel,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: theme.spacing.p6,
    gap: theme.spacing.p2,
  },
  emptyIcon: {
    color: theme.colors.tertiaryLabel,
    marginBottom: theme.spacing.p2,
  },
  emptyTitle: {
    color: theme.colors.label,
  },
  emptySubtitle: {
    color: theme.colors.tertiaryLabel,
  },
  listScroll: {
    maxHeight: 400,
  },
  listContent: {
    gap: theme.spacing.p3,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
  },
  generateIcon: {
    color: theme.colors.accentButtonText,
  },
  generateText: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.accentButtonText,
  },
}));
