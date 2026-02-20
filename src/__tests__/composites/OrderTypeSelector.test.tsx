// src/__tests__/composites/OrderTypeSelector.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { OrderTypeSelector } from '@/components/composites/OrderTypeSelector';
import type { OrderType } from '@/components/composites/OrderTypeSelector';

// Force advanced mode so labels are 'Market', 'Limit', 'Stop-Loss'
jest.mock('@/stores/useModeStore', () => ({
  useModeStore: (selector: (s: { mode: string }) => unknown) =>
    selector({ mode: 'advanced' }),
}));

describe('OrderTypeSelector', () => {
  describe('rendering', () => {
    it('renders radiogroup container', () => {
      render(
        <OrderTypeSelector selected="market" onSelect={jest.fn()} side="buy" />,
      );
      expect(screen.getByLabelText('Order type selector')).toBeTruthy();
    });

    it('renders 3 order type buttons in advanced mode (default)', () => {
      render(
        <OrderTypeSelector selected="market" onSelect={jest.fn()} side="buy" />,
      );
      expect(screen.getByLabelText('Market order type')).toBeTruthy();
      expect(screen.getByLabelText('Limit order type')).toBeTruthy();
      expect(screen.getByLabelText('Stop-Loss order type')).toBeTruthy();
    });

    it('marks selected button with accessibilityState.selected=true', () => {
      render(
        <OrderTypeSelector selected="limit" onSelect={jest.fn()} side="buy" />,
      );
      const btn = screen.getByLabelText('Limit order type');
      expect(btn.props.accessibilityState?.selected).toBe(true);
    });

    it('marks non-selected buttons with accessibilityState.selected=false', () => {
      render(
        <OrderTypeSelector selected="limit" onSelect={jest.fn()} side="buy" />,
      );
      const btn = screen.getByLabelText('Market order type');
      expect(btn.props.accessibilityState?.selected).toBe(false);
    });
  });

  describe('interactions', () => {
    it('calls onSelect with correct order type when pressed', () => {
      const onSelect = jest.fn();
      render(
        <OrderTypeSelector selected="market" onSelect={onSelect} side="buy" />,
      );
      fireEvent.press(screen.getByLabelText('Limit order type'));
      expect(onSelect).toHaveBeenCalledWith('limit');
    });

    it('calls onSelect with "stopLoss" when Stop-Loss pressed', () => {
      const onSelect = jest.fn();
      render(
        <OrderTypeSelector selected="market" onSelect={onSelect} side="buy" />,
      );
      fireEvent.press(screen.getByLabelText('Stop-Loss order type'));
      expect(onSelect).toHaveBeenCalledWith('stopLoss');
    });

    it('calls onSelect for all order types', () => {
      const ORDER_TYPES: OrderType[] = ['market', 'limit', 'stopLoss'];
      const LABELS = ['Market order type', 'Limit order type', 'Stop-Loss order type'];

      ORDER_TYPES.forEach((type, i) => {
        const onSelect = jest.fn();
        const { unmount } = render(
          <OrderTypeSelector selected="market" onSelect={onSelect} side="buy" />,
        );
        fireEvent.press(screen.getByLabelText(LABELS[i]!));
        expect(onSelect).toHaveBeenCalledWith(type);
        unmount();
      });
    });
  });
});
