// app/(tabs)/_layout.tsx
// Tab navigation with floating pill navbar + center FAB + quick-action sheet

import { Tabs } from 'expo-router';
import React from 'react';
import { useUnistyles } from 'react-native-unistyles';
import { FloatingTabBar } from '@/components/navigation/FloatingTabBar';
import { QuickActionSheet } from '@/components/composites/QuickActionSheet';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

export default function TabLayout() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { theme } = useUnistyles();

  return (
    <>
      <Tabs
        tabBar={(props: BottomTabBarProps) => <FloatingTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            position: 'absolute',
            backgroundColor: 'transparent',
            borderTopWidth: 0,
            elevation: 0,
          },
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="portfolio" options={{ title: 'Portfolio' }} />
        <Tabs.Screen name="trade" options={{ title: 'Trade' }} />
        <Tabs.Screen name="more" options={{ title: 'More' }} />
      </Tabs>
      <QuickActionSheet />
    </>
  );
}
