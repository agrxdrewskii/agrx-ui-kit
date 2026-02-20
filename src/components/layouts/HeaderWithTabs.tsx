// src/components/layouts/HeaderWithTabs.tsx
// Tier 2 Layout — Horizontal scrollable tab bar for portfolio filtering

import React, { memo, useCallback } from 'react';
import { ScrollView, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';

export type PortfolioTab = 'all' | 'stocks' | 'options' | 'futures' | 'copied';

const TABS: ReadonlyArray<{ value: PortfolioTab; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'stocks', label: 'Stocks' },
  { value: 'options', label: 'Options' },
  { value: 'futures', label: 'Futures' },
  { value: 'copied', label: 'Copied' },
] as const;

export interface HeaderWithTabsProps {
  selectedTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab) => void;
}

function HeaderWithTabsComponent({
  selectedTab,
  onTabChange,
}: HeaderWithTabsProps): React.JSX.Element {
  const handleTabPress = useCallback(
    (tab: PortfolioTab) => {
      onTabChange(tab);
    },
    [onTabChange],
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.container}
    >
      {TABS.map((tab) => {
        const isSelected = selectedTab === tab.value;
        return (
          <Pressable
            key={tab.value}
            onPress={() => handleTabPress(tab.value)}
            style={isSelected ? styles.pillActive : styles.pill}
            accessibilityLabel={`${tab.label} tab`}
            accessibilityRole="tab"
          >
            <Text
              variant="callout"
              style={isSelected ? styles.pillTextActive : styles.pillText}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

HeaderWithTabsComponent.displayName = 'HeaderWithTabs';

export const HeaderWithTabs = memo(HeaderWithTabsComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexGrow: 0,
  },
  scrollContent: {
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p2,
  },
  pill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillActive: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accent,
  },
  pillText: {
    ...theme.typography.calloutMedium,
    color: theme.colors.secondaryLabel,
  },
  pillTextActive: {
    ...theme.typography.calloutSemiBold,
    color: theme.colors.accentButtonText,
  },
}));
