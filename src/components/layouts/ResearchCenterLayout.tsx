// src/components/layouts/ResearchCenterLayout.tsx
// Tier 2 Layout — Research hub with screener, ratings, and calendar tabs

import React, { memo, useState, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { StockScreenerForm } from '../composites/StockScreenerForm';
import type { ScreenerFilter, ScreenerResult } from '../composites/StockScreenerForm';

// ── Types ────────────────────────────────────────────────────────
type ResearchTab = 'Screener' | 'Ratings' | 'Calendar';

const TABS: ResearchTab[] = ['Screener', 'Ratings', 'Calendar'];

export interface ResearchCenterLayoutProps {
  screenerResults?: ScreenerResult[];
  onApplyScreener: (filters: ScreenerFilter) => void;
  onStockPress?: (symbol: string) => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Component ────────────────────────────────────────────────────
function ResearchCenterLayoutComponent({
  screenerResults,
  onApplyScreener,
  onStockPress: _onStockPress,
  onBack,
  style,
}: ResearchCenterLayoutProps) {
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState<ResearchTab>('Screener');

  const handleTabPress = useCallback((tab: ResearchTab) => {
    setSelectedTab(tab);
  }, []);

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  return (
    <View style={[styles.root, { paddingTop: insets.top }, style]}>
      {/* Header */}
      <View style={styles.header}>
        {onBack && (
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={24} color={styles.headerIcon.color} />
          </Pressable>
        )}
        <Text variant="title2" style={styles.title}>Research Center</Text>
        <Ionicons name="flask-outline" size={22} color={styles.headerIcon.color} />
      </View>

      {/* Tab pills */}
      <View style={styles.tabRow}>
        {TABS.map((tab) => {
          const isActive = tab === selectedTab;
          return (
            <Pressable
              key={tab}
              onPress={() => handleTabPress(tab)}
              style={isActive ? styles.tabActive : styles.tab}
              accessibilityLabel={`${tab} tab`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={isActive ? styles.tabTextActive : styles.tabText}
              >
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {selectedTab === 'Screener' && (
          <StockScreenerForm
            onApply={onApplyScreener}
            results={screenerResults}
          />
        )}

        {selectedTab === 'Ratings' && (
          <View style={styles.placeholder}>
            <Ionicons name="star-outline" size={48} color={styles.placeholderIcon.color} />
            <Text variant="body" style={styles.placeholderText}>
              Analyst ratings coming soon
            </Text>
          </View>
        )}

        {selectedTab === 'Calendar' && (
          <View style={styles.placeholder}>
            <Ionicons name="calendar-outline" size={48} color={styles.placeholderIcon.color} />
            <Text variant="body" style={styles.placeholderText}>
              Economic calendar coming soon
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

ResearchCenterLayoutComponent.displayName = 'ResearchCenterLayout';

export const ResearchCenterLayout = memo(ResearchCenterLayoutComponent);
export default ResearchCenterLayout;

// ── Styles ───────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    gap: theme.spacing.p3,
  },
  backButton: {
    padding: theme.spacing.p1,
  },
  title: {
    flex: 1,
    color: theme.colors.label,
  },
  headerIcon: {
    color: theme.colors.accent,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p2,
    marginBottom: theme.spacing.p3,
  },
  tab: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  tabActive: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.accent,
  },
  tabText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  tabTextActive: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.sectionGap,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.p16,
    gap: theme.spacing.p3,
  },
  placeholderIcon: {
    color: theme.colors.tertiaryLabel,
  },
  placeholderText: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
}));
