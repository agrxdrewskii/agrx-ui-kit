// src/components/layouts/TemplateLibraryLayout.tsx
// Tier 2 Layout — Template browser screen with category filter

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import {
  StrategyTemplateCard,
  type StrategyTemplate,
} from '../composites/StrategyTemplateCard';

// Re-export for consumers
export type { StrategyTemplate };

type CategoryFilter = 'all' | 'bullish' | 'bearish' | 'neutral' | 'volatile';

const CATEGORY_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'bullish', label: 'Bullish' },
  { value: 'bearish', label: 'Bearish' },
  { value: 'neutral', label: 'Neutral' },
  { value: 'volatile', label: 'Volatile' },
];

export interface TemplateLibraryLayoutProps {
  templates: StrategyTemplate[];
  onSelectTemplate?: (id: string) => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function TemplateLibraryLayoutComponent({
  templates,
  onSelectTemplate,
  onBack,
  style,
}: TemplateLibraryLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all');

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleCategoryPress = useCallback((cat: CategoryFilter) => {
    setSelectedCategory(cat);
  }, []);

  const handleSelectTemplate = useCallback(
    (id: string) => {
      onSelectTemplate?.(id);
    },
    [onSelectTemplate],
  );

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'all') return templates;
    return templates.filter((t) => t.category === selectedCategory);
  }, [templates, selectedCategory]);

  const renderTemplateItem = useCallback(
    ({ item: template }: { item: StrategyTemplate }) => (
      <StrategyTemplateCard
        template={template}
        onSelect={handleSelectTemplate}
      />
    ),
    [handleSelectTemplate],
  );

  const keyExtractorTemplate = useCallback(
    (item: StrategyTemplate) => item.id,
    [],
  );

  const ListEmpty = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="layers-outline"
          size={48}
          color={theme.colors.tertiaryLabel}
        />
        <Text variant="headline" style={styles.emptyTitle}>
          No templates found
        </Text>
        <Text variant="caption1" style={styles.emptySubtitle}>
          Try a different category filter
        </Text>
      </View>
    ),
    [theme.colors.tertiaryLabel],
  );

  const ListFooter = useCallback(
    () => <View style={{ height: insets.bottom + theme.spacing.p6 }} />,
    [insets.bottom, theme.spacing.p6],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }, style]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          hitSlop={8}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color={theme.colors.label}
          />
        </Pressable>
        <Text variant="title2" style={styles.headerTitle}>
          Strategy Templates
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Category filter pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pillRow}
        style={styles.pillScroll}
      >
        {CATEGORY_OPTIONS.map((opt) => {
          const active = opt.value === selectedCategory;
          return (
            <Pressable
              key={opt.value}
              onPress={() => handleCategoryPress(opt.value)}
              style={[styles.pill, active && styles.pillActive]}
              accessibilityLabel={`Filter by ${opt.label}`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={active ? styles.pillTextActive : styles.pillText}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Template list */}
      <View style={styles.list}>
        <FlashList
          data={filteredTemplates}
          renderItem={renderTemplateItem}
          keyExtractor={keyExtractorTemplate}
          ListEmptyComponent={ListEmpty}
          ListFooterComponent={ListFooter}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

TemplateLibraryLayoutComponent.displayName = 'TemplateLibraryLayout';

export const TemplateLibraryLayout = memo(TemplateLibraryLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  headerTitle: {
    color: theme.colors.headingPrimary,
  },
  headerSpacer: {
    width: 24,
  },
  pillScroll: {
    flexGrow: 0,
    marginBottom: theme.spacing.p3,
  },
  pillRow: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p2,
    flexDirection: 'row',
  },
  pill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillActive: {
    backgroundColor: theme.colors.accent,
  },
  pillText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  pillTextActive: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  list: {
    flex: 1,
    paddingHorizontal: theme.spacing.p4,
  },
  listContent: {
    gap: theme.spacing.p3,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: theme.spacing.p12,
    gap: theme.spacing.p3,
  },
  emptyTitle: {
    color: theme.colors.label,
  },
  emptySubtitle: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
}));
