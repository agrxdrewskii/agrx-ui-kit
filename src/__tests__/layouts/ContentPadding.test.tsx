// src/__tests__/layouts/ContentPadding.test.tsx

import React from 'react';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { ContentPadding } from '@/components/layouts/ContentPadding';

describe('ContentPadding', () => {
  it('renders its children', () => {
    render(
      <ContentPadding>
        <Text>padded content</Text>
      </ContentPadding>,
    );
    expect(screen.getByText('padded content')).toBeTruthy();
  });

  it('renders multiple children without throwing', () => {
    render(
      <ContentPadding>
        <Text>a</Text>
        <Text>b</Text>
      </ContentPadding>,
    );
    expect(screen.getByText('a')).toBeTruthy();
    expect(screen.getByText('b')).toBeTruthy();
  });

  it('accepts a style prop without throwing', () => {
    expect(() =>
      render(
        <ContentPadding style={{ marginTop: 8 }}>
          <Text>styled</Text>
        </ContentPadding>,
      ),
    ).not.toThrow();
  });
});
