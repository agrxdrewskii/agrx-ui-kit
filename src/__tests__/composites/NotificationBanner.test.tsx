// src/__tests__/composites/NotificationBanner.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { NotificationBanner } from '@/components/composites/NotificationBanner';
import type { NotificationBannerType } from '@/components/composites/NotificationBanner';

const ALL_TYPES: NotificationBannerType[] = [
  'earnings', 'dividend', 'ipo', 'milestone', 'market_open', 'market_close',
];

describe('NotificationBanner', () => {
  describe('rendering', () => {
    it('renders message text', () => {
      render(<NotificationBanner type="earnings" message="Q4 earnings beat estimates" />);
      expect(screen.getByText('Q4 earnings beat estimates')).toBeTruthy();
    });

    it('renders all notification types without throwing', () => {
      ALL_TYPES.forEach((type) => {
        const { unmount } = render(
          <NotificationBanner type={type} message={`Message for ${type}`} />,
        );
        expect(screen.getByText(`Message for ${type}`)).toBeTruthy();
        unmount();
      });
    });

    it('does not render dismiss button when onDismiss not provided', () => {
      render(<NotificationBanner type="ipo" message="New IPO alert" />);
      expect(screen.queryByLabelText('Dismiss notification')).toBeNull();
    });

    it('renders dismiss button when onDismiss is provided', () => {
      render(
        <NotificationBanner type="ipo" message="New IPO alert" onDismiss={jest.fn()} />,
      );
      expect(screen.getByLabelText('Dismiss notification')).toBeTruthy();
    });

    it('does not wrap in Pressable when onPress is not provided', () => {
      render(<NotificationBanner type="dividend" message="Dividend paid" />);
      expect(screen.queryByRole('button')).toBeNull();
    });
  });

  describe('interactions', () => {
    it('calls onDismiss when dismiss button pressed', () => {
      const onDismiss = jest.fn();
      render(
        <NotificationBanner type="milestone" message="Hit $10k!" onDismiss={onDismiss} />,
      );
      fireEvent.press(screen.getByLabelText('Dismiss notification'));
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('wraps in Pressable when onPress provided', () => {
      render(
        <NotificationBanner type="earnings" message="Tap for details" onPress={jest.fn()} />,
      );
      // The outer Pressable will have accessibilityLabel matching message
      expect(screen.getByLabelText('Tap for details')).toBeTruthy();
    });

    it('calls onPress when banner pressed', () => {
      const onPress = jest.fn();
      render(
        <NotificationBanner type="earnings" message="Tap me" onPress={onPress} />,
      );
      fireEvent.press(screen.getByLabelText('Tap me'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });
});
