// src/components/layouts/CuratedPortfoliosScreenLayout.tsx
// Tier 2 Layout - Curated portfolios browse screen with category filter

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { PortfolioCard } from '../composites/PortfolioCard';
import type { CuratedPortfolioData, PortfolioTheme } from '../composites/PortfolioCard';

// ── Props ────────────────────────────────────────────────────────────

export interface CuratedPortfoliosScreenLayoutProps {
  portfolios: CuratedPortfolioData[];
  onPortfolioPress?: (id: string) => void;
  onBack?: () => void;
}

// ── Category filter ──────────────────────────────────────────────────

type Category = 'all' | PortfolioTheme;

const CATEGORIES: readonly { key: Category; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'blue_chips', label: 'Blue Chips' },
  { key: 'dividend', label: 'Dividend' },
  { key: 'growth', label: 'Growth' },
  { key: 'top_performers', label: 'Top Performers' },
] as const;

// ── Component ────────────────────────────────────────────────────────

function CuratedPortfoliosScreenLayoutComponent({
  portfolios,
  onPortfolioPress,
  onBack,
}: CuratedPortfoliosScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleCategoryPress = useCallback((cat: Category) => {
    setSelectedCategory(cat);
  }, []);

  const handlePortfolioPress = useCallback(
    (id: string) => {
      onPortfolioPress?.(id);
    },
    [onPortfolioPress],
  );

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return portfolios;
    return portfolios.filter((p) => p.theme === selectedCategory);
  }, [portfolios, selectedCategory]);

  const renderPortfolioItem = useCallback(
    ({ item }: { item: CuratedPortfolioData }) => (
      <PortfolioCard portfolio={item} onPress={handlePortfolioPress} />
    ),
    [handlePortfolioPress],
  );

  const portfolioKeyExtractor = useCallback(
    (item: CuratedPortfolioData) => item.id,
    [],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          {onBack && (
            <Pressable
              onPress={handleBack}
              style={styles.backButton}
              accessibilityLabel="Go back"
              accessibilityRole="button"
            >
              <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
            </Pressable>
          )}
          <Ionicons name="briefcase-outline" size={26} color={theme.colors.accent} />
          <Text variant="largeTitle" style={styles.title}>Curated Portfolios</Text>
        </View>
        <Text variant="body" style={styles.subtitle}>
          Invest in themed collections of Greek stocks
        </Text>
      </View>

      {/* Category pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pillsContent}
        style={styles.pillsScroll}
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.key;
          return (
            <Pressable
              key={cat.key}
              style={[styles.pill, active && styles.pillActive]}
              onPress={() => handleCategoryPress(cat.key)}
              accessibilityLabel={`Filter by ${cat.label}`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={active ? styles.pillTextActive : styles.pillText}
              >
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Portfolio list */}
      <View style={styles.list}>
        <FlashList
          data={filtered}
          renderItem={renderPortfolioItem}
          keyExtractor={portfolioKeyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: insets.bottom + 24 }} />}
        />
      </View>
    </View>
  );
}

CuratedPortfoliosScreenLayoutComponent.displayName = 'CuratedPortfoliosScreenLayout';
export const CuratedPortfoliosScreenLayout = memo(CuratedPortfoliosScreenLayoutComponent);

// ── Styles ───────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.p6,
    paddingTop: theme.spacing.p4,
    gap: theme.spacing.p2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p4,
  },
  title: {
    color: theme.colors.label,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  subtitle: {
    color: theme.colors.secondaryLabel,
  },
  pillsScroll: {
    flexGrow: 0,
    marginTop: theme.spacing.p4,
  },
  pillsContent: {
    paddingHorizontal: theme.spacing.p6,
    gap: theme.spacing.p2,
  },
  pill: {
    paddingHorizontal: theme.spacing.p6,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillActive: {
    backgroundColor: theme.colors.accent,
  },
  pillText: {
    color: theme.colors.secondaryLabel,
  },
  pillTextActive: {
    color: theme.colors.accentButtonText,
  },
  list: {
    flex: 1,
    marginTop: theme.spacing.p4,
  },
  listContent: {
    paddingHorizontal: theme.spacing.p6,
    gap: theme.spacing.p4,
  },
}));
