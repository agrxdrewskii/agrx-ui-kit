// src/components/composites/PortfolioHeader.tsx
// Tier 1 Composite - Portfolio header

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { GlassCard, Text, Avatar } from '../primitives';

export interface PortfolioheaderProps {
  children?: React.ReactNode;
  style?: object;
}

function PortfolioHeaderComponent({ children, style }: PortfolioheaderProps): React.JSX.Element {
  const [viewMode, setViewMode] = React.useState<'value' | 'performance'>('value');

  const handleSelectValue = useCallback(() => setViewMode('value'), []);
  const handleSelectPerformance = useCallback(() => setViewMode('performance'), []);

  return (
    <GlassCard variant="hero" style={[styles.container, style]}>
      <View style={styles.top}>
        <Avatar size="medium" />
        <View style={styles.userInfo}>
          <Text variant="title3">John Doe</Text>
          <Text variant="caption1">@trader_john</Text>
        </View>
        <View style={styles.spacer} />
        <Pressable
          style={[styles.toggle, viewMode === 'value' && styles.toggleActive]}
          onPress={handleSelectValue}
          accessibilityRole="button"
          accessibilityLabel="Show value view"
          accessibilityState={{ selected: viewMode === 'value' }}
        >
          <Text variant="headline" style={viewMode === 'value' ? styles.toggleTextActive : styles.toggleText}>
            Value
          </Text>
        </Pressable>
        <Pressable
          style={[styles.toggle, viewMode === 'performance' && styles.toggleActive]}
          onPress={handleSelectPerformance}
          accessibilityRole="button"
          accessibilityLabel="Show performance view"
          accessibilityState={{ selected: viewMode === 'performance' }}
        >
          <Text variant="headline" style={viewMode === 'performance' ? styles.toggleTextActive : styles.toggleText}>
            Performance
          </Text>
        </Pressable>
      </View>
      {children}
    </GlassCard>
  );
}

PortfolioHeaderComponent.displayName = 'PortfolioHeader';
export const PortfolioHeader = memo(PortfolioHeaderComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    padding: theme.spacing.cardPadding,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.p3,
  },
  userInfo: {
    flex: 1,
  },
  spacer: {
    flex: 1,
  },
  toggle: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  toggleActive: {
    backgroundColor: theme.colors.accent,
  },
  toggleText: {
    ...theme.typography.headline,
    color: theme.colors.secondaryLabel,
  },
  toggleTextActive: {
    ...theme.typography.headline,
    color: theme.colors.accentButtonText,
  },
}));
