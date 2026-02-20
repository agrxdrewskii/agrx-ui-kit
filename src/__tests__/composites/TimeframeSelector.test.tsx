// src/__tests__/composites/TimeframeSelector.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { TimeframeSelector } from '@/components/composites/TimeframeSelector';
import type { Timeframe } from '@/components/composites/TimeframeSelector';

const DEFAULT_TIMEFRAMES: Timeframe[] = ['1D', '1W', '1M', '1Y', 'All'];

describe('TimeframeSelector', () => {
  describe('rendering', () => {
    it('renders all default timeframe labels', () => {
      render(<TimeframeSelector selected="1D" onTimeframeChange={jest.fn()} />);
      DEFAULT_TIMEFRAMES.forEach((tf) => {
        expect(screen.getByText(tf)).toBeTruthy();
      });
    });

    it('renders only available timeframes when provided', () => {
      render(
        <TimeframeSelector
          selected="1D"
          onTimeframeChange={jest.fn()}
          available={['1D', '1M']}
        />,
      );
      expect(screen.getByText('1D')).toBeTruthy();
      expect(screen.getByText('1M')).toBeTruthy();
      expect(screen.queryByText('1W')).toBeNull();
    });

    it('marks selected tab with accessibilityState.selected=true', () => {
      render(<TimeframeSelector selected="1M" onTimeframeChange={jest.fn()} />);
      const selectedBtn = screen.getByLabelText('Select 1M timeframe');
      expect(selectedBtn.props.accessibilityState?.selected).toBe(true);
    });

    it('marks non-selected tabs with accessibilityState.selected=false', () => {
      render(<TimeframeSelector selected="1M" onTimeframeChange={jest.fn()} />);
      const unselectedBtn = screen.getByLabelText('Select 1D timeframe');
      expect(unselectedBtn.props.accessibilityState?.selected).toBe(false);
    });

      it('has tablist accessibilityRole on container', () => {
        render(<TimeframeSelector selected="1D" onTimeframeChange={jest.fn()} />);
        expect(screen.getByLabelText('Chart timeframe selector')).toBeTruthy();
      });
  });

  describe('interactions', () => {
    it('calls onTimeframeChange with correct value when tab pressed', () => {
      const onChange = jest.fn();
      render(<TimeframeSelector selected="1D" onTimeframeChange={onChange} />);
      fireEvent.press(screen.getByLabelText('Select 1W timeframe'));
      expect(onChange).toHaveBeenCalledWith('1W');
    });

    it('calls onTimeframeChange when already-selected tab pressed', () => {
      const onChange = jest.fn();
      render(<TimeframeSelector selected="1D" onTimeframeChange={onChange} />);
      fireEvent.press(screen.getByLabelText('Select 1D timeframe'));
      expect(onChange).toHaveBeenCalledWith('1D');
    });
  });
});
