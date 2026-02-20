// app/trade-execute.tsx
// Screen route for trade execution

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components/primitives';
import { TradingInterface } from '@/components/composites/TradingInterface';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

export default function TradeExecuteScreen(): React.JSX.Element {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  return (
    <TabErrorBoundary tabName="Trade Execute">
      <View style={styles.container} accessibilityLabel="Trade Execution screen" accessibilityRole="none">
        <View style={[styles.header, { paddingTop: insets.top }]}>
          <IconButton
            name="chevron-back"
            onPress={handleBack}
            accessibilityLabel="Go back"
            size={28}
            variant="ghost"
          />
        </View>
        <TradingInterface />
      </View>
    </TabErrorBoundary>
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
