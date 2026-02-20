// src/components/layouts/ScreenContainer.tsx
// Tier 2 Layout — Standardized screen wrapper
//
// Replaces the ad-hoc pattern of:
//   const insets = useSafeAreaInsets();
//   <View style={{ paddingTop: insets.top + theme.spacing.p4, paddingHorizontal: theme.spacing.p5 }}>
//
// Provides:
//   - Safe area insets (top + bottom)
//   - Responsive horizontal padding (screenPx → p8 → p12 per breakpoint)
//   - Optional max content width on tablets (centered)
//   - Tab bar bottom offset
//   - Scroll or static mode
//
// Usage:
//   <ScreenContainer scroll tabBarOffset>
//     {children}
//   </ScreenContainer>

import { memo, useMemo } from 'react';
import { View, ScrollView } from 'react-native';
import type { ViewStyle, ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { TAB_BAR_TOTAL_HEIGHT } from '../navigation/FloatingTabBar';
import { useResponsiveValue } from '../../hooks/useResponsiveValue';
import {
  responsiveScreenPx,
  responsiveMaxWidth,
} from '../../theme/responsive';

export interface ScreenContainerProps {
  children: React.ReactNode;
  /** Enable ScrollView wrapping (default: true) */
  scroll?: boolean;
  /** Add bottom padding for FloatingTabBar (default: false) */
  tabBarOffset?: boolean;
  /** Extra top padding beyond safe area inset (default: theme.spacing.p4 = 16) */
  topPadding?: number;
  /** Override horizontal padding (default: responsive screenPx) */
  horizontalPadding?: number;
  /** Center content with max width on tablets (default: false) */
  centerContent?: boolean;
  /** Additional style for the outer container */
  style?: ViewStyle;
  /** Additional style for the scroll content container */
  contentContainerStyle?: ViewStyle;
  /** ScrollView props passthrough (only when scroll=true) */
  scrollViewProps?: Omit<ScrollViewProps, 'contentContainerStyle' | 'style'>;
}

function ScreenContainerComponent({
  children,
  scroll = true,
  tabBarOffset = false,
  topPadding,
  horizontalPadding,
  centerContent = false,
  style,
  contentContainerStyle,
  scrollViewProps,
}: ScreenContainerProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const screenPx = useResponsiveValue(responsiveScreenPx);
  const maxWidth = useResponsiveValue(responsiveMaxWidth);

  const px = horizontalPadding ?? screenPx;
  const extraTop = topPadding ?? 16; // theme.spacing.p4

  const containerPadding = useMemo<ViewStyle>(
    () => ({
      paddingTop: insets.top + extraTop,
      paddingBottom: tabBarOffset
        ? TAB_BAR_TOTAL_HEIGHT + insets.bottom + 16
        : insets.bottom + 16,
      paddingHorizontal: px,
    }),
    [insets.top, insets.bottom, extraTop, tabBarOffset, px],
  );

  const centerStyle = useMemo<ViewStyle | undefined>(
    () =>
      centerContent && maxWidth
        ? { maxWidth, width: '100%', alignSelf: 'center' as const }
        : undefined,
    [centerContent, maxWidth],
  );

  if (!scroll) {
    return (
      <View style={[styles.root, style]}>
        <View style={[styles.static, containerPadding, contentContainerStyle]}>
          {centerContent && centerStyle ? (
            <View style={centerStyle}>{children}</View>
          ) : (
            children
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.root, style]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          containerPadding,
          contentContainerStyle,
        ]}
        {...scrollViewProps}
      >
        {centerContent && centerStyle ? (
          <View style={centerStyle}>{children}</View>
        ) : (
          children
        )}
      </ScrollView>
    </View>
  );
}

ScreenContainerComponent.displayName = 'ScreenContainer';
export const ScreenContainer = memo(ScreenContainerComponent);

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  static: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
}));
