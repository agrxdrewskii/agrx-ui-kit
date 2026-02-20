// src/__tests__/layouts/TradeScreenLayout.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { TradeScreenLayout } from '@/components/layouts/TradeScreenLayout';
import type { TradeScreenLayoutProps, MarketItem, Sector } from '@/components/layouts/TradeScreenLayout';

jest.mock('@shopify/flash-list', () => {
  const { FlatList } = require('react-native');
  return {
    FlashList: ({ data, renderItem, ListHeaderComponent }: {
      data: unknown[];
      renderItem: ({ item }: { item: unknown }) => React.ReactElement | null;
      ListHeaderComponent?: React.ComponentType | React.ReactElement;
    }) => (
      <FlatList
        data={data}
        renderItem={renderItem}
        ListHeaderComponent={ListHeaderComponent}
        keyExtractor={(_: unknown, i: number) => String(i)}
      />
    ),
  };
});

jest.mock('@/components/charts/composites/SparklineChart', () => ({
  SparklineChart: () => null,
}));

const SPARKLINE = [{ timestamp: 1, value: 100 }, { timestamp: 2, value: 105 }];

const MARKETS: MarketItem[] = [
  { symbol: 'OPAP', name: 'OPAP S.A.', price: '€15.20', change: '+1.5%', gain: true, sector: 'Gaming', vol: '1.2M', sparkline: SPARKLINE },
  { symbol: 'PPC', name: 'Public Power Corp', price: '€8.40', change: '-0.8%', gain: false, sector: 'Energy', vol: '800K', sparkline: SPARKLINE },
  { symbol: 'ALPHA', name: 'Alpha Bank', price: '€1.38', change: '+2.1%', gain: true, sector: 'Banking', vol: '5.3M', sparkline: SPARKLINE },
];

const SECTORS: Sector[] = ['All', 'Banking', 'Energy', 'Gaming'];

const DEFAULT_PROPS: TradeScreenLayoutProps = {
  mode: 'simple',
  sectors: SECTORS,
  markets: MARKETS,
  onMarketPress: jest.fn(),
  onOptionsPress: jest.fn(),
  onFuturesPress: jest.fn(),
};

describe('TradeScreenLayout', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('header', () => {
    it('renders "Stocks" in simple mode', () => {
      render(<TradeScreenLayout {...DEFAULT_PROPS} mode="simple" />);
      expect(screen.getByText('Stocks')).toBeTruthy();
    });

    it('renders "ATHEX Markets" in advanced mode', () => {
      render(<TradeScreenLayout {...DEFAULT_PROPS} mode="advanced" />);
      expect(screen.getByText('ATHEX Markets')).toBeTruthy();
    });
  });

  describe('sector filter pills', () => {
    it('renders all sector pills', () => {
      render(<TradeScreenLayout {...DEFAULT_PROPS} />);
      SECTORS.forEach((sector) => {
        expect(screen.getByLabelText(`Filter by ${sector}`)).toBeTruthy();
      });
    });

    it('"All" pill is selected by default', () => {
      render(<TradeScreenLayout {...DEFAULT_PROPS} />);
      const allPill = screen.getByLabelText('Filter by All');
      expect(allPill.props.accessibilityState?.selected).toBe(true);
    });

    it('selecting a sector pill marks it as selected', () => {
      render(<TradeScreenLayout {...DEFAULT_PROPS} />);
      fireEvent.press(screen.getByLabelText('Filter by Banking'));
      expect(screen.getByLabelText('Filter by Banking').props.accessibilityState?.selected).toBe(true);
    });
  });

    describe('market rows', () => {
      it('renders all market symbols', () => {
        render(<TradeScreenLayout {...DEFAULT_PROPS} />);
        MARKETS.forEach((m) => {
          expect(screen.getByLabelText(`${m.symbol} ${m.price} ${m.change}`)).toBeTruthy();
        });
      });

      it('calls onMarketPress with symbol when row pressed', () => {
        const onMarketPress = jest.fn();
        render(<TradeScreenLayout {...DEFAULT_PROPS} onMarketPress={onMarketPress} />);
        fireEvent.press(screen.getByLabelText('OPAP €15.20 +1.5%'));
        expect(onMarketPress).toHaveBeenCalledWith('OPAP');
      });
    });

  describe('top gainers section', () => {
    it('renders "Hot Right Now" in simple mode', () => {
      render(<TradeScreenLayout {...DEFAULT_PROPS} mode="simple" />);
      expect(screen.getByText('Hot Right Now')).toBeTruthy();
    });

    it('renders "Top Gainers" in advanced mode', () => {
      render(<TradeScreenLayout {...DEFAULT_PROPS} mode="advanced" />);
      expect(screen.getByText('Top Gainers')).toBeTruthy();
    });
  });

  describe('header action callbacks', () => {
    it('calls onOptionsPress when options icon pressed', () => {
      const onOptionsPress = jest.fn();
      render(<TradeScreenLayout {...DEFAULT_PROPS} onOptionsPress={onOptionsPress} />);
      fireEvent.press(screen.getByLabelText('options-outline'));
      expect(onOptionsPress).toHaveBeenCalledTimes(1);
    });

    it('calls onFuturesPress when futures icon pressed', () => {
      const onFuturesPress = jest.fn();
      render(<TradeScreenLayout {...DEFAULT_PROPS} onFuturesPress={onFuturesPress} />);
      fireEvent.press(screen.getByLabelText('bar-chart-outline'));
      expect(onFuturesPress).toHaveBeenCalledTimes(1);
    });
  });
});
