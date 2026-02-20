// src/__tests__/composites/RiskScoreIndicator.test.tsx

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { RiskScoreIndicator } from '@/components/composites/RiskScoreIndicator';

describe('RiskScoreIndicator', () => {
  describe('rendering', () => {
    it('renders score as fraction text', () => {
      render(<RiskScoreIndicator score={5} />);
      expect(screen.getByText('5/10')).toBeTruthy();
    });

    it('shows "Low Risk" label for score <= 3', () => {
      render(<RiskScoreIndicator score={2} />);
      expect(screen.getByText('Low Risk')).toBeTruthy();
    });

    it('shows "Medium Risk" label for score 4-6', () => {
      render(<RiskScoreIndicator score={5} />);
      expect(screen.getByText('Medium Risk')).toBeTruthy();
    });

    it('shows "High Risk" label for score > 6', () => {
      render(<RiskScoreIndicator score={8} />);
      expect(screen.getByText('High Risk')).toBeTruthy();
    });

    it('renders all size variants without throwing', () => {
      const sizes = ['small', 'medium', 'large'] as const;
      sizes.forEach((size) => {
        const { unmount } = render(<RiskScoreIndicator score={5} size={size} />);
        expect(screen.getByText('5/10')).toBeTruthy();
        unmount();
      });
    });

    it('renders score=0 (boundary) showing Low Risk', () => {
      render(<RiskScoreIndicator score={0} />);
      expect(screen.getByText('Low Risk')).toBeTruthy();
    });

    it('renders score=10 (boundary) showing High Risk', () => {
      render(<RiskScoreIndicator score={10} />);
      expect(screen.getByText('High Risk')).toBeTruthy();
    });

    it('renders score=3 as boundary for Low Risk', () => {
      render(<RiskScoreIndicator score={3} />);
      expect(screen.getByText('Low Risk')).toBeTruthy();
    });

    it('renders score=6 as boundary for Medium Risk', () => {
      render(<RiskScoreIndicator score={6} />);
      expect(screen.getByText('Medium Risk')).toBeTruthy();
    });

    it('renders score=7 as boundary for High Risk', () => {
      render(<RiskScoreIndicator score={7} />);
      expect(screen.getByText('High Risk')).toBeTruthy();
    });
  });
});
