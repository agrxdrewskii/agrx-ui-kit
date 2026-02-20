// src/__tests__/composites/DemoBanner.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { DemoBanner } from '@/components/composites/DemoBanner';

describe('DemoBanner', () => {
  describe('rendering', () => {
    it('renders "DEMO MODE" label', () => {
      render(<DemoBanner />);
      expect(screen.getByText('DEMO MODE')).toBeTruthy();
    });

    it('does not render Go Live button when onGoLive is not provided', () => {
      render(<DemoBanner />);
      expect(screen.queryByText('Go Live')).toBeNull();
    });

    it('renders Go Live button when onGoLive is provided', () => {
      render(<DemoBanner onGoLive={jest.fn()} />);
      expect(screen.getByText('Go Live')).toBeTruthy();
    });

    it('Go Live button has correct accessibilityLabel', () => {
      render(<DemoBanner onGoLive={jest.fn()} />);
      expect(screen.getByLabelText('Go to live trading')).toBeTruthy();
    });
  });

  describe('interactions', () => {
    it('calls onGoLive when Go Live button is pressed', () => {
      const onGoLive = jest.fn();
      render(<DemoBanner onGoLive={onGoLive} />);
      fireEvent.press(screen.getByLabelText('Go to live trading'));
      expect(onGoLive).toHaveBeenCalledTimes(1);
    });
  });
});
