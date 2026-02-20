// src/__tests__/primitives/ProgressBar.test.tsx
// Note: RNTL does not map accessibilityRole="progressbar" to the ARIA "progressbar" role
// in its query engine. We query by accessibilityLabel instead — which is the correct
// user-facing identifier and the label screen readers announce.

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { ProgressBar } from '@/components/primitives/ProgressBar';

const DEFAULT_LABEL = 'Progress';

describe('ProgressBar', () => {
  describe('rendering', () => {
    it('renders without crashing', () => {
      render(<ProgressBar progress={50} />);
      expect(screen.getByLabelText(DEFAULT_LABEL)).toBeTruthy();
    });

    it('renders at 0%', () => {
      render(<ProgressBar progress={0} />);
      expect(screen.getByLabelText(DEFAULT_LABEL)).toBeTruthy();
    });

    it('renders at 100%', () => {
      render(<ProgressBar progress={100} />);
      expect(screen.getByLabelText(DEFAULT_LABEL)).toBeTruthy();
    });
  });

  describe('clamping', () => {
    it('clamps progress below 0 to 0', () => {
      render(<ProgressBar progress={-20} accessibilityLabel="Test progress" />);
      const bar = screen.getByLabelText('Test progress');
      expect(bar.props.accessibilityValue.now).toBe(0);
    });

    it('clamps progress above 100 to 100', () => {
      render(<ProgressBar progress={150} accessibilityLabel="Test progress" />);
      const bar = screen.getByLabelText('Test progress');
      expect(bar.props.accessibilityValue.now).toBe(100);
    });

    it('keeps in-range progress as-is', () => {
      render(<ProgressBar progress={72} accessibilityLabel="Test progress" />);
      const bar = screen.getByLabelText('Test progress');
      expect(bar.props.accessibilityValue.now).toBe(72);
    });
  });

  describe('accessibility', () => {
    it('has accessibilityRole="progressbar" on the container', () => {
      render(<ProgressBar progress={40} />);
      const bar = screen.getByLabelText(DEFAULT_LABEL);
      expect(bar.props.accessibilityRole).toBe('progressbar');
    });

    it('defaults accessibilityLabel to "Progress"', () => {
      render(<ProgressBar progress={40} />);
      expect(screen.getByLabelText('Progress')).toBeTruthy();
    });

    it('uses custom accessibilityLabel', () => {
      render(<ProgressBar progress={40} accessibilityLabel="XP progress" />);
      expect(screen.getByLabelText('XP progress')).toBeTruthy();
    });

    it('sets accessibilityValue min=0 max=100', () => {
      render(<ProgressBar progress={60} accessibilityLabel="Level progress" />);
      const bar = screen.getByLabelText('Level progress');
      expect(bar.props.accessibilityValue.min).toBe(0);
      expect(bar.props.accessibilityValue.max).toBe(100);
    });
  });

  describe('custom dimensions', () => {
    it('accepts custom height', () => {
      render(<ProgressBar progress={50} height={12} accessibilityLabel="Custom height" />);
      expect(screen.getByLabelText('Custom height')).toBeTruthy();
    });

    it('accepts custom width', () => {
      render(<ProgressBar progress={50} width={200} accessibilityLabel="Custom width" />);
      expect(screen.getByLabelText('Custom width')).toBeTruthy();
    });
  });
});
