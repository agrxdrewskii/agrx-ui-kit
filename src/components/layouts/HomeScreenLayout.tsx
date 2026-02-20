// src/components/layouts/HomeScreenLayout.tsx
// Tier 2 Layout — Home dashboard with portfolio hero, ATHEX index sparkline,
// market status, quick actions, and watchlist with inline sparklines.

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge, IconButton, Divider, SectionHeader } from '../primitives';
import { ScreenBackground } from '../primitives/ScreenBackground';
import { SparklineChart } from '../charts/composites/SparklineChart';
import type { TimeSeriesPoint } from '../charts/core/chartTypes';
import { TAB_BAR_TOTAL_HEIGHT } from '../navigation/FloatingTabBar';
import { Pressable } from 'react-native';

// ── Types ────────────────────────────────────────────────────────────────────

export interface WatchlistItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  gain: boolean;
  /** 20-point sparkline data for inline chart */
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
  /** User display name */
  userName: string;
  /** Display mode (simple/advanced) */
  mode: 'simple' | 'advanced';
  /** Total portfolio value (formatted) */
  portfolioValue: string;
  /** Daily P&L (formatted with sign) */
  dailyPnl: string;
  /** Daily P&L percentage (formatted) */
  dailyPnlPercent: string;
  /** Whether portfolio is up today */
  isGain: boolean;
  /** FTSE/ATHEX 25 index data with sparkline */
  indexData: IndexData;
  /** Whether ATHEX market is currently open */
  isMarketOpen: boolean;
  /** Quick action buttons */
  quickActions: QuickAction[];
  /** Watchlist items with sparkline data */
  watchlist: WatchlistItem[];
  /** Explore feature items */
  exploreItems: QuickAction[];
  onWatchlistPress: (symbol: string) => void;
  onQuickAction: (route: string) => void;
  onExploreAction: (route: string) => void;
  onNotifications: () => void;
  onSettings: () => void;
}

// ── Watchlist Row ────────────────────────────────────────────────────────────

const WatchlistRow = memo(function WatchlistRow({
  item,
  onPress,
}: {
  item: WatchlistItem;
  onPress: (symbol: string) => void;
}) {
  const handlePress = useCallback(() => onPress(item.symbol), [onPress, item.symbol]);
  const _sparkColor = item.gain ? undefined : undefined; // auto gain/loss from data

  return (
    <Pressable
      style={styles.watchlistItem}
      onPress={handlePress}
      accessibilityLabel={`${item.symbol} ${item.price} ${item.change}`}
      accessibilityRole="button"
    >
      <View style={styles.watchlistLeft}>
        <View style={styles.symbolCircle}>
          <Text variant="headline" style={styles.symbolText}>
            {item.symbol.charAt(0)}
          </Text>
        </View>
        <View style={styles.symbolInfo}>
          <Text variant="headline" style={styles.itemSymbol}>{item.symbol}</Text>
          <Text variant="caption1" style={styles.itemName}>{item.name}</Text>
        </View>
      </View>
      <View style={styles.sparklineContainer}>
        <SparklineChart data={item.sparkline} height={32} strokeWidth={1.5} />
      </View>
      <View style={styles.watchlistRight}>
        <Text variant="headline" style={styles.itemPrice}>{item.price}</Text>
        <Text variant="caption1" style={item.gain ? styles.gain : styles.loss}>
          {item.change}
        </Text>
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
    ({ item }: { item: WatchlistItem }) => (
      <WatchlistRow item={item} onPress={onWatchlistPress} />
    ),
    [onWatchlistPress],
  );

  const ListHeader = useCallback(
    () => (
      <View style={styles.headerContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text variant="subhead" style={styles.greeting}>
              {mode === 'simple' ? 'Welcome back' : 'Good evening'}
            </Text>
            <Text variant="title2" style={styles.name}>{userName}</Text>
          </View>
          <View style={styles.headerActions}>
            {/* Market status indicator */}
            <View style={styles.marketStatus}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: isMarketOpen ? theme.colors.gain : theme.colors.tertiaryLabel },
                ]}
              />
              <Text variant="caption2" style={styles.statusText}>
                {isMarketOpen ? 'ATHEX Open' : 'ATHEX Closed'}
              </Text>
            </View>
            <IconButton name="notifications-outline" onPress={onNotifications} />
            <IconButton name="settings-outline" onPress={onSettings} />
          </View>
        </View>

        {/* Portfolio Hero */}
        <GlassCard variant="hero">
          <Text variant="subhead" style={styles.balanceLabel}>
            {mode === 'simple' ? 'Your Investments' : 'Portfolio Value'}
          </Text>
          <Text variant="display" style={styles.balanceValue}>{portfolioValue}</Text>
          <View style={styles.balanceRow}>
            <Badge variant={isGain ? 'gain' : 'loss'} mono>
              {dailyPnl} ({dailyPnlPercent})
            </Badge>
            <Text variant="caption1" style={styles.balancePeriod}>Today</Text>
          </View>
        </GlassCard>

        {/* FTSE25 Index with Sparkline */}
        <GlassCard>
          <View style={styles.indexRow}>
            <View style={styles.indexLeft}>
              <Ionicons name="analytics" size={18} color={theme.colors.accent} />
              <Text variant="headline" style={styles.indexLabel}>FTSE/ATHEX 25</Text>
            </View>
            <View style={styles.indexSparkline}>
              <SparklineChart data={indexData.sparkline} height={28} strokeWidth={1.5} />
            </View>
            <View style={styles.indexRight}>
              <Text variant="headline" style={styles.indexValue}>{indexData.value}</Text>
              <Text variant="subhead" style={indexData.gain ? styles.gain : styles.loss}>
                {indexData.change}
              </Text>
            </View>
          </View>
        </GlassCard>

        {/* Quick Actions — horizontal pill row */}
        <View style={styles.quickActions}>
          {quickActions.map((action) => (
            <Pressable
              key={action.label}
              style={styles.quickAction}
              onPress={() => onQuickAction(action.route)}
              accessibilityLabel={action.label}
              accessibilityRole="button"
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name={action.icon} size={22} color={theme.colors.accent} />
              </View>
              <Text variant="caption1" style={styles.quickActionLabel}>{action.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Watchlist Section Header */}
        <SectionHeader
          title={mode === 'simple' ? 'Top Stocks' : 'ATHEX Watchlist'}
        />
      </View>
    ),
    [
      mode, userName, portfolioValue, dailyPnl, dailyPnlPercent, isGain,
      indexData, isMarketOpen, quickActions, onQuickAction, onNotifications,
      onSettings, theme,
    ],
  );

  const ListFooter = useCallback(
    () => (
      <View style={styles.footerContent}>
        {/* Explore Section */}
        <SectionHeader title="Explore" />
        <View style={styles.featureGrid}>
          {exploreItems.map((item) => (
            <Pressable
              key={item.label}
              style={styles.featureCard}
              onPress={() => onExploreAction(item.route)}
              accessibilityLabel={item.label}
              accessibilityRole="button"
            >
              <Ionicons name={item.icon} size={24} color={theme.colors.accent} />
              <Text variant="subhead" style={styles.featureLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    ),
    [exploreItems, onExploreAction, theme],
  );

  return (
    <View
      style={styles.root}
      accessibilityLabel="Home screen"
      accessibilityRole="none"
    >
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
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
  },
  statusDot: {
    width: theme.sizes.statusDot,
    height: theme.sizes.statusDot,
    borderRadius: theme.radii.full,
  },
  statusText: {
    color: theme.colors.secondaryLabel,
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
    gap: theme.spacing.p2,
  },
  balancePeriod: {
    color: theme.colors.tertiaryLabel,
  },
  indexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indexLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    flex: 1,
  },
  indexLabel: {
    color: theme.colors.label,
  },
  indexSparkline: {
    width: 64,
    marginHorizontal: theme.spacing.p2,
  },
  indexRight: {
    alignItems: 'flex-end',
  },
  indexValue: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  gain: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  loss: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  quickActionIcon: {
    width: theme.sizes.touchTargetLg,
    height: theme.sizes.touchTargetLg,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accentTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    color: theme.colors.secondaryLabel,
  },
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
  },
  symbolCircle: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accentTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbolText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accent,
  },
  symbolInfo: {
    flex: 1,
  },
  itemSymbol: {
    color: theme.colors.label,
  },
  itemName: {
    color: theme.colors.tertiaryLabel,
  },
  sparklineContainer: {
    width: theme.sizes.sparklineWidth,
  },
  watchlistRight: {
    alignItems: 'flex-end',
    minWidth: 72,
  },
  itemPrice: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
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
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.lg,
    paddingVertical: theme.spacing.p4,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
  },
  featureLabel: {
    color: theme.colors.label,
    textAlign: 'center',
  },
}));
