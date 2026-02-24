// src/components/layouts/HomeScreenLayout.tsx
// Tier 2 Layout — Home dashboard with portfolio hero, ATHEX index, quick actions, watchlist.

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Text, GlassCard, Badge, IconButton, Divider, SectionHeader } from '../primitives';
import { ScreenBackground } from '../primitives/ScreenBackground';
import { SparklineChart } from '../charts/composites/SparklineChart';
import type { TimeSeriesPoint } from '../charts/core/chartTypes';
import { TAB_BAR_TOTAL_HEIGHT } from '../navigation/FloatingTabBar';

// ── Types ────────────────────────────────────────────────────────────────────

export interface WatchlistItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  gain: boolean;
  sparkline: TimeSeriesPoint[];
}

export interface QuickAction {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  route: string;
}

export interface IndexData {
  value: string;
  change: string;
  gain: boolean;
  sparkline: TimeSeriesPoint[];
}

export interface HomeScreenLayoutProps {
  userName: string;
  mode: 'simple' | 'advanced';
  portfolioValue: string;
  dailyPnl: string;
  dailyPnlPercent: string;
  isGain: boolean;
  indexData: IndexData;
  isMarketOpen: boolean;
  quickActions: QuickAction[];
  watchlist: WatchlistItem[];
  exploreItems: QuickAction[];
  onWatchlistPress: (symbol: string) => void;
  onQuickAction: (route: string) => void;
  onExploreAction: (route: string) => void;
  onNotifications: () => void;
  onSettings: () => void;
}

// ── Symbol color map (cycles through brand palette) ──────────────────────────

const SYMBOL_COLORS: ReadonlyArray<[string, string]> = [
  ['rgba(0,143,173,0.18)', '#00A9CD'],  // azure
  ['rgba(171,120,247,0.18)', '#AB78F7'], // purple
  ['rgba(29,180,106,0.18)', '#1DB46A'],  // green
  ['rgba(209,133,1,0.18)', '#D18501'],   // amber
  ['rgba(202,112,208,0.18)', '#CA70D0'], // pink
];

function symbolColor(symbol: string): [string, string] {
  let hash = 0;
  for (let i = 0; i < symbol.length; i++) hash = (hash * 31 + symbol.charCodeAt(i)) & 0xffff;
  return SYMBOL_COLORS[hash % SYMBOL_COLORS.length] as [string, string];
}

// ── Quick action icon bg map ──────────────────────────────────────────────

const ACTION_ICON_COLORS: ReadonlyArray<string> = [
  'rgba(0,169,205,0.15)',   // azure tint
  'rgba(171,120,247,0.15)', // purple tint
  'rgba(29,180,106,0.15)',  // green tint
  'rgba(202,112,208,0.15)', // pink tint
];

const ACTION_FG_COLORS: ReadonlyArray<string> = [
  '#00A9CD',
  '#AB78F7',
  '#1DB46A',
  '#CA70D0',
];

// ── Watchlist Row ────────────────────────────────────────────────────────────

const WatchlistRow = memo(function WatchlistRow({
  item,
  onPress,
  index,
}: {
  item: WatchlistItem;
  onPress: (symbol: string) => void;
  index: number;
}) {
  const { theme } = useUnistyles();
  const handlePress = useCallback(() => onPress(item.symbol), [onPress, item.symbol]);
  const [bgColor, fgColor] = symbolColor(item.symbol);

  return (
    <Pressable
      style={styles.watchlistItem}
      onPress={handlePress}
      accessibilityLabel={`${item.symbol} ${item.price} ${item.change}`}
      accessibilityRole="button"
    >
      {/* Left: symbol badge + info */}
      <View style={styles.watchlistLeft}>
        <View style={[styles.symbolCircle, { backgroundColor: bgColor }]}>
          <Text variant="headline" style={{ fontFamily: theme.fontFamily.bold, color: fgColor }}>
            {item.symbol.charAt(0)}
          </Text>
        </View>
        <View style={styles.symbolInfo}>
          <Text variant="headline" style={styles.itemSymbol}>{item.symbol}</Text>
          <Text variant="caption1" style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        </View>
      </View>

      {/* Center: sparkline */}
      <View style={styles.sparklineContainer}>
        <SparklineChart data={item.sparkline} height={34} strokeWidth={1.5} />
      </View>

      {/* Right: price + change */}
      <View style={styles.watchlistRight}>
        <Text variant="headline" style={styles.itemPrice}>{item.price}</Text>
        <View style={[styles.changePill, { backgroundColor: item.gain ? theme.colors.gainTint : theme.colors.lossTint }]}>
          <Text variant="caption2" style={item.gain ? styles.gain : styles.loss}>
            {item.change}
          </Text>
        </View>
      </View>
    </Pressable>
  );
});

WatchlistRow.displayName = 'HomeScreenLayout_WatchlistRow';

// ── Key Extractor ────────────────────────────────────────────────────────────

const watchlistKeyExtractor = (item: WatchlistItem) => item.symbol;

// ── Component ────────────────────────────────────────────────────────────────

function HomeScreenLayoutComponent({
  userName,
  mode,
  portfolioValue,
  dailyPnl,
  dailyPnlPercent,
  isGain,
  indexData,
  isMarketOpen,
  quickActions,
  watchlist,
  exploreItems,
  onWatchlistPress,
  onQuickAction,
  onExploreAction,
  onNotifications,
  onSettings,
}: HomeScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const renderWatchlistItem = useCallback(
    ({ item, index }: { item: WatchlistItem; index: number }) => (
      <WatchlistRow item={item} onPress={onWatchlistPress} index={index} />
    ),
    [onWatchlistPress],
  );

  // Greeting based on time of day
  const hour = new Date().getHours();
  const greeting =
    mode === 'simple'
      ? 'Welcome back'
      : hour < 12
        ? 'Good morning'
        : hour < 18
          ? 'Good afternoon'
          : 'Good evening';

  const ListHeader = useCallback(
    () => (
      <View style={styles.headerContent}>

        {/* ── Top bar ───────────────────────────────────────────────── */}
        <View style={styles.header}>
          <View>
            <Text variant="subhead" style={styles.greeting}>{greeting},</Text>
            <Text variant="title2" style={styles.name}>{userName}</Text>
          </View>
          <View style={styles.headerActions}>
            <View style={[styles.marketStatus, { backgroundColor: isMarketOpen ? theme.colors.gainTint : theme.colors.tertiaryBackground }]}>
                <View style={[styles.statusDot, { backgroundColor: isMarketOpen ? theme.colors.gain : theme.colors.tertiaryLabel }]} />
                <Text variant="caption2" style={{ fontFamily: theme.fontFamily.medium, color: isMarketOpen ? theme.colors.gain : theme.colors.secondaryLabel }}>
                  {isMarketOpen ? 'Open' : 'Closed'}
                </Text>
              </View>
            <IconButton name="notifications-outline" onPress={onNotifications} />
            <IconButton name="settings-outline" onPress={onSettings} />
          </View>
        </View>

        {/* ── Portfolio Hero Card ───────────────────────────────────── */}
          <GlassCard variant="hero" style={styles.heroCard}>
            <Text variant="subhead" style={styles.balanceLabel}>
              {mode === 'simple' ? 'Your Investments' : 'Portfolio Value'}
            </Text>
            <Text variant="display" style={styles.balanceValue}>{portfolioValue}</Text>
            <View style={styles.balanceRow}>
              <View style={[styles.pnlBadge, { backgroundColor: isGain ? theme.colors.gainTint : theme.colors.lossTint }]}>
                <Ionicons
                  name={isGain ? 'trending-up' : 'trending-down'}
                  size={14}
                  color={isGain ? theme.colors.gain : theme.colors.loss}
                />
                <Text variant="caption1" style={isGain ? styles.gainText : styles.lossText}>
                  {dailyPnl}  {dailyPnlPercent}
                </Text>
              </View>
              <Text variant="caption2" style={styles.balancePeriod}>Today</Text>
            </View>
          </GlassCard>

        {/* ── FTSE/ATHEX Index Card ─────────────────────────────────── */}
        <GlassCard style={styles.indexCard}>
          <View style={styles.indexRow}>
            <View style={styles.indexIconWrap}>
              <Ionicons name="analytics" size={20} color={theme.colors.accent} />
            </View>
            <View style={styles.indexInfo}>
              <Text variant="caption1" style={styles.indexSubLabel}>FTSE/ATHEX 25</Text>
              <Text variant="headline" style={styles.indexValue}>{indexData.value}</Text>
            </View>
            <View style={styles.indexSparkline}>
              <SparklineChart data={indexData.sparkline} height={32} strokeWidth={1.5} />
            </View>
            <View style={[styles.indexBadge, { backgroundColor: indexData.gain ? theme.colors.gainTint : theme.colors.lossTint }]}>
              <Text variant="caption1" style={indexData.gain ? styles.gainText : styles.lossText}>
                {indexData.change}
              </Text>
            </View>
          </View>
        </GlassCard>

        {/* ── Quick Actions ─────────────────────────────────────────── */}
          <View style={styles.quickActions}>
            {quickActions.map((action, i) => {
              const bgColor = ACTION_ICON_COLORS[i % ACTION_ICON_COLORS.length] as string;
              const fgColor = ACTION_FG_COLORS[i % ACTION_FG_COLORS.length] as string;
              return (
                <Pressable
                  key={action.label}
                  style={styles.quickAction}
                  onPress={() => onQuickAction(action.route)}
                  accessibilityLabel={action.label}
                  accessibilityRole="button"
                >
                  <View style={[styles.quickActionIcon, { backgroundColor: bgColor }]}>
                    <Ionicons name={action.icon} size={22} color={fgColor} />
                  </View>
                  <Text variant="caption1" style={styles.quickActionLabel}>{action.label}</Text>
                </Pressable>
              );
            })}
          </View>

        {/* ── Watchlist Section Header ──────────────────────────────── */}
        <SectionHeader
          title={mode === 'simple' ? 'Top Stocks' : 'ATHEX Watchlist'}
        />
      </View>
    ),
    [
      greeting, mode, userName, portfolioValue, dailyPnl, dailyPnlPercent, isGain,
      indexData, isMarketOpen, quickActions, onQuickAction, onNotifications,
      onSettings, theme,
    ],
  );

    const ListFooter = useCallback(
      () => (
        <View style={styles.footerContent}>
          {/* ── Explore Section ─────────────────────────────────────── */}
          <SectionHeader title="Explore" />
          <View style={styles.featureGrid}>
            {exploreItems.map((item, i) => {
              const bgColor = ACTION_ICON_COLORS[i % ACTION_ICON_COLORS.length] as string;
              const fgColor = ACTION_FG_COLORS[i % ACTION_FG_COLORS.length] as string;
              return (
                <Pressable
                  key={item.label}
                  style={styles.featureCard}
                  onPress={() => onExploreAction(item.route)}
                  accessibilityLabel={item.label}
                  accessibilityRole="button"
                >
                  <View style={[styles.featureIconWrap, { backgroundColor: bgColor }]}>
                    <Ionicons name={item.icon} size={22} color={fgColor} />
                  </View>
                  <Text variant="subhead" style={styles.featureLabel}>{item.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ),
      [exploreItems, onExploreAction],
    );

  return (
    <View style={styles.root} accessibilityLabel="Home screen" accessibilityRole="none">
      <ScreenBackground />
      <FlashList
        data={watchlist}
        renderItem={renderWatchlistItem}
        keyExtractor={watchlistKeyExtractor}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        ItemSeparatorComponent={Divider}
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

HomeScreenLayoutComponent.displayName = 'HomeScreenLayout';

export const HomeScreenLayout = memo(HomeScreenLayoutComponent);

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  // ── Top bar ──
  headerContent: {
    gap: theme.spacing.p4,
    marginBottom: theme.spacing.p2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: theme.colors.secondaryLabel,
  },
  name: {
    color: theme.colors.headingPrimary,
    marginTop: theme.spacing.p0_5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  marketStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.full,
  },
  statusDot: {
    width: theme.sizes.statusDot,
    height: theme.sizes.statusDot,
    borderRadius: theme.radii.full,
  },
  statusText: {
    fontFamily: theme.fontFamily.medium,
  },

    // ── Hero card ──
    heroCard: {
      gap: theme.spacing.p3,
    },
  balanceLabel: {
    color: theme.colors.secondaryLabel,
  },
  balanceValue: {
    color: theme.colors.headingPrimary,
    fontFamily: theme.fontFamily.mono,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  pnlBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.full,
  },
  gainText: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  lossText: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  balancePeriod: {
    color: theme.colors.tertiaryLabel,
  },

  // ── Index card ──
  indexCard: {
    paddingVertical: theme.spacing.p3,
  },
  indexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  indexIconWrap: {
    width: 36,
    height: 36,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.accentTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexInfo: {
    flex: 1,
    gap: 2,
  },
  indexSubLabel: {
    color: theme.colors.secondaryLabel,
  },
  indexValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  indexSparkline: {
    width: 72,
  },
  indexBadge: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p0_5 + 2,
    borderRadius: theme.radii.full,
  },

  // Shared gain/loss
  gain: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  loss: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },

  // ── Quick Actions ──
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    alignItems: 'center',
    gap: theme.spacing.p2,
    flex: 1,
  },
  quickActionIcon: {
    width: theme.sizes.touchTargetLg,
    height: theme.sizes.touchTargetLg,
    borderRadius: theme.radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },

  // ── Watchlist ──
  watchlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  watchlistLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    flex: 1,
    minWidth: 0,
  },
  symbolCircle: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  symbolText: {
    fontFamily: theme.fontFamily.bold,
  },
  symbolInfo: {
    flex: 1,
    minWidth: 0,
  },
  itemSymbol: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.semiBold,
  },
  itemName: {
    color: theme.colors.tertiaryLabel,
  },
  sparklineContainer: {
    width: theme.sizes.sparklineWidth + 8,
    flexShrink: 0,
  },
  watchlistRight: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
    minWidth: 72,
  },
  itemPrice: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  changePill: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: 2,
    borderRadius: theme.radii.full,
  },

  // ── Footer / Explore ──
  footerContent: {
    gap: theme.spacing.p3,
    marginTop: theme.spacing.p4,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p3,
  },
    featureCard: {
      flexBasis: '47%',
      flexGrow: 1,
      borderRadius: theme.radii.lg,
      overflow: 'hidden',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.cardBorder,
      backgroundColor: theme.colors.secondaryBackground,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.p3,
      paddingHorizontal: theme.spacing.p4,
      paddingVertical: theme.spacing.p4,
    },
    featureIconWrap: {
      width: 40,
      height: 40,
      borderRadius: theme.radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    featureLabel: {
      color: theme.colors.label,
      fontFamily: theme.fontFamily.medium,
      flexShrink: 1,
    },
  }));
