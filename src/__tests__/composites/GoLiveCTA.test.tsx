// src/__tests__/composites/GoLiveCTA.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { GoLiveCTA } from '@/components/composites/GoLiveCTA';

describe('GoLiveCTA', () => {
  describe('rendering', () => {
    it('renders the headline text', () => {
      render(<GoLiveCTA onGoLive={jest.fn()} />);
      expect(screen.getByText('Ready for Real Trading?')).toBeTruthy();
    });

    it('renders the description text', () => {
      render(<GoLiveCTA onGoLive={jest.fn()} />);
      expect(
        screen.getByText(/Open a live account to trade with real capital/),
      ).toBeTruthy();
    });

    it('renders the CTA button', () => {
      render(<GoLiveCTA onGoLive={jest.fn()} />);
      expect(screen.getByText('Open Live Account')).toBeTruthy();
    });
  });

  describe('interactions', () => {
    it('calls onGoLive when CTA button is pressed', () => {
      const onGoLive = jest.fn();
      render(<GoLiveCTA onGoLive={onGoLive} />);
      fireEvent.press(screen.getByText('Open Live Account'));
      expect(onGoLive).toHaveBeenCalledTimes(1);
    });

    it('does not call onGoLive before interaction', () => {
      const onGoLive = jest.fn();
      render(<GoLiveCTA onGoLive={onGoLive} />);
      expect(onGoLive).not.toHaveBeenCalled();
    });
  });
});
