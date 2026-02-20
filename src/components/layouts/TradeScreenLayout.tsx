// src/components/layouts/TradeScreenLayout.tsx
// Tier 2 Layout — ATHEX market browse with search, sector filters, top gainers,
// and stock table with inline sparklines.

import React, { memo, useCallback, useMemo, useState } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, IconButton, SearchBar, SectionHeader } from '../primitives';
import { ScreenBackground } from '../primitives/ScreenBackground';
import { SparklineChart } from '../charts/composites/SparklineChart';
import type { TimeSeriesPoint } from '../charts/core/chartTypes';
import { TAB_BAR_TOTAL_HEIGHT } from '../navigation/FloatingTabBar';

// ── Types ────────────────────────────────────────────────────────────────────

export type Sector = 'All' | 'Banking' | 'Energy' | 'Telecom' | 'Gaming' | 'Industrial';

export interface MarketItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  gain: boolean;
  sector: Sector;
  vol: string;
  /** 20-point sparkline data for inline chart */
  sparkline: TimeSeriesPoint[];
}

type MarketSortBy = 'change' | 'volume' | 'name';

export interface TradeScreenLayoutProps {
  mode: 'simple' | 'advanced';
  sectors: Sector[];
  markets: MarketItem[];
  onMarketPress: (symbol: string) => void;
  onOptionsPress: () => void;
  onFuturesPress: () => void;
}

// ── Market Row ───────────────────────────────────────────────────────────────

const MarketRow = memo(function MarketRow({
  item,
  onPress,
}: {
  item: MarketItem;
  onPress: (symbol: string) => void;
}) {
  const { theme } = useUnistyles();
  const handlePress = useCallback(() => onPress(item.symbol), [onPress, item.symbol]);

  return (
    <Pressable
      style={styles.marketRow}
      onPress={handlePress}
      accessibilityLabel={`${item.symbol} ${item.price} ${item.change}`}
      accessibilityRole="button"
    >
      <View style={styles.marketLeft}>
        <View style={styles.symbolDot}>
          <Text variant="caption2" style={styles.dotText}>
            {item.symbol.charAt(0)}
          </Text>
        </View>
        <View style={styles.marketInfo}>
          <Text variant="subhead" style={styles.marketSymbol}>{item.symbol}</Text>
          <Text variant="caption2" style={styles.marketName}>{item.name}</Text>
        </View>
      </View>
      <View style={styles.sparklineCell}>
        <SparklineChart data={item.sparkline} height={28} strokeWidth={1.5} />
      </View>
      <Text variant="subhead" style={styles.marketPrice}>{item.price}</Text>
      <View
        style={[
          styles.changePill,
          { backgroundColor: item.gain ? theme.colors.gain : theme.colors.loss },
        ]}
      >
        <Text variant="caption1" style={styles.changeText}>{item.change}</Text>
      </View>
    </Pressable>
  );
});

MarketRow.displayName = 'TradeScreenLayout_MarketRow';

// ── Key Extractors ───────────────────────────────────────────────────────────

const marketKeyExtractor = (item: MarketItem) => item.symbol;

// ── Component ────────────────────────────────────────────────────────────────

function TradeScreenLayoutComponent({
  mode,
  sectors,
  markets,
  onMarketPress,
  onOptionsPress,
  onFuturesPress,
}: TradeScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [activeSector, setActiveSector] = useState<Sector>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<MarketSortBy>('change');

  const filteredMarkets = useMemo(() => {
    let result = activeSector === 'All'
      ? markets
      : markets.filter((m) => m.sector === activeSector);

    if (searchQuery.length > 0) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) => m.symbol.toLowerCase().includes(q) || m.name.toLowerCase().includes(q),
      );
    }

    // Sort
    return [...result].sort((a, b) => {
      if (sortBy === 'change') {
        return Math.abs(parseFloat(b.change)) - Math.abs(parseFloat(a.change));
      }
      if (sortBy === 'volume') {
        const parseVol = (v: string) => {
          const num = parseFloat(v);
          return v.includes('M') ? num * 1000 : num;
        };
        return parseVol(b.vol) - parseVol(a.vol);
      }
      return a.symbol.localeCompare(b.symbol);
    });
  }, [activeSector, markets, searchQuery, sortBy]);

  const topGainers = useMemo(
    () =>
      [...markets]
        .filter((m) => m.gain)
        .sort((a, b) => parseFloat(b.change) - parseFloat(a.change))
        .slice(0, 3),
    [markets],
  );

  const renderMarketItem = useCallback(
    ({ item }: { item: MarketItem }) => <MarketRow item={item} onPress={onMarketPress} />,
    [onMarketPress],
  );

  const handleClearSearch = useCallback(() => setSearchQuery(''), []);

  const ListHeader = useCallback(
    () => (
      <View style={styles.listHeaderContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="title1" style={styles.title}>
            {mode === 'simple' ? 'Stocks' : 'ATHEX Markets'}
          </Text>
          <View style={styles.headerActions}>
            <IconButton name="options-outline" onPress={onOptionsPress} />
            <IconButton name="bar-chart-outline" onPress={onFuturesPress} />
          </View>
        </View>

        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onClear={handleClearSearch}
          placeholder={mode === 'simple' ? 'Search stocks...' : 'Search ATHEX...'}
        />

        {/* Sector pills + sort */}
        <View style={styles.filterRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pills}
            style={styles.pillsScroll}
          >
            {sectors.map((sector) => {
              const isActive = activeSector === sector;
              return (
                <Pressable
                  key={sector}
                  onPress={() => setActiveSector(sector)}
                  style={[
                    styles.pill,
                    { backgroundColor: isActive ? theme.colors.accent : theme.colors.tertiaryBackground },
                  ]}
                  accessibilityLabel={`Filter by ${sector}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                >
                  <Text
                    variant="subhead"
                    style={isActive
                      ? { ...theme.typography.subheadSemiBold, color: theme.colors.accentButtonText }
                      : { color: theme.colors.label }
                    }
                  >
                    {sector}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Sort toggle */}
          <Pressable
            onPress={() => {
              const order: MarketSortBy[] = ['change', 'volume', 'name'];
              const idx = order.indexOf(sortBy);
              setSortBy(order[(idx + 1) % order.length]!);
            }}
            style={styles.sortButton}
            accessibilityLabel={`Sort by ${sortBy}`}
            accessibilityRole="button"
          >
            <Ionicons name="swap-vertical-outline" size={16} color={theme.colors.secondaryLabel} />
            <Text variant="caption2" style={styles.sortLabel}>
              {sortBy === 'change' ? '%' : sortBy === 'volume' ? 'Vol' : 'A-Z'}
            </Text>
          </Pressable>
        </View>

        {/* Top Gainers */}
        <SectionHeader title={mode === 'simple' ? 'Hot Right Now' : 'Top Gainers'} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.movers}
        >
          {topGainers.map((item) => (
            <Pressable
              key={item.symbol}
              onPress={() => onMarketPress(item.symbol)}
              accessibilityLabel={`${item.symbol} ${item.change}`}
              accessibilityRole="button"
            >
              <GlassCard>
                <View style={styles.moverCard}>
                  <View style={styles.moverSparkline}>
                    <SparklineChart data={item.sparkline} height={32} strokeWidth={1.5} />
                  </View>
                  <Text variant="caption1" style={styles.moverSymbol}>{item.symbol}</Text>
                  <Text variant="headline" style={styles.moverPrice}>{item.price}</Text>
                  <Text variant="caption1" style={styles.moverGain}>{item.change}</Text>
                </View>
              </GlassCard>
            </Pressable>
          ))}
        </ScrollView>

        {/* Market List Header */}
        <SectionHeader
          title={activeSector === 'All' ? 'All Stocks' : activeSector}
        />
      </View>
    ),
    [
      mode, searchQuery, handleClearSearch, sectors, activeSector, topGainers,
      sortBy, onMarketPress, onOptionsPress, onFuturesPress, theme,
    ],
  );

  return (
    <View
      style={styles.root}
      accessibilityLabel="Trade screen"
      accessibilityRole="none"
    >
      <ScreenBackground />
      <FlashList
        data={filteredMarkets}
        renderItem={renderMarketItem}
        keyExtractor={marketKeyExtractor}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={{
          paddingTop: insets.top + theme.spacing.p4,
          paddingBottom: TAB_BAR_TOTAL_HEIGHT + insets.bottom + theme.spacing.p4,
          paddingHorizontal: theme.spacing.screenPx,
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

TradeScreenLayoutComponent.displayName = 'TradeScreenLayout';

export const TradeScreenLayout = memo(TradeScreenLayoutComponent);

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listHeaderContent: {
    gap: theme.spacing.p3,
    marginBottom: theme.spacing.p2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: theme.colors.headingPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  pillsScroll: {
    flex: 1,
  },
  pills: {
    gap: theme.spacing.p2,
  },
  pill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p2,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.sm,
  },
  sortLabel: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.semiBold,
  },
  movers: {
    gap: theme.spacing.p3,
  },
  moverCard: {
    width: 120,
    gap: theme.spacing.p1,
  },
  moverSparkline: {
    height: theme.sizes.avatarSm,
    marginBottom: theme.spacing.p1,
  },
  moverSymbol: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  moverPrice: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  moverGain: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  marketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    gap: theme.spacing.p2,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.separator,
  },
  marketLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    flex: 1,
  },
  symbolDot: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accentTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotText: {
    ...theme.typography.caption2Bold,
    color: theme.colors.accent,
  },
  marketInfo: {
    flex: 1,
  },
  marketSymbol: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.label,
  },
  marketName: {
    color: theme.colors.tertiaryLabel,
  },
  sparklineCell: {
    width: 48,
  },
  marketPrice: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
    minWidth: 56,
    textAlign: 'right',
  },
  changePill: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    minWidth: 68,
    alignItems: 'center',
  },
  changeText: {
    ...theme.typography.caption1Bold,
    color: theme.colors.accentButtonText,
    fontFamily: theme.fontFamily.mono,
  },
}));
