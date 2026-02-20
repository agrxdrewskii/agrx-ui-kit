// src/__tests__/layouts/ScreenContainer.test.tsx

import React from 'react';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { ScreenContainer } from '@/components/layouts/ScreenContainer';

describe('ScreenContainer', () => {
  describe('rendering', () => {
    it('renders children in scroll mode (default)', () => {
      render(
        <ScreenContainer>
          <Text>scroll content</Text>
        </ScreenContainer>,
      );
      expect(screen.getByText('scroll content')).toBeTruthy();
    });

    it('renders children in static mode (scroll=false)', () => {
      render(
        <ScreenContainer scroll={false}>
          <Text>static content</Text>
        </ScreenContainer>,
      );
      expect(screen.getByText('static content')).toBeTruthy();
    });

    it('renders multiple children', () => {
      render(
        <ScreenContainer>
          <Text>First</Text>
          <Text>Second</Text>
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
            <Text>content</Text>
          </ScreenContainer>,
        ),
      ).not.toThrow();
    });

    it('accepts centerContent without throwing', () => {
      expect(() =>
        render(
          <ScreenContainer centerContent>
            <Text>centered</Text>
          </ScreenContainer>,
        ),
      ).not.toThrow();
    });

    it('accepts topPadding and horizontalPadding overrides', () => {
      expect(() =>
        render(
          <ScreenContainer topPadding={32} horizontalPadding={24}>
            <Text>padded</Text>
          </ScreenContainer>,
        ),
      ).not.toThrow();
    });
  });
});
