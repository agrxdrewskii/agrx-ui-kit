// src/components/primitives/EmptyState.tsx
// Tier 0 Primitive — Generic empty state for blank lists, portfolios, search results
//
// Usage:
//   <EmptyState
//     icon="wallet-outline"
//     title="No holdings yet"
//     subtitle="Start investing to see your portfolio here"
//     actionLabel="Browse Markets"
//     onAction={() => router.push('/market-data')}
//   />

import { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Text';
import { Button } from './Button';

export interface EmptyStateProps {
  /** Ionicons icon name */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Primary message */
  title: string;
  /** Secondary explanation */
  subtitle?: string;
  /** CTA button label */
  actionLabel?: string;
  /** CTA button handler */
  onAction?: () => void;
}

function EmptyStateComponent({
  icon = 'file-tray-outline',
  title,
  subtitle,
  actionLabel,
  onAction,
}: EmptyStateProps): React.JSX.Element {
  return (
    <View
      style={styles.container}
      accessibilityLabel={title}
      accessibilityRole="text"
    >
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={32} style={styles.icon} />
      </View>
      <Text variant="headline" style={styles.title}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="subhead" style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          variant="filled"
          onPress={onAction}
          style={styles.button}
        >
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}

EmptyStateComponent.displayName = 'EmptyState';
export const EmptyState = memo(EmptyStateComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.screenPx,
    paddingVertical: theme.spacing.p16,
    gap: theme.spacing.componentGap,
  },
  iconCircle: {
    width: theme.sizes.avatarLg,
    height: theme.sizes.avatarLg,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.p2,
  },
  icon: {
    color: theme.colors.tertiaryLabel,
  },
  title: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  subtitle: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
    maxWidth: 280,
  },
  button: {
    marginTop: theme.spacing.p4,
  },
}));
