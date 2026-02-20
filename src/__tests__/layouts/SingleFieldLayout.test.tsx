// src/__tests__/layouts/SingleFieldLayout.test.tsx

import React from 'react';
import { Text } from 'react-native';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { SingleFieldLayout } from '@/components/layouts/SingleFieldLayout';

const defaultProps = {
  title: 'What is your name?',
  subtitle: 'Enter your full name',
  currentStep: 1,
  totalSteps: 5,
  onNext: jest.fn(),
  canGoNext: true,
};

describe('SingleFieldLayout', () => {
  describe('rendering', () => {
    it('renders the title', () => {
      render(<SingleFieldLayout {...defaultProps}>{null}</SingleFieldLayout>);
      expect(screen.getByText('What is your name?')).toBeTruthy();
    });

    it('renders the subtitle', () => {
      render(<SingleFieldLayout {...defaultProps}>{null}</SingleFieldLayout>);
      expect(screen.getByText('Enter your full name')).toBeTruthy();
    });

    it('renders step indicator text', () => {
      render(<SingleFieldLayout {...defaultProps}>{null}</SingleFieldLayout>);
      expect(screen.getByText('Step 1 of 5')).toBeTruthy();
    });

      it('renders children in the slot', () => {
        render(
          <SingleFieldLayout {...defaultProps}>
            <Text>field content</Text>
          </SingleFieldLayout>,
        );
        expect(screen.getByText('field content')).toBeTruthy();
      });

    it('renders Next button with default label', () => {
      render(<SingleFieldLayout {...defaultProps}>{null}</SingleFieldLayout>);
      expect(screen.getByLabelText('Next')).toBeTruthy();
    });

    it('renders Next button with custom label', () => {
      render(
        <SingleFieldLayout {...defaultProps} onNextLabel="Continue">
          {null}
        </SingleFieldLayout>,
      );
      expect(screen.getByLabelText('Continue')).toBeTruthy();
    });

    it('does not render back button when onBack is not provided', () => {
      render(<SingleFieldLayout {...defaultProps}>{null}</SingleFieldLayout>);
      expect(screen.queryByLabelText('Go back')).toBeNull();
    });

    it('renders back button when onBack is provided', () => {
      render(
        <SingleFieldLayout {...defaultProps} onBack={jest.fn()}>
          {null}
        </SingleFieldLayout>,
      );
      expect(screen.getByLabelText('Go back')).toBeTruthy();
    });
  });

  describe('interactions', () => {
    it('calls onNext when Next button is pressed and canGoNext is true', () => {
      const onNext = jest.fn();
      render(
        <SingleFieldLayout {...defaultProps} onNext={onNext} canGoNext>
          {null}
        </SingleFieldLayout>,
      );
      fireEvent.press(screen.getByLabelText('Next'));
      expect(onNext).toHaveBeenCalledTimes(1);
    });

    it('does not call onNext when canGoNext is false', () => {
      const onNext = jest.fn();
      render(
        <SingleFieldLayout {...defaultProps} onNext={onNext} canGoNext={false}>
          {null}
        </SingleFieldLayout>,
      );
      fireEvent.press(screen.getByLabelText('Next'));
      expect(onNext).not.toHaveBeenCalled();
    });

    it('Next button has accessibilityState.disabled=true when canGoNext=false', () => {
      render(
        <SingleFieldLayout {...defaultProps} canGoNext={false}>
          {null}
        </SingleFieldLayout>,
      );
      const btn = screen.getByLabelText('Next');
      expect(btn.props.accessibilityState?.disabled).toBe(true);
    });

    it('calls onBack when back button is pressed', () => {
      const onBack = jest.fn();
      render(
        <SingleFieldLayout {...defaultProps} onBack={onBack}>
          {null}
        </SingleFieldLayout>,
      );
      fireEvent.press(screen.getByLabelText('Go back'));
      expect(onBack).toHaveBeenCalledTimes(1);
    });
  });
});
