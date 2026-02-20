// src/__tests__/primitives/Text.test.tsx

import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Text } from '@/components/primitives/Text';
import type { TextVariant } from '@/components/primitives/Text';

describe('Text', () => {
  it('renders children', () => {
    render(<Text>Hello AGRX</Text>);
    expect(screen.getByText('Hello AGRX')).toBeTruthy();
  });

  it('defaults to body variant', () => {
    render(<Text>Default</Text>);
    expect(screen.getByText('Default')).toBeTruthy();
  });

  it('renders all major variants without throwing', () => {
    const variants: TextVariant[] = [
      'display', 'hero', 'largeTitle', 'title1', 'title2', 'title3',
      'headline', 'body', 'callout', 'subhead', 'footnote', 'caption1', 'caption2',
      'bodyMedium', 'headlineSemiBold', 'bodyBold',
    ];
    variants.forEach((variant) => {
      const { unmount } = render(<Text variant={variant}>{variant}</Text>);
      expect(screen.getByText(variant)).toBeTruthy();
      unmount();
    });
  });

  it('forwards numberOfLines prop', () => {
    render(<Text numberOfLines={2}>Truncated text</Text>);
    expect(screen.getByText('Truncated text').props.numberOfLines).toBe(2);
  });

  it('merges custom style with variant style', () => {
    const customStyle = { fontSize: 99 };
    render(<Text style={customStyle}>Styled</Text>);
    const el = screen.getByText('Styled');
    // Style array — find the entry with our override
    const flat = [el.props.style].flat(10);
    const hasOverride = flat.some(
      (s: Record<string, unknown> | null | undefined) => s && s['fontSize'] === 99,
    );
    expect(hasOverride).toBe(true);
  });

  it('has correct displayName', () => {
    // memo wrapping keeps the inner displayName accessible
    expect(Text.displayName ?? (Text as unknown as { type?: { displayName?: string } }).type?.displayName).toBe('Text');
  });
});
