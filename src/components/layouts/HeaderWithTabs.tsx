// src/components/layouts/HeaderWithTabs.tsx
// Tier 2 Layout — Horizontal scrollable tab bar for portfolio filtering

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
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
  const { theme } = useUnistyles();

  const handleTabPress = useCallback(
    (tab: PortfolioTab) => {
      onTabChange(tab);
    },
    [onTabChange],
  );

  return (
    <View style={styles.wrapper}>
      {/* Full-width separator line */}
      <View style={[styles.separatorLine, { backgroundColor: theme.colors.separator }]} />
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
              style={styles.tab}
              accessibilityLabel={`${tab.label} tab`}
              accessibilityRole="tab"
              accessibilityState={{ selected: isSelected }}
            >
              <Text
                variant="callout"
                style={isSelected ? styles.tabTextActive : styles.tabText}
              >
                {tab.label}
              </Text>
              {/* Active underline indicator */}
              {isSelected && (
                <View style={[styles.activeIndicator, { backgroundColor: theme.colors.accent }]} />
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

HeaderWithTabsComponent.displayName = 'HeaderWithTabs';

export const HeaderWithTabs = memo(HeaderWithTabsComponent);

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    position: 'relative',
  },
  separatorLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
  container: {
    flexGrow: 0,
  },
  scrollContent: {
    gap: theme.spacing.p2,
    paddingBottom: 0,
  },
  tab: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    ...theme.typography.calloutMedium,
    color: theme.colors.tertiaryLabel,
  },
  tabTextActive: {
    ...theme.typography.calloutSemiBold,
    color: theme.colors.accent,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: theme.spacing.p4,
    right: theme.spacing.p4,
    height: 2,
    borderRadius: 1,
  },
}));
