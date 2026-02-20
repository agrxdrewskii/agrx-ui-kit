// src/__tests__/composites/XPProgressBar.test.tsx

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { XPProgressBar } from '@/components/composites/XPProgressBar';

describe('XPProgressBar', () => {
  const defaultProps = {
    level: 5,
    currentXP: 750,
    nextLevelXP: 1000,
    totalXP: 4750,
  };

  describe('rendering', () => {
    it('renders the current level', () => {
      render(<XPProgressBar {...defaultProps} />);
      expect(screen.getByText('Level 5')).toBeTruthy();
    });

    it('renders totalXP formatted with toLocaleString', () => {
      render(<XPProgressBar {...defaultProps} totalXP={12500} />);
      expect(screen.getByText('Total XP: 12,500')).toBeTruthy();
    });

    it('renders the XP caption with current/next formatted values', () => {
      render(<XPProgressBar {...defaultProps} />);
      expect(screen.getByText('750 / 1,000 XP to next level')).toBeTruthy();
    });

    it('renders the progress track accessibility label', () => {
      render(<XPProgressBar {...defaultProps} />);
      expect(
        screen.getByLabelText('Level 5, 750 of 1,000 XP to next level'),
      ).toBeTruthy();
    });
  });

  describe('edge cases', () => {
    it('renders level 1 with 0 XP', () => {
      render(
        <XPProgressBar level={1} currentXP={0} nextLevelXP={100} totalXP={0} />,
      );
      expect(screen.getByText('Level 1')).toBeTruthy();
      expect(screen.getByText('0 / 100 XP to next level')).toBeTruthy();
    });

    it('clamps progress to 100% when currentXP exceeds nextLevelXP', () => {
      // Should not throw and fill bar should still render
      expect(() =>
        render(
          <XPProgressBar level={3} currentXP={1200} nextLevelXP={1000} totalXP={3200} />,
        ),
      ).not.toThrow();
    });

    it('renders large XP values with thousands separators', () => {
      render(
        <XPProgressBar
          level={99}
          currentXP={999000}
          nextLevelXP={1000000}
          totalXP={50000000}
        />,
      );
      expect(screen.getByText('Total XP: 50,000,000')).toBeTruthy();
    });
  });
});
