// src/components/primitives/SectionHeader.tsx
// Tier 0 Primitive — Section header with title and optional "See All" action
// Used across Home, Portfolio, and Trade screens

import React, { memo } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
}

function SectionHeaderComponent({
  title,
  subtitle,
  actionLabel = 'See All',
  onAction,
  style,
}: SectionHeaderProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        <Text variant="title3" style={styles.title}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="caption1" style={styles.subtitle}>
            {subtitle}
          </Text>
        )}
      </View>
      {onAction && (
        <Pressable
          onPress={onAction}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`${actionLabel} ${title}`}
        >
          <Text variant="subhead" style={styles.action}>
            {actionLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

SectionHeaderComponent.displayName = 'SectionHeader';

export const SectionHeader = memo(SectionHeaderComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.p2,
  },
  left: {
    flex: 1,
  },
  title: {
    ...theme.typography.title3Bold,
    color: theme.colors.headingSecondary,
  },
  subtitle: {
    color: theme.colors.tertiaryLabel,
    marginTop: theme.spacing.p1,
  },
  action: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.accent,
  },
}));
