// src/components/composites/ApiDocsPreview.tsx
// Tier 1 Composite — API endpoint documentation preview card

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';
import type { BadgeVariant } from '../primitives';

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  auth: boolean;
}

export interface ApiDocsPreviewProps {
  endpoints: ApiEndpoint[];
  onViewDocs?: () => void;
  style?: ViewStyle;
}

const METHOD_VARIANT: Record<ApiEndpoint['method'], BadgeVariant> = {
  GET: 'gain',
  POST: 'accent',
  PUT: 'warn',
  DELETE: 'loss',
};

const endpointKeyExtractor = (item: ApiEndpoint, index: number) =>
  `${item.method}-${item.path}-${index}`;

function ApiDocsPreviewComponent({ endpoints, onViewDocs, style }: ApiDocsPreviewProps) {
  const renderEndpoint = useCallback(
    ({ item: ep }: { item: ApiEndpoint }) => (
      <View style={styles.endpointRow}>
        <Badge variant={METHOD_VARIANT[ep.method]}>{ep.method}</Badge>
        <View style={styles.endpointInfo}>
          <Text variant="caption1" style={styles.endpointPath}>
            {ep.path}
          </Text>
          <Text variant="caption2" style={styles.endpointDesc}>
            {ep.description}
          </Text>
        </View>
        {ep.auth ? (
          <Ionicons name="lock-closed-outline" size={16} style={styles.lockIcon} />
        ) : null}
      </View>
    ),
    [],
  );

  const HeaderContent = useCallback(
    () => (
      <View style={styles.header}>
        <Text variant="headline" style={styles.headerTitle}>
          API Endpoints
        </Text>
        <Ionicons name="code-slash-outline" size={20} style={styles.headerIcon} />
      </View>
    ),
    [],
  );

  const FooterContent = useCallback(
    () => (
      <Pressable
        onPress={onViewDocs}
        style={styles.docsLink}
        accessibilityLabel="View full API documentation"
        accessibilityRole="link"
      >
        <Text variant="body" style={styles.docsLinkText}>
          View Full Docs
        </Text>
        <Ionicons name="arrow-forward" size={16} style={styles.docsLinkIcon} />
      </Pressable>
    ),
    [onViewDocs],
  );

  return (
    <GlassCard style={[styles.container, style]}>
      <FlashList
        data={endpoints}
        renderItem={renderEndpoint}
        keyExtractor={endpointKeyExtractor}
        ListHeaderComponent={HeaderContent}
        ListFooterComponent={FooterContent}
        scrollEnabled={false}
      />
    </GlassCard>
  );
}

ApiDocsPreviewComponent.displayName = 'ApiDocsPreview';

export const ApiDocsPreview = memo(ApiDocsPreviewComponent);
export default ApiDocsPreview;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: theme.colors.label,
  },
  headerIcon: {
    color: theme.colors.tertiaryLabel,
  },
  list: {
    gap: theme.spacing.p3,
  },
  endpointRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  endpointInfo: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  endpointPath: {
    color: theme.colors.label,
    ...theme.typography.caption1Medium,
    fontFamily: theme.fontFamily.mono,
  },
  endpointDesc: {
    color: theme.colors.tertiaryLabel,
  },
  lockIcon: {
    color: theme.colors.warn,
  },
  docsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p3,
  },
  docsLinkText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.accent,
  },
  docsLinkIcon: {
    color: theme.colors.accent,
  },
}));
