// src/__tests__/layouts/PortfolioScreenLayout.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { PortfolioScreenLayout } from '@/components/layouts/PortfolioScreenLayout';
import type { PortfolioScreenLayoutProps } from '@/components/layouts/PortfolioScreenLayout';

jest.mock('@shopify/flash-list', () => {
  const { FlatList } = require('react-native');
  return {
    FlashList: ({ data, renderItem, ListHeaderComponent, ListFooterComponent }: {
      data: unknown[];
      renderItem: ({ item }: { item: unknown }) => React.ReactElement | null;
      ListHeaderComponent?: React.ComponentType | React.ReactElement;
      ListFooterComponent?: React.ComponentType | React.ReactElement;
    }) => (
      <FlatList
        data={data}
        renderItem={renderItem}
        ListHeaderComponent={ListHeaderComponent}
        ListFooterComponent={ListFooterComponent}
        keyExtractor={(_: unknown, i: number) => String(i)}
      />
    ),
  };
});

// Mock chart composites that need native rendering
jest.mock('@/components/charts/composites/DonutChart', () => ({
  DonutChart: () => null,
}));

jest.mock('@/components/charts/composites/SparklineChart', () => ({
  SparklineChart: () => null,
}));

jest.mock('@/components/composites/PerformanceChart', () => ({
  PerformanceChart: () => null,
}));

const DEFAULT_PROPS: PortfolioScreenLayoutProps = {
  totalValue: 10250.0,
  cashAvailable: 1500.0,
  dailyPnl: 125.0,
  totalPnl: 1250.0,
  dailyPnlPercent: 1.23,
  totalPnlPercent: 13.9,
  chartData: [
    { timestamp: 1, value: 9000 },
    { timestamp: 2, value: 10250 },
  ],
  stockHoldings: [
    {
      symbol: 'OPAP',
      name: 'OPAP S.A.',
      quantity: 100,
      averagePrice: 14.0,
      currentPrice: 15.2,
      unrealizedPL: 120,
      unrealizedPLPercent: 8.57,
    },
  ],
  optionsPositions: [],
  futuresPositions: [],
  transactions: [
    {
      id: 'tx-1',
      type: 'trade' as const,
      description: 'Bought OPAP',
      amount: 1400,
      date: '2024-01-15',
      symbol: 'OPAP',
    },
  ],
  totalDividends: 250.0,
  onExportTransactions: jest.fn(),
};

describe('PortfolioScreenLayout', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('rendering', () => {
    it('renders without throwing', () => {
      expect(() => render(<PortfolioScreenLayout {...DEFAULT_PROPS} />)).not.toThrow();
    });

      it('renders portfolio tab bar', () => {
        render(<PortfolioScreenLayout {...DEFAULT_PROPS} />);
        expect(screen.getByLabelText('All tab')).toBeTruthy();
      });

    it('renders transaction history header', () => {
      render(<PortfolioScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByText('Transaction History')).toBeTruthy();
    });

    it('renders stock holding symbol', () => {
      render(<PortfolioScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByText('OPAP')).toBeTruthy();
    });
  });

  describe('quick actions', () => {
    it('renders Buy/Sell/Deposit buttons when callbacks provided', () => {
      render(
        <PortfolioScreenLayout
          {...DEFAULT_PROPS}
          onBuy={jest.fn()}
          onSell={jest.fn()}
          onDeposit={jest.fn()}
        />,
      );
      expect(screen.getByText('Buy')).toBeTruthy();
      expect(screen.getByText('Sell')).toBeTruthy();
      expect(screen.getByText('Deposit')).toBeTruthy();
    });

    it('calls onBuy when Buy pressed', () => {
      const onBuy = jest.fn();
      render(<PortfolioScreenLayout {...DEFAULT_PROPS} onBuy={onBuy} />);
      fireEvent.press(screen.getByText('Buy'));
      expect(onBuy).toHaveBeenCalledTimes(1);
    });

    it('does not render Buy button when onBuy not provided', () => {
      render(<PortfolioScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.queryByText('Buy')).toBeNull();
    });
  });

    describe('transaction filter pills', () => {
      it('renders all transaction filter pills', () => {
        render(<PortfolioScreenLayout {...DEFAULT_PROPS} />);
        ['Trades', 'Dividends', 'Deposits', 'Withdrawals'].forEach((label) => {
          expect(screen.getByText(label)).toBeTruthy();
        });
        // 'All' appears in both tab bar and filter pills — verify at least one exists
        expect(screen.getAllByText('All').length).toBeGreaterThan(0);
      });
    });

  describe('last updated', () => {
    it('renders last updated time when lastUpdated provided', () => {
      render(
        <PortfolioScreenLayout
          {...DEFAULT_PROPS}
          lastUpdated={new Date('2024-01-15T14:30:00')}
        />,
      );
      expect(screen.getByText(/Last updated:/)).toBeTruthy();
    });

    it('does not render last updated when not provided', () => {
      render(<PortfolioScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.queryByText(/Last updated:/)).toBeNull();
    });
  });
});
