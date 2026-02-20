// src/__tests__/primitives/IconButton.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { IconButton } from '@/components/primitives/IconButton';

describe('IconButton', () => {
  describe('rendering', () => {
    it('renders without crashing', () => {
      render(<IconButton name="arrow-back" onPress={jest.fn()} />);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('renders all variants without throwing', () => {
      const variants = ['default', 'filled', 'ghost'] as const;
      variants.forEach((variant) => {
        const { unmount } = render(
          <IconButton name="star" variant={variant} onPress={jest.fn()} />,
        );
        expect(screen.getByRole('button')).toBeTruthy();
        unmount();
      });
    });
  });

  describe('accessibility', () => {
    it('has accessibilityRole="button"', () => {
      render(<IconButton name="close" onPress={jest.fn()} />);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('uses accessibilityLabel when provided', () => {
      render(
        <IconButton
          name="close"
          onPress={jest.fn()}
          accessibilityLabel="Close modal"
        />,
      );
      expect(screen.getByLabelText('Close modal')).toBeTruthy();
    });

    it('falls back to icon name as accessibilityLabel', () => {
      render(<IconButton name="settings-outline" onPress={jest.fn()} />);
      expect(screen.getByLabelText('settings-outline')).toBeTruthy();
    });

    it('sets accessibilityState.disabled=true when disabled', () => {
      render(<IconButton name="close" onPress={jest.fn()} disabled />);
      const btn = screen.getByRole('button');
      expect(btn.props.accessibilityState?.disabled).toBe(true);
    });
  });

  describe('interactions', () => {
    it('calls onPress when pressed', () => {
      const onPress = jest.fn();
      render(<IconButton name="add" onPress={onPress} accessibilityLabel="Add" />);
      fireEvent.press(screen.getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when disabled', () => {
      const onPress = jest.fn();
      render(<IconButton name="add" onPress={onPress} disabled accessibilityLabel="Add" />);
      fireEvent.press(screen.getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();
    });
  });
});
