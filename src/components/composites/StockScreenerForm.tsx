// src/components/composites/StockScreenerForm.tsx
// Tier 1 Composite — Screener filters with sector pills, range inputs, and results table

import React, { memo, useState, useCallback } from 'react';
import { View, ScrollView, Pressable, TextInput } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { GlassCard } from '../primitives/GlassCard';
import { Badge } from '../primitives/Badge';

// ── Types ────────────────────────────────────────────────────────
export interface ScreenerFilter {
  sector?: string;
  minMarketCap?: number;
  maxMarketCap?: number;
  minPE?: number;
  maxPE?: number;
  minDividendYield?: number;
  maxDividendYield?: number;
}

export interface ScreenerResult {
  symbol: string;
  name: string;
  price: number;
  change: number;
  marketCap: string;
  pe: number;
  dividendYield: number;
}

export interface StockScreenerFormProps {
  onApply: (filters: ScreenerFilter) => void;
  results?: ScreenerResult[];
  style?: ViewStyle;
}

// ── Constants ────────────────────────────────────────────────────
const SECTORS = ['All', 'Banking', 'Energy', 'Telecom', 'Gaming', 'Real Estate'] as const;

// ── Stable helpers ───────────────────────────────────────────────
const keyExtractorResult = (item: ScreenerResult) => item.symbol;

const ResultsHeader = memo(function ResultsHeader() {
  return (
    <View style={styles.resultHeader}>
      <Text variant="caption2" style={styles.resultSymbolHeader}>Symbol</Text>
      <Text variant="caption2" style={styles.resultValueHeader}>Price</Text>
      <Text variant="caption2" style={styles.resultValueHeader}>Chg%</Text>
      <Text variant="caption2" style={styles.resultValueHeader}>MCap</Text>
      <Text variant="caption2" style={styles.resultValueHeader}>P/E</Text>
      <Text variant="caption2" style={styles.resultValueHeader}>Yield</Text>
    </View>
  );
});
ResultsHeader.displayName = 'ResultsHeader';

// ── Component ────────────────────────────────────────────────────
function StockScreenerFormComponent({ onApply, results, style }: StockScreenerFormProps) {
  const { theme } = useUnistyles();
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [filters, setFilters] = useState<ScreenerFilter>({});

  const handleSectorPress = useCallback((sector: string) => {
    setSelectedSector(sector);
    setFilters((prev) => ({ ...prev, sector: sector === 'All' ? undefined : sector }));
  }, []);

  const updateFilter = useCallback((key: keyof ScreenerFilter, text: string) => {
    const num = text === '' ? undefined : parseFloat(text);
    setFilters((prev) => ({ ...prev, [key]: num }));
  }, []);

  const handleApply = useCallback(() => {
    onApply(filters);
  }, [onApply, filters]);

  const renderResultItem = useCallback(
    ({ item: r }: { item: ScreenerResult }) => {
      const isPositive = r.change >= 0;
      return (
        <View style={styles.resultRow}>
          <View style={styles.resultSymbolCell}>
            <Text variant="caption1" style={styles.symbolText}>{r.symbol}</Text>
            <Text variant="caption2" style={styles.nameText} numberOfLines={1}>
              {r.name}
            </Text>
          </View>
          <Text variant="caption1" style={styles.resultValue}>
            €{r.price.toFixed(2)}
          </Text>
          <Badge variant={isPositive ? 'gain' : 'loss'} mono>
            {isPositive ? '+' : '−'}{Math.abs(r.change).toFixed(2)}%
          </Badge>
          <Text variant="caption1" style={styles.resultValue}>
            {r.marketCap}
          </Text>
          <Text variant="caption1" style={styles.resultValue}>
            {r.pe.toFixed(1)}
          </Text>
          <Text variant="caption1" style={styles.resultValue}>
            {r.dividendYield.toFixed(1)}%
          </Text>
        </View>
      );
    },
    [],
  );

  return (
    <View style={[styles.wrapper, style]}>
      {/* Filters */}
      <GlassCard>
        <View style={styles.container}>
          <Text variant="headline" style={styles.sectionTitle}>Filters</Text>

          {/* Sector pills */}
          <Text variant="caption1" style={styles.fieldLabel}>Sector</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.pillScroll}
          >
            <View style={styles.pillRow}>
              {SECTORS.map((sector) => {
                const isActive = sector === selectedSector;
                return (
                  <Pressable
                    key={sector}
                    onPress={() => handleSectorPress(sector)}
                    style={isActive ? styles.pillActive : styles.pill}
                    accessibilityLabel={`Filter by ${sector} sector`}
                    accessibilityRole="button"
                  >
                    <Text
                      variant="caption1"
                      style={isActive ? styles.pillTextActive : styles.pillText}
                    >
                      {sector}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>

          {/* Market Cap range */}
          <Text variant="caption1" style={styles.fieldLabel}>Market Cap (€B)</Text>
          <View style={styles.rangeRow}>
            <TextInput
              style={styles.rangeInput(theme)}
              placeholder="Min"
              placeholderTextColor={theme.colors.tertiaryLabel}
              keyboardType="numeric"
              onChangeText={(t) => updateFilter('minMarketCap', t)}
              accessibilityLabel="Minimum market cap"
            />
            <Text variant="caption1" style={styles.rangeDash}>–</Text>
            <TextInput
              style={styles.rangeInput(theme)}
              placeholder="Max"
              placeholderTextColor={theme.colors.tertiaryLabel}
              keyboardType="numeric"
              onChangeText={(t) => updateFilter('maxMarketCap', t)}
              accessibilityLabel="Maximum market cap"
            />
          </View>

          {/* P/E range */}
          <Text variant="caption1" style={styles.fieldLabel}>P/E Ratio</Text>
          <View style={styles.rangeRow}>
            <TextInput
              style={styles.rangeInput(theme)}
              placeholder="Min"
              placeholderTextColor={theme.colors.tertiaryLabel}
              keyboardType="numeric"
              onChangeText={(t) => updateFilter('minPE', t)}
              accessibilityLabel="Minimum P/E ratio"
            />
            <Text variant="caption1" style={styles.rangeDash}>–</Text>
            <TextInput
              style={styles.rangeInput(theme)}
              placeholder="Max"
              placeholderTextColor={theme.colors.tertiaryLabel}
              keyboardType="numeric"
              onChangeText={(t) => updateFilter('maxPE', t)}
              accessibilityLabel="Maximum P/E ratio"
            />
          </View>

          {/* Dividend Yield range */}
          <Text variant="caption1" style={styles.fieldLabel}>Dividend Yield (%)</Text>
          <View style={styles.rangeRow}>
            <TextInput
              style={styles.rangeInput(theme)}
              placeholder="Min"
              placeholderTextColor={theme.colors.tertiaryLabel}
              keyboardType="numeric"
              onChangeText={(t) => updateFilter('minDividendYield', t)}
              accessibilityLabel="Minimum dividend yield"
            />
            <Text variant="caption1" style={styles.rangeDash}>–</Text>
            <TextInput
              style={styles.rangeInput(theme)}
              placeholder="Max"
              placeholderTextColor={theme.colors.tertiaryLabel}
              keyboardType="numeric"
              onChangeText={(t) => updateFilter('maxDividendYield', t)}
              accessibilityLabel="Maximum dividend yield"
            />
          </View>

          {/* Apply button */}
          <Pressable
            onPress={handleApply}
            style={styles.applyButton}
            accessibilityLabel="Apply screener filters"
            accessibilityRole="button"
          >
            <Text variant="body" style={styles.applyButtonText}>
              Apply Filters
            </Text>
          </Pressable>
        </View>
      </GlassCard>

      {/* Results */}
      {results && results.length > 0 && (
        <GlassCard>
          <View style={styles.container}>
            <Text variant="headline" style={styles.sectionTitle}>
              Results ({results.length})
            </Text>
            <View style={styles.resultsScroll}>
              <FlashList
                data={results}
                keyExtractor={keyExtractorResult}

                ListHeaderComponent={ResultsHeader}
                renderItem={renderResultItem}
              />
            </View>
          </View>
        </GlassCard>
      )}
    </View>
  );
}

StockScreenerFormComponent.displayName = 'StockScreenerForm';

export const StockScreenerForm = memo(StockScreenerFormComponent);
export default StockScreenerForm;

// ── Styles ───────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  wrapper: {
    gap: theme.spacing.p4,
  },
  container: {
    gap: theme.spacing.p3,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
  },
  fieldLabel: {
    color: theme.colors.secondaryLabel,
    marginTop: theme.spacing.p1,
  },
  pillScroll: {
    marginVertical: theme.spacing.p1,
  },
  pillRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  pill: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillActive: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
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
  rangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  rangeInput: (t: typeof theme) => ({
    flex: 1,
    height: 40,
    borderRadius: t.radii.md,
    backgroundColor: t.colors.tertiaryBackground,
    paddingHorizontal: t.spacing.p3,
    color: t.colors.label,
    ...t.typography.subhead,
    fontFamily: theme.fontFamily.mono,
  }),
  rangeDash: {
    color: theme.colors.tertiaryLabel,
  },
  applyButton: {
    backgroundColor: theme.colors.accent,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    marginTop: theme.spacing.p2,
  },
  applyButtonText: {
    ...theme.typography.bodyBold,
    color: theme.colors.accentButtonText,
  },
  resultsScroll: {
    maxHeight: 320,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
    gap: theme.spacing.p1,
  },
  resultSymbolHeader: {
    ...theme.typography.caption2SemiBold,
    flex: 1.5,
    color: theme.colors.tertiaryLabel,
  },
  resultValueHeader: {
    ...theme.typography.caption2SemiBold,
    flex: 1,
    color: theme.colors.tertiaryLabel,
    textAlign: 'right',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
    gap: theme.spacing.p1,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  resultSymbolCell: {
    flex: 1.5,
    gap: theme.spacing.p0_5,
  },
  symbolText: {
    ...theme.typography.caption1Bold,
    color: theme.colors.label,
  },
  nameText: {
    color: theme.colors.tertiaryLabel,
  },
  resultValue: {
    flex: 1,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
    textAlign: 'right',
  },
}));
