// src/components/layouts/ThemedScreenLayout.tsx
// Tier 2 Layout - Screen wrapper with market-aware theme colors

import { memo } from 'react';
import { ScrollView, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

export interface ThemedScreenLayoutProps {
  children: React.ReactNode;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
}

function ThemedScreenLayoutComponent({
  children,
  style,
  contentContainerStyle,
}: ThemedScreenLayoutProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContainer,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
          contentContainerStyle,
        ]}
      >
        <View style={[styles.container, style]}>
          {children}
        </View>
      </ScrollView>
    </View>
  );
}

ThemedScreenLayoutComponent.displayName = 'ThemedScreenLayout';
export const ThemedScreenLayout = memo(ThemedScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    minHeight: '100%',
  },
}));
