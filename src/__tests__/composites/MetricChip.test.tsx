// src/__tests__/composites/MetricChip.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { MetricChip } from '@/components/composites/MetricChip';

describe('MetricChip', () => {
  describe('rendering', () => {
    it('renders label and string value', () => {
      render(<MetricChip label="P/E Ratio" value="22.4x" />);
      expect(screen.getByText('P/E Ratio')).toBeTruthy();
      expect(screen.getByText('22.4x')).toBeTruthy();
    });

    it('renders numeric value formatted with toLocaleString', () => {
      render(<MetricChip label="Volume" value={1500000} />);
      expect(screen.getByText('1,500,000')).toBeTruthy();
    });

    it('renders without trend indicator by default', () => {
      render(<MetricChip label="EPS" value="$1.20" />);
      expect(screen.queryByText('▲')).toBeNull();
      expect(screen.queryByText('▼')).toBeNull();
    });

    it('renders without throwing for all trend variants', () => {
      const trends = ['up', 'down', 'flat'] as const;
      trends.forEach((trend) => {
        const { unmount } = render(<MetricChip label="L" value="V" trend={trend} />);
        expect(screen.getByText('L')).toBeTruthy();
        unmount();
      });
    });

    it('does not render Pressable when onPress is not provided', () => {
      render(<MetricChip label="Yield" value="3.5%" />);
      expect(screen.queryByRole('button')).toBeNull();
    });
  });

  describe('interactivity', () => {
    it('wraps in Pressable with accessibilityRole="button" when onPress provided', () => {
      render(<MetricChip label="Price" value="$150" onPress={jest.fn()} />);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('calls onPress when pressed', () => {
      const onPress = jest.fn();
      render(<MetricChip label="Price" value="$150" onPress={onPress} />);
      fireEvent.press(screen.getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('sets accessibilityLabel to "label: value"', () => {
      render(<MetricChip label="Price" value="$150" onPress={jest.fn()} />);
      const btn = screen.getByRole('button');
      expect(btn.props.accessibilityLabel).toBe('Price: $150');
    });
  });
});
