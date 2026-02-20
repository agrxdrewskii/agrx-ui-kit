// src/components/layouts/PortfolioScreenLayout.tsx
// Tier 2 Layout — Full portfolio screen composition, all data via props

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, Easing } from 'react-native-reanimated';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBackground } from '../primitives/ScreenBackground';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TAB_BAR_TOTAL_HEIGHT } from '../navigation/FloatingTabBar';
import { Text, Button, Pill, EmptyState } from '../primitives';
import { PortfolioValueSummary } from '../composites/PortfolioValueSummary';
import type { PnlMode } from '../composites/PortfolioValueSummary';
import { PerformanceChart } from '../composites/PerformanceChart';
import { DonutChart } from '../charts/composites/DonutChart';
import type { AllocationSlice } from '../charts/core/chartTypes';
import { HoldingsListItem } from '../composites/HoldingsListItem';
import type { StockHolding } from '../composites/HoldingsListItem';
import { OptionsPositionListItem } from '../composites/OptionsPositionListItem';
import type { OptionsPosition } from '../composites/OptionsPositionListItem';
import { FuturesPositionListItem } from '../composites/FuturesPositionListItem';
import type { FuturesPosition } from '../composites/FuturesPositionListItem';
import {
  TransactionHistoryRow,
  TransactionHistoryHeader,
} from '../composites/TransactionHistoryRow';
import type { Transaction } from '../composites/TransactionHistoryRow';
import { DividendCard } from '../composites/DividendCard';
import type { LatestDividend } from '../composites/DividendCard';
import { HeaderWithTabs } from './HeaderWithTabs';
import type { PortfolioTab } from './HeaderWithTabs';
import { PortfolioHealthIndicator } from '../composites/PortfolioHealthIndicator';

export type {
  StockHolding,
  OptionsPosition,
  FuturesPosition,
  Transaction,
  LatestDividend,
  PortfolioTab,
};

// ── Transaction filter type ───────────────────────────────────────────────
export type TransactionFilter = 'all' | 'trades' | 'dividends' | 'deposits' | 'withdrawals';

// ── Union item types for FlashList ────────────────────────────────────
type PortfolioListItem =
  | { type: 'stock'; data: StockHolding }
  | { type: 'option'; data: OptionsPosition }
  | { type: 'future'; data: FuturesPosition }
  | { type: 'dividend'; data: { latest?: LatestDividend; total: number } }
  | { type: 'health'; data: null }
  | { type: 'quickActions'; data: null }
  | { type: 'txHeader'; data: null }
  | { type: 'txFilter'; data: null }
  | { type: 'transaction'; data: Transaction }
  | { type: 'emptyCopied'; data: null };

export interface PortfolioScreenLayoutProps {
  totalValue: number;
  cashAvailable?: number;
  lastUpdated?: Date;
  dailyPnl: number;
  totalPnl: number;
  dailyPnlPercent?: number;
  totalPnlPercent?: number;
  chartData: Array<{ timestamp: number; value: number }>;
  stockHoldings: StockHolding[];
  optionsPositions: OptionsPosition[];
  futuresPositions: FuturesPosition[];
  transactions: Transaction[];
  latestDividend?: LatestDividend;
  totalDividends: number;
  onExportTransactions: () => void;
  /** Allocation slices for donut chart */
  allocationSlices?: AllocationSlice[];
  /** Portfolio health data */
  portfolioHealth?: {
    diversificationScore: number;
    riskLevel: 'low' | 'medium' | 'high';
    topHoldingPercent: number;
    assetClasses: number;
  };
  /** Quick action callbacks */
  onBuy?: () => void;
  onSell?: () => void;
  onDeposit?: () => void;
}

function PortfolioScreenLayoutComponent({
  totalValue,
  cashAvailable,
  lastUpdated,
  dailyPnl,
  totalPnl,
  dailyPnlPercent,
  totalPnlPercent,
  chartData,
  stockHoldings,
  optionsPositions,
  futuresPositions,
  transactions,
  latestDividend,
  totalDividends,
  onExportTransactions,
  allocationSlices,
  portfolioHealth,
  onBuy,
  onSell,
  onDeposit,
}: PortfolioScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState<PortfolioTab>('all');
  const [pnlMode, setPnlMode] = useState<PnlMode>('daily');
  const [txFilter, setTxFilter] = useState<TransactionFilter>('all');

  const handleTogglePnlMode = useCallback(() => {
    setPnlMode((prev) => (prev === 'daily' ? 'total' : 'daily'));
  }, []);

  const handleTabChange = useCallback((tab: PortfolioTab) => {
    setSelectedTab(tab);
  }, []);

  const handleTxFilterChange = useCallback((filter: TransactionFilter) => {
    setTxFilter(filter);
  }, []);

  // ── Filter transactions ──────────────────────────────────────────────
  const filteredTransactions = useMemo(() => {
    if (txFilter === 'all') return transactions;
    return transactions.filter((tx) => {
      switch (txFilter) {
        case 'trades':
          return tx.type === 'trade';
        case 'dividends':
          return tx.type === 'dividend';
        case 'deposits':
          return tx.type === 'deposit';
        case 'withdrawals':
          return tx.type === 'withdrawal';
        default:
          return true;
      }
    });
  }, [transactions, txFilter]);

  // ── Format last updated time ──────────────────────────────────────────
  const formattedLastUpdated = useMemo(() => {
    if (!lastUpdated) return null;
    return lastUpdated.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }, [lastUpdated]);

  // ── Build flattened data array for FlashList ──────────────────────
  const listData = useMemo((): PortfolioListItem[] => {
    const items: PortfolioListItem[] = [];

    const showStocks = selectedTab === 'all' || selectedTab === 'stocks';
    const showOptions = selectedTab === 'all' || selectedTab === 'options';
    const showFutures = selectedTab === 'all' || selectedTab === 'futures';
    const showCopied = selectedTab === 'copied';

    if (showStocks) {
      for (const h of stockHoldings) items.push({ type: 'stock', data: h });
    }
    if (showOptions) {
      for (const p of optionsPositions) items.push({ type: 'option', data: p });
    }
    if (showFutures) {
      for (const p of futuresPositions) items.push({ type: 'future', data: p });
    }
    if (showCopied) {
      items.push({ type: 'emptyCopied', data: null });
    }

    // Quick actions
    if (onBuy || onSell || onDeposit) {
      items.push({ type: 'quickActions', data: null });
    }

    // Portfolio health
    if (portfolioHealth) {
      items.push({ type: 'health', data: null });
    }

    // Dividend card
    items.push({ type: 'dividend', data: { latest: latestDividend, total: totalDividends } });

    // Transaction filter + header + rows
    items.push({ type: 'txFilter', data: null });
    items.push({ type: 'txHeader', data: null });
    for (const tx of filteredTransactions) items.push({ type: 'transaction', data: tx });

    return items;
  }, [selectedTab, stockHoldings, optionsPositions, futuresPositions, latestDividend, totalDividends, filteredTransactions, onBuy, onSell, onDeposit, portfolioHealth]);

  // ── FlashList callbacks ───────────────────────────────────────────
  const renderItem = useCallback(
    ({ item }: { item: PortfolioListItem }): React.JSX.Element => {
      switch (item.type) {
        case 'stock':
          return <HoldingsListItem holding={item.data} />;
        case 'option':
          return <OptionsPositionListItem position={item.data} />;
        case 'future':
          return <FuturesPositionListItem position={item.data} />;
        case 'emptyCopied':
          return (
            <EmptyState
              icon="copy-outline"
              title="No copied positions yet"
              subtitle="Copy trades from top investors to build your portfolio"
            />
          );
        case 'quickActions':
          return (
            <View style={styles.quickActions}>
              {onBuy && (
                <Button
                  variant="filled"
                  colorScheme="gain"
                  onPress={onBuy}
                  style={styles.quickActionBtn}
                >
                  <Button.Icon>
                    <Ionicons name="arrow-up-outline" size={18} color={theme.colors.background} />
                  </Button.Icon>
                  <Button.Text>Buy</Button.Text>
                </Button>
              )}
              {onSell && (
                <Button
                  variant="filled"
                  colorScheme="loss"
                  onPress={onSell}
                  style={styles.quickActionBtn}
                >
                  <Button.Icon>
                    <Ionicons name="arrow-down-outline" size={18} color={theme.colors.background} />
                  </Button.Icon>
                  <Button.Text>Sell</Button.Text>
                </Button>
              )}
              {onDeposit && (
                <Button
                  variant="filled"
                  colorScheme="accent"
                  onPress={onDeposit}
                  style={styles.quickActionBtn}
                >
                  <Button.Icon>
                    <Ionicons name="add-outline" size={18} color={theme.colors.background} />
                  </Button.Icon>
                  <Button.Text>Deposit</Button.Text>
                </Button>
              )}
            </View>
          );
        case 'health':
          return portfolioHealth ? (
            <PortfolioHealthIndicator
              diversificationScore={portfolioHealth.diversificationScore}
              riskLevel={portfolioHealth.riskLevel}
              topHoldingPercent={portfolioHealth.topHoldingPercent}
              assetClasses={portfolioHealth.assetClasses}
            />
          ) : (
            <View />
          );
        case 'dividend':
          return (
            <DividendCard latestDividend={item.data.latest} totalDividends={item.data.total} />
          );
        case 'txFilter':
          return (
            <View style={styles.txFilterContainer}>
              {(['all', 'trades', 'dividends', 'deposits', 'withdrawals'] as const).map(
                (filter) => (
                  <Pill
                    key={filter}
                    label={filter.charAt(0).toUpperCase() + filter.slice(1)}
                    selected={txFilter === filter}
                    onPress={() => handleTxFilterChange(filter)}
                  />
                ),
              )}
            </View>
          );
        case 'txHeader':
          return <TransactionHistoryHeader onExport={onExportTransactions} />;
        case 'transaction':
          return <TransactionHistoryRow transaction={item.data} />;
      }
    },
    [onExportTransactions, onBuy, onSell, onDeposit, portfolioHealth, txFilter, handleTxFilterChange, theme],
  );

  const keyExtractor = useCallback((item: PortfolioListItem, _index: number): string => {
    switch (item.type) {
      case 'stock':
        return `stock-${item.data.symbol}`;
      case 'option':
        return `option-${item.data.underlying}-${item.data.type}-${item.data.strike}`;
      case 'future':
        return `future-${item.data.contract.symbol}-${item.data.side}`;
      case 'transaction':
        return `tx-${item.data.id}`;
      case 'dividend':
        return 'dividend';
      case 'txHeader':
        return 'txHeader';
      case 'txFilter':
        return 'txFilter';
      case 'quickActions':
        return 'quickActions';
      case 'health':
        return 'health';
      case 'emptyCopied':
        return 'emptyCopied';
    }
  }, []);

  const getItemType = useCallback((item: PortfolioListItem) => item.type, []);

  // ── List header: value summary + chart + tabs ─────────────────────
  const ListHeader = useMemo(
    () => (
      <View style={styles.headerSection}>
        <PortfolioValueSummary
          totalValue={totalValue}
          cashAvailable={cashAvailable}
          dailyPnl={dailyPnl}
          totalPnl={totalPnl}
          dailyPnlPercent={dailyPnlPercent}
          totalPnlPercent={totalPnlPercent}
          pnlMode={pnlMode}
          onTogglePnlMode={handleTogglePnlMode}
        />
        {formattedLastUpdated && (
          <Text variant="caption2" style={styles.lastUpdated}>
            Last updated: {formattedLastUpdated}
          </Text>
        )}
        {allocationSlices && allocationSlices.length > 0 && (
          <DonutChart
            slices={allocationSlices}
            size={140}
            centerLabel={`${allocationSlices.length} Assets`}
            centerSubLabel="Allocation"
          />
        )}
        <PerformanceChart data={chartData} height={220} />
        <HeaderWithTabs selectedTab={selectedTab} onTabChange={handleTabChange} />
      </View>
    ),
    [
      totalValue,
      cashAvailable,
      formattedLastUpdated,
      dailyPnl,
      totalPnl,
      dailyPnlPercent,
      totalPnlPercent,
      pnlMode,
      handleTogglePnlMode,
      allocationSlices,
      chartData,
      selectedTab,
      handleTabChange,
    ],
  );

  const ListFooter = useMemo(
    () => <View style={{ height: TAB_BAR_TOTAL_HEIGHT + insets.bottom + theme.spacing.p4 }} />,
    [insets.bottom, theme.spacing.p4],
  );

  return (
    <Animated.View
      entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
      style={styles.root}
    >
      <ScreenBackground />
      <View style={[styles.scroll, { paddingTop: insets.top + theme.spacing.p4 }]}>
        <FlashList
          data={listData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          getItemType={getItemType}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={ListHeader}
          ListFooterComponent={ListFooter}
        />
      </View>
    </Animated.View>
  );
}

PortfolioScreenLayoutComponent.displayName = 'PortfolioScreenLayout';

export const PortfolioScreenLayout = memo(PortfolioScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing.screenPx,
  },
  headerSection: {
    gap: theme.spacing.p6,
    paddingBottom: theme.spacing.p6,
  },
  lastUpdated: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
    marginTop: -theme.spacing.p4,
  },
  quickActions: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    justifyContent: 'center',
    paddingVertical: theme.spacing.p4,
  },
  quickActionBtn: {
    flex: 1,
    maxWidth: 120,
  },
  txFilterContainer: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    flexWrap: 'wrap',
  },
}));
