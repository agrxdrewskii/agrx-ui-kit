// app/trade-execute.tsx
// Screen route for trade execution

import React, { useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUnistyles } from 'react-native-unistyles';
import { TradingInterface } from '@/components/composites/TradingInterface';

export default function TradeExecuteScreen(): React.JSX.Element {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  return (
    <View style={styles.container} accessibilityLabel="Trade Execution screen" accessibilityRole="none">
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Pressable
          onPress={handleBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={28} color={theme.colors.label} />
        </Pressable>
      </View>
      <TradingInterface />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p2,
  },
}));
