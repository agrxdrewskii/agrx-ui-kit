// src/__tests__/primitives/Button.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Button } from '@/components/primitives/Button';

describe('Button', () => {
  describe('rendering', () => {
    it('renders string children', () => {
      render(<Button onPress={jest.fn()}>Submit</Button>);
      expect(screen.getByText('Submit')).toBeTruthy();
    });

    it('renders with default variant=filled, size=lg', () => {
      render(<Button onPress={jest.fn()}>Default</Button>);
      expect(screen.getByText('Default')).toBeTruthy();
    });

    it('renders all variants without throwing', () => {
      const variants = ['filled', 'gray', 'soft', 'outline', 'ghost'] as const;
      variants.forEach((variant) => {
        const { unmount } = render(
          <Button variant={variant} onPress={jest.fn()}>{variant}</Button>,
        );
        expect(screen.getByText(variant)).toBeTruthy();
        unmount();
      });
    });

    it('renders all sizes without throwing', () => {
      const sizes = ['sm', 'md', 'lg'] as const;
      sizes.forEach((size) => {
        const { unmount } = render(
          <Button size={size} onPress={jest.fn()}>{size}</Button>,
        );
        expect(screen.getByText(size)).toBeTruthy();
        unmount();
      });
    });

    it('renders all colorSchemes without throwing', () => {
      const schemes = ['accent', 'gain', 'loss', 'warn'] as const;
      schemes.forEach((colorScheme) => {
        const { unmount } = render(
          <Button colorScheme={colorScheme} onPress={jest.fn()}>{colorScheme}</Button>,
        );
        expect(screen.getByText(colorScheme)).toBeTruthy();
        unmount();
      });
    });

    it('shows spinner when loading=true and hides children text', () => {
      render(<Button onPress={jest.fn()} loading>Pay Now</Button>);
      // When loading, ButtonSpinner is shown instead of children text
      expect(screen.queryByText('Pay Now')).toBeNull();
    });
  });

  describe('accessibility', () => {
    it('has accessibilityRole="button"', () => {
      render(<Button onPress={jest.fn()}>Accessible</Button>);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('sets accessibilityState.disabled=true when disabled', () => {
      render(<Button onPress={jest.fn()} disabled>Disabled</Button>);
      const btn = screen.getByRole('button');
      expect(btn.props.accessibilityState?.disabled).toBe(true);
    });

    it('sets accessibilityState.disabled=true when loading', () => {
      render(<Button onPress={jest.fn()} loading>Loading</Button>);
      const btn = screen.getByRole('button');
      expect(btn.props.accessibilityState?.disabled).toBe(true);
    });
  });

  describe('interactions', () => {
    it('calls onPress when pressed', () => {
      const onPress = jest.fn();
      render(<Button onPress={onPress}>Press Me</Button>);
      fireEvent.press(screen.getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when disabled', () => {
      const onPress = jest.fn();
      render(<Button onPress={onPress} disabled>Nope</Button>);
      fireEvent.press(screen.getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();
    });

    it('does not call onPress when loading', () => {
      const onPress = jest.fn();
      render(<Button onPress={onPress} loading>Loading</Button>);
      fireEvent.press(screen.getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();
    });
  });

  describe('compound mode', () => {
    it('renders Button.Text as compound child', () => {
      render(
        <Button onPress={jest.fn()}>
          <Button.Text>Compound</Button.Text>
        </Button>,
      );
      expect(screen.getByText('Compound')).toBeTruthy();
    });
  });
});
