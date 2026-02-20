// src/__tests__/layouts/ScreenContainer.test.tsx

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { ScreenContainer } from '@/components/layouts/ScreenContainer';

describe('ScreenContainer', () => {
  describe('rendering', () => {
    it('renders children in scroll mode (default)', () => {
      render(
        <ScreenContainer>
          <></>
        </ScreenContainer>,
      );
      // Should not throw; component mounts
    });

    it('renders string children', () => {
      render(
        <ScreenContainer scroll={false}>
          {'Hello World'}
        </ScreenContainer>,
      );
      expect(screen.getByText('Hello World')).toBeTruthy();
    });

    it('renders children in static mode (scroll=false)', () => {
      render(
        <ScreenContainer scroll={false}>
          {'Static content'}
        </ScreenContainer>,
      );
      expect(screen.getByText('Static content')).toBeTruthy();
    });

    it('renders multiple children', () => {
      render(
        <ScreenContainer>
          {'First'}
          {'Second'}
        </ScreenContainer>,
      );
      expect(screen.getByText('First')).toBeTruthy();
      expect(screen.getByText('Second')).toBeTruthy();
    });
  });

  describe('props', () => {
    it('accepts tabBarOffset without throwing', () => {
      expect(() =>
        render(
          <ScreenContainer tabBarOffset>
            {'content'}
          </ScreenContainer>,
        ),
      ).not.toThrow();
    });

    it('accepts centerContent without throwing', () => {
      expect(() =>
        render(
          <ScreenContainer centerContent>
            {'centered'}
          </ScreenContainer>,
        ),
      ).not.toThrow();
    });

    it('accepts topPadding and horizontalPadding overrides', () => {
      expect(() =>
        render(
          <ScreenContainer topPadding={32} horizontalPadding={24}>
            {'padded'}
          </ScreenContainer>,
        ),
      ).not.toThrow();
    });
  });
});
