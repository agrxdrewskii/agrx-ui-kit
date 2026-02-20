// src/components/layouts/DashboardCardLayout.tsx
// Tier 2 Layout - Arranges TappableCards in visually appealing grid

import { memo } from 'react';
import { ScrollView, View, Platform } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface DashboardCardLayoutProps {
  children: React.ReactNode;
  numColumns?: number;
  style?: ViewStyle;
}

function DashboardCardLayoutComponent({
  children,
  numColumns: _numColumns = 2,
  style,
}: DashboardCardLayoutProps): React.JSX.Element {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.container, style]}>
        {children}
      </View>
    </ScrollView>
  );
}

DashboardCardLayoutComponent.displayName = 'DashboardCardLayout';
export const DashboardCardLayout = memo(DashboardCardLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  scrollContainer: {
    backgroundColor: theme.colors.background,
  },
  container: {
    padding: theme.spacing.p3,
    // Grid layout for child cards
    ...(Platform.OS === 'ios' && {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
    }),
  },
}));
