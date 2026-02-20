// src/__tests__/layouts/ContentPadding.test.tsx

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { ContentPadding } from '@/components/layouts/ContentPadding';

describe('ContentPadding', () => {
  it('renders its children', () => {
    render(<ContentPadding>{'padded content'}</ContentPadding>);
    expect(screen.getByText('padded content')).toBeTruthy();
  });

  it('renders multiple children without throwing', () => {
    render(
      <ContentPadding>
        {'a'}
        {'b'}
      </ContentPadding>,
    );
    expect(screen.getByText('a')).toBeTruthy();
    expect(screen.getByText('b')).toBeTruthy();
  });

  it('accepts a style prop without throwing', () => {
    expect(() =>
      render(
        <ContentPadding style={{ marginTop: 8 }}>
          {'styled'}
        </ContentPadding>,
      ),
    ).not.toThrow();
  });
});
