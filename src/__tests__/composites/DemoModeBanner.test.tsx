// src/__tests__/composites/DemoModeBanner.test.tsx

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { DemoModeBanner } from '@/components/composites/DemoModeBanner';

describe('DemoModeBanner', () => {
  describe('rendering', () => {
    it('renders its children text', () => {
      render(<DemoModeBanner>Demo Mode Active</DemoModeBanner>);
      expect(screen.getByText('Demo Mode Active')).toBeTruthy();
    });

    it('renders arbitrary ReactNode children', () => {
      render(
        <DemoModeBanner>
          {'Paper'} {'Trading'}
        </DemoModeBanner>,
      );
      expect(screen.getByText('Paper')).toBeTruthy();
      expect(screen.getByText('Trading')).toBeTruthy();
    });

    it('renders without throwing when given minimal props', () => {
      expect(() => render(<DemoModeBanner>{''}</DemoModeBanner>)).not.toThrow();
    });
  });
});
