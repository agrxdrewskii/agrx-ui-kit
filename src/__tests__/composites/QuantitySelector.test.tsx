// src/__tests__/composites/QuantitySelector.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { QuantitySelector } from '@/components/composites/QuantitySelector';

describe('QuantitySelector', () => {
  describe('rendering', () => {
    it('renders default preset pills (1, 5, 10, 25)', () => {
      render(<QuantitySelector quantity={1} onQuantityChange={jest.fn()} />);
      expect(screen.getByLabelText('Set quantity to 1')).toBeTruthy();
      expect(screen.getByLabelText('Set quantity to 5')).toBeTruthy();
      expect(screen.getByLabelText('Set quantity to 10')).toBeTruthy();
      expect(screen.getByLabelText('Set quantity to 25')).toBeTruthy();
    });

    it('renders custom preset pills', () => {
      render(
        <QuantitySelector quantity={2} onQuantityChange={jest.fn()} presets={[2, 4, 8]} />,
      );
      expect(screen.getByLabelText('Set quantity to 2')).toBeTruthy();
      expect(screen.getByLabelText('Set quantity to 4')).toBeTruthy();
      expect(screen.getByLabelText('Set quantity to 8')).toBeTruthy();
    });

    it('renders current quantity in text input', () => {
      render(<QuantitySelector quantity={7} onQuantityChange={jest.fn()} />);
      expect(screen.getByLabelText('Quantity: 7')).toBeTruthy();
    });

    it('renders increment and decrement buttons', () => {
      render(<QuantitySelector quantity={5} onQuantityChange={jest.fn()} />);
      expect(screen.getByLabelText('Decrease quantity')).toBeTruthy();
      expect(screen.getByLabelText('Increase quantity')).toBeTruthy();
    });

      it('decrement button is disabled when quantity is 1', () => {
        render(<QuantitySelector quantity={1} onQuantityChange={jest.fn()} />);
        const btn = screen.getByLabelText('Decrease quantity');
        expect(btn.props.accessibilityState?.disabled).toBe(true);
      });

      it('decrement button is enabled when quantity > 1', () => {
        render(<QuantitySelector quantity={3} onQuantityChange={jest.fn()} />);
        const btn = screen.getByLabelText('Decrease quantity');
        expect(btn.props.accessibilityState?.disabled).toBe(false);
      });
  });

  describe('interactions', () => {
    it('calls onQuantityChange with quantity+1 when increment pressed', () => {
      const onChange = jest.fn();
      render(<QuantitySelector quantity={5} onQuantityChange={onChange} />);
      fireEvent.press(screen.getByLabelText('Increase quantity'));
      expect(onChange).toHaveBeenCalledWith(6);
    });

    it('calls onQuantityChange with quantity-1 when decrement pressed', () => {
      const onChange = jest.fn();
      render(<QuantitySelector quantity={5} onQuantityChange={onChange} />);
      fireEvent.press(screen.getByLabelText('Decrease quantity'));
      expect(onChange).toHaveBeenCalledWith(4);
    });

    it('does not call onQuantityChange when decrement pressed at quantity=1', () => {
      const onChange = jest.fn();
      render(<QuantitySelector quantity={1} onQuantityChange={onChange} />);
      fireEvent.press(screen.getByLabelText('Decrease quantity'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('calls onQuantityChange with preset value when preset pressed', () => {
      const onChange = jest.fn();
      render(<QuantitySelector quantity={1} onQuantityChange={onChange} />);
      fireEvent.press(screen.getByLabelText('Set quantity to 10'));
      expect(onChange).toHaveBeenCalledWith(10);
    });

    it('updates quantity via text input with valid number', () => {
      const onChange = jest.fn();
      render(<QuantitySelector quantity={5} onQuantityChange={onChange} />);
      fireEvent.changeText(screen.getByLabelText('Quantity: 5'), '15');
      expect(onChange).toHaveBeenCalledWith(15);
    });

    it('does not call onQuantityChange for invalid text input', () => {
      const onChange = jest.fn();
      render(<QuantitySelector quantity={5} onQuantityChange={onChange} />);
      fireEvent.changeText(screen.getByLabelText('Quantity: 5'), 'abc');
      expect(onChange).not.toHaveBeenCalled();
    });

    it('does not call onQuantityChange for zero text input', () => {
      const onChange = jest.fn();
      render(<QuantitySelector quantity={5} onQuantityChange={onChange} />);
      fireEvent.changeText(screen.getByLabelText('Quantity: 5'), '0');
      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
