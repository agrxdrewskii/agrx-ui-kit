// src/__tests__/layouts/HomeScreenLayout.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { HomeScreenLayout } from '@/components/layouts/HomeScreenLayout';
import type { HomeScreenLayoutProps } from '@/components/layouts/HomeScreenLayout';

// Replace FlashList with a simple FlatList stand-in for tests
jest.mock('@shopify/flash-list', () => {
  const { FlatList } = require('react-native');
  return {
    FlashList: ({ data, renderItem, ListHeaderComponent, ListFooterComponent, ItemSeparatorComponent }: {
      data: unknown[];
      renderItem: ({ item }: { item: unknown }) => React.ReactElement | null;
      ListHeaderComponent?: React.ComponentType | React.ReactElement;
      ListFooterComponent?: React.ComponentType | React.ReactElement;
      ItemSeparatorComponent?: React.ComponentType;
    }) => (
      <FlatList
        data={data}
        renderItem={renderItem}
        ListHeaderComponent={ListHeaderComponent}
        ListFooterComponent={ListFooterComponent}
        ItemSeparatorComponent={ItemSeparatorComponent}
        keyExtractor={(_: unknown, i: number) => String(i)}
      />
    ),
  };
});

// Minimal sparkline chart mock — just renders nothing
jest.mock('@/components/charts/composites/SparklineChart', () => ({
  SparklineChart: () => null,
}));

const SPARKLINE = [
  { timestamp: 1, value: 100 },
  { timestamp: 2, value: 105 },
];

const DEFAULT_PROPS: HomeScreenLayoutProps = {
  userName: 'Alice',
  mode: 'simple',
  portfolioValue: '€10,250.00',
  dailyPnl: '+€125.00',
  dailyPnlPercent: '+1.23%',
  isGain: true,
  indexData: { value: '1,850', change: '+0.5%', gain: true, sparkline: SPARKLINE },
  isMarketOpen: true,
  quickActions: [
    { icon: 'trending-up-outline', label: 'Buy', route: '/buy' },
    { icon: 'trending-down-outline', label: 'Sell', route: '/sell' },
  ],
  watchlist: [
    { symbol: 'OPAP', name: 'OPAP S.A.', price: '€15.20', change: '+1.5%', gain: true, sparkline: SPARKLINE },
    { symbol: 'ALPHA', name: 'Alpha Bank', price: '€1.38', change: '-0.7%', gain: false, sparkline: SPARKLINE },
  ],
  exploreItems: [
    { icon: 'school-outline', label: 'Learn', route: '/learn' },
  ],
  onWatchlistPress: jest.fn(),
  onQuickAction: jest.fn(),
  onExploreAction: jest.fn(),
  onNotifications: jest.fn(),
  onSettings: jest.fn(),
};

describe('HomeScreenLayout', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('header', () => {
    it('renders user name', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByText('Alice')).toBeTruthy();
    });

    it('renders "ATHEX Open" when market is open', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} isMarketOpen />);
      expect(screen.getByText('ATHEX Open')).toBeTruthy();
    });

    it('renders "ATHEX Closed" when market is closed', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} isMarketOpen={false} />);
      expect(screen.getByText('ATHEX Closed')).toBeTruthy();
    });
  });

  describe('portfolio hero', () => {
    it('renders portfolio value', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByText('€10,250.00')).toBeTruthy();
    });

    it('renders daily P&L badge', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByText('+€125.00 (+1.23%)')).toBeTruthy();
    });

    it('renders "Your Investments" in simple mode', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} mode="simple" />);
      expect(screen.getByText('Your Investments')).toBeTruthy();
    });

    it('renders "Portfolio Value" in advanced mode', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} mode="advanced" />);
      expect(screen.getByText('Portfolio Value')).toBeTruthy();
    });
  });

  describe('quick actions', () => {
    it('renders all quick action buttons', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByLabelText('Buy')).toBeTruthy();
      expect(screen.getByLabelText('Sell')).toBeTruthy();
    });

    it('calls onQuickAction with correct route when pressed', () => {
      const onQuickAction = jest.fn();
      render(<HomeScreenLayout {...DEFAULT_PROPS} onQuickAction={onQuickAction} />);
      fireEvent.press(screen.getByLabelText('Buy'));
      expect(onQuickAction).toHaveBeenCalledWith('/buy');
    });
  });

  describe('watchlist', () => {
    it('renders watchlist item symbols', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByLabelText(/OPAP/)).toBeTruthy();
      expect(screen.getByLabelText(/ALPHA/)).toBeTruthy();
    });

    it('calls onWatchlistPress with symbol when row pressed', () => {
      const onWatchlistPress = jest.fn();
      render(<HomeScreenLayout {...DEFAULT_PROPS} onWatchlistPress={onWatchlistPress} />);
      fireEvent.press(screen.getByLabelText(/OPAP/));
      expect(onWatchlistPress).toHaveBeenCalledWith('OPAP');
    });
  });

  describe('explore section', () => {
    it('renders explore item', () => {
      render(<HomeScreenLayout {...DEFAULT_PROPS} />);
      expect(screen.getByLabelText('Learn')).toBeTruthy();
    });

    it('calls onExploreAction with correct route', () => {
      const onExploreAction = jest.fn();
      render(<HomeScreenLayout {...DEFAULT_PROPS} onExploreAction={onExploreAction} />);
      fireEvent.press(screen.getByLabelText('Learn'));
      expect(onExploreAction).toHaveBeenCalledWith('/learn');
    });
  });

  describe('header callbacks', () => {
    it('calls onNotifications when notifications icon pressed', () => {
      const onNotifications = jest.fn();
      render(<HomeScreenLayout {...DEFAULT_PROPS} onNotifications={onNotifications} />);
      fireEvent.press(screen.getByLabelText('notifications-outline'));
      expect(onNotifications).toHaveBeenCalledTimes(1);
    });

    it('calls onSettings when settings icon pressed', () => {
      const onSettings = jest.fn();
      render(<HomeScreenLayout {...DEFAULT_PROPS} onSettings={onSettings} />);
      fireEvent.press(screen.getByLabelText('settings-outline'));
      expect(onSettings).toHaveBeenCalledTimes(1);
    });
  });
});
