// src/components/layouts/AppLayout.tsx
// Root app wrapper — provides font loading, SafeArea, GestureHandler, QueryClient,
// BottomSheetModal, Portal, and themed background.

import React, { memo } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PortalProvider } from '@gorhom/portal';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useFonts as useInterFonts } from '@expo-google-fonts/inter/useFonts';
import { Inter_300Light } from '@expo-google-fonts/inter/300Light';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { useFonts as useMonoFonts } from '@expo-google-fonts/jetbrains-mono/useFonts';
import { JetBrainsMono_400Regular } from '@expo-google-fonts/jetbrains-mono/400Regular';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono/500Medium';
import { JetBrainsMono_600SemiBold } from '@expo-google-fonts/jetbrains-mono/600SemiBold';
import { ToastHost } from '../primitives/Toast';
import { LinearGradient } from 'expo-linear-gradient';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

function AppContent({ children }: { children: React.ReactNode }): React.JSX.Element {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={theme.screenBg.colors as [string, string, string]}
        start={theme.screenBg.start}
        end={theme.screenBg.end}
        style={styles.gradient}
      />
      {children}
    </View>
  );
}

function LoadingScreen(): React.JSX.Element {
  const { theme } = useUnistyles();

  return (
    <View style={styles.loading}>
      <ActivityIndicator size="large" color={theme.colors.accent} />
    </View>
  );
}

function AppLayoutComponent({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [interLoaded] = useInterFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const [monoLoaded] = useMonoFonts({
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_600SemiBold,
  });
  const fontsLoaded = interLoaded && monoLoaded;

  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <BottomSheetModalProvider>
          <PortalProvider>
            <QueryClientProvider client={queryClient}>
              {fontsLoaded ? (
                <>
                  <AppContent>{children}</AppContent>
                  <ToastHost />
                </>
              ) : (
                <LoadingScreen />
              )}
            </QueryClientProvider>
          </PortalProvider>
        </BottomSheetModalProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

AppLayoutComponent.displayName = 'AppLayout';
export const AppLayout = memo(AppLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  loading: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
