// src/components/layouts/ContentPadding.tsx
// Tier 2 Layout — Responsive horizontal padding wrapper
//
// Applies responsive screenPx padding to its children.
// Use inside FlashList headers/footers or any context where
// ScreenContainer isn't wrapping the content.
//
// Usage:
//   <ContentPadding>
//     <Text>This has responsive horizontal padding</Text>
//   </ContentPadding>

import { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { useResponsiveValue } from '../../hooks/useResponsiveValue';
import { responsiveScreenPx } from '../../theme/responsive';

export interface ContentPaddingProps {
  children: React.ReactNode;
  /** Additional style */
  style?: ViewStyle;
}

function ContentPaddingComponent({
  children,
  style,
}: ContentPaddingProps): React.JSX.Element {
  const screenPx = useResponsiveValue(responsiveScreenPx);

  const paddingStyle = useMemo<ViewStyle>(
    () => ({ paddingHorizontal: screenPx }),
    [screenPx],
  );

  return <View style={[paddingStyle, style]}>{children}</View>;
}

ContentPaddingComponent.displayName = 'ContentPadding';
export const ContentPadding = memo(ContentPaddingComponent);
