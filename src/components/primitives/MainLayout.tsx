// src/components/primitives/Mainlayout.tsx
// Tier 0 Primitive - Main layout wrapper component

import { memo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface MainlayoutProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const Mainlayout = memo(function Mainlayout({ children, style }: MainlayoutProps): React.JSX.Element {
  return (
    <SafeAreaView style={[styles.safeArea, style]}>
      <View style={styles.container}>
        {children}
      </View>
    </SafeAreaView>
  );
});
Mainlayout.displayName = 'Mainlayout';

const styles = StyleSheet.create((theme) => ({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));
