// app/onboarding.tsx
// Onboarding screen - Guided setup for account type and interface mode

import React, { useState, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import {
  OnboardingScreenLayout,
  type AccountType,
  type InterfaceMode,
} from '@/components/layouts';
import { useAuthStore } from '@/stores/useAuthStore';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

export default function OnboardingScreen() {
  const router = useRouter();
  const updateUser = useAuthStore((s) => s.updateUser);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const [accountType, setAccountType] = useState<AccountType>('demo');
  const [interfaceMode, setInterfaceMode] = useState<InterfaceMode>('simple');

  const handleComplete = useCallback(() => {
    // Save user preferences — map onboarding types to auth store types
    const accountTypeMap: Record<AccountType, 'retail' | 'day_trader'> = {
      demo: 'retail',
      live: 'day_trader',
    };
    updateUser({
      accountType: accountTypeMap[accountType],
    });

    // Navigate to home
    router.replace('/(tabs)');
  }, [accountType, updateUser, router]);

  return (
    <TabErrorBoundary tabName="Onboarding">
      <View style={styles.root} accessibilityLabel="Onboarding screen" accessibilityRole="none">
        <OnboardingScreenLayout
          accountType={accountType}
          onAccountTypeChange={setAccountType}
          interfaceMode={interfaceMode}
          onInterfaceModeChange={setInterfaceMode}
          onComplete={handleComplete}
          onBack={handleBack}
        />
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
})) ; 
