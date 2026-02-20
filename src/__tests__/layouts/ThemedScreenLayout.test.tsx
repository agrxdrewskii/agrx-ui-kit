// src/__tests__/layouts/ThemedScreenLayout.test.tsx

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { ThemedScreenLayout } from '@/components/layouts/ThemedScreenLayout';

describe('ThemedScreenLayout', () => {
  it('renders children', () => {
    render(<ThemedScreenLayout>{'screen content'}</ThemedScreenLayout>);
    expect(screen.getByText('screen content')).toBeTruthy();
  });

  it('renders multiple children', () => {
    render(
      <ThemedScreenLayout>
        {'header'}
        {'body'}
      </ThemedScreenLayout>,
    );
    expect(screen.getByText('header')).toBeTruthy();
    expect(screen.getByText('body')).toBeTruthy();
  });

  it('accepts style and contentContainerStyle without throwing', () => {
    expect(() =>
      render(
        <ThemedScreenLayout
          style={{ padding: 16 }}
          contentContainerStyle={{ flex: 1 }}
        >
          {'styled'}
        </ThemedScreenLayout>,
      ),
    ).not.toThrow();
  });
});
