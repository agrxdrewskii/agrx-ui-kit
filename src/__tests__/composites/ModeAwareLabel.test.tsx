// src/__tests__/composites/ModeAwareLabel.test.tsx

import React from 'react';
import { render, screen, act } from '@testing-library/react-native';
import { ModeAwareLabel } from '@/components/composites/ModeAwareLabel';
import { useModeStore } from '@/stores/useModeStore';

beforeEach(() => {
  act(() => {
    useModeStore.getState().setMode('simple');
  });
});

describe('ModeAwareLabel', () => {
  describe('simple mode', () => {
    it('renders the simple prop when mode is simple', () => {
      render(<ModeAwareLabel simple="Qty" advanced="Quantity (lots)" />);
      expect(screen.getByText('Qty')).toBeTruthy();
      expect(screen.queryByText('Quantity (lots)')).toBeNull();
    });
  });

  describe('advanced mode', () => {
    it('renders the advanced prop when mode is advanced', () => {
      act(() => {
        useModeStore.getState().setMode('advanced');
      });
      render(<ModeAwareLabel simple="Qty" advanced="Quantity (lots)" />);
      expect(screen.getByText('Quantity (lots)')).toBeTruthy();
      expect(screen.queryByText('Qty')).toBeNull();
    });
  });

  describe('mode switching', () => {
    it('re-renders with new label when mode changes', () => {
      const { rerender } = render(<ModeAwareLabel simple="Buy" advanced="Long" />);
      expect(screen.getByText('Buy')).toBeTruthy();

      act(() => {
        useModeStore.getState().setMode('advanced');
      });
      rerender(<ModeAwareLabel simple="Buy" advanced="Long" />);
      expect(screen.getByText('Long')).toBeTruthy();
    });
  });

  describe('ReactNode children', () => {
    it('renders ReactNode as simple value', () => {
      render(<ModeAwareLabel simple={<>P&amp;L</>} advanced="Profit & Loss" />);
      expect(screen.getByText('P&L')).toBeTruthy();
    });
  });
});
