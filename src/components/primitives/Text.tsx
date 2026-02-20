// src/components/primitives/Text.tsx
// Tier 0 Primitive — Text component with iOS Native Pro v4 typography tokens

import React, { memo } from 'react';
import { Text as RNText } from 'react-native';
import type { TextStyle as RNTextStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export type TextVariant =
  | 'display' | 'hero'
  | 'largeTitle' | 'title1' | 'title2' | 'title3'
  | 'headline' | 'body' | 'callout' | 'subhead'
  | 'footnote' | 'caption1' | 'caption2'
  | 'bodyMedium' | 'calloutMedium' | 'footnoteMedium' | 'caption1Medium'
  | 'title3SemiBold' | 'headlineSemiBold' | 'bodySemiBold' | 'calloutSemiBold' | 'subheadSemiBold' | 'footnoteSemiBold' | 'caption1SemiBold' | 'caption2SemiBold'
  | 'title3Bold' | 'headlineBold' | 'bodyBold' | 'calloutBold' | 'subheadBold' | 'footnoteBold' | 'caption1Bold' | 'caption2Bold';

export interface TextProps {
  children: React.ReactNode;
  style?: RNTextStyle;
  variant?: TextVariant;
  numberOfLines?: number;
}

function ThemedTextComponent({ children, style, variant = 'body', numberOfLines }: TextProps): React.JSX.Element {
  return (
    <RNText style={[styles[variant], style]} numberOfLines={numberOfLines}>
      {children}
    </RNText>
  );
}

ThemedTextComponent.displayName = 'Text';

export const ThemedText = memo(ThemedTextComponent);
export { ThemedText as Text };

const styles = StyleSheet.create((theme) => ({
  display:    theme.typography.display,
  hero:       theme.typography.hero,
  largeTitle: theme.typography.largeTitle,
  title1:     theme.typography.title1,
  title2:     theme.typography.title2,
  title3:     theme.typography.title3,
  headline:   theme.typography.headline,
  body:       theme.typography.body,
  callout:    theme.typography.callout,
  subhead:    theme.typography.subhead,
  footnote:   theme.typography.footnote,
  caption1:   theme.typography.caption1,
  caption2:   theme.typography.caption2,

  bodyMedium:       theme.typography.bodyMedium,
  calloutMedium:    theme.typography.calloutMedium,
  footnoteMedium:   theme.typography.footnoteMedium,
  caption1Medium:   theme.typography.caption1Medium,

  title3SemiBold:   theme.typography.title3SemiBold,
  headlineSemiBold: theme.typography.headlineSemiBold,
  bodySemiBold:     theme.typography.bodySemiBold,
  calloutSemiBold:  theme.typography.calloutSemiBold,
  subheadSemiBold:  theme.typography.subheadSemiBold,
  footnoteSemiBold: theme.typography.footnoteSemiBold,
  caption1SemiBold: theme.typography.caption1SemiBold,
  caption2SemiBold: theme.typography.caption2SemiBold,

  title3Bold:   theme.typography.title3Bold,
  headlineBold: theme.typography.headlineBold,
  bodyBold:     theme.typography.bodyBold,
  calloutBold:  theme.typography.calloutBold,
  subheadBold:  theme.typography.subheadBold,
  footnoteBold: theme.typography.footnoteBold,
  caption1Bold: theme.typography.caption1Bold,
  caption2Bold: theme.typography.caption2Bold,
}));
