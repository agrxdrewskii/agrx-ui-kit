// app/register-password.tsx
// Registration Step 2: Password

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { FormField } from '@/components/composites';
import { SingleFieldLayout } from '@/components/layouts';
import { useRegistrationStore } from '@/stores/useRegistrationStore';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

export default function RegisterPasswordScreen() {
  const router = useRouter();
  const password = useRegistrationStore((s) => s.password);
  const setPassword = useRegistrationStore((s) => s.setPassword);
  const nextStep = useRegistrationStore((s) => s.nextStep);
  const previousStep = useRegistrationStore((s) => s.previousStep);
  const currentStep = useRegistrationStore((s) => s.currentStep);
  const totalSteps = useRegistrationStore((s) => s.totalSteps);

  const canGoNext = password.length >= 8;

  const handleNext = useCallback(() => {
    if (canGoNext) {
      nextStep();
      router.push('/register-confirm-password');
    }
  }, [canGoNext, nextStep, router]);

  const handleBack = useCallback(() => {
    previousStep();
    router.back();
  }, [previousStep, router]);

  return (
    <TabErrorBoundary tabName="Register Password">
      <View style={styles.root} accessibilityLabel="Register Password screen" accessibilityRole="none">
      <SingleFieldLayout
        title="Create Your Account"
        subtitle="Choose a secure password"
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={handleBack}
        onNext={handleNext}
        canGoNext={canGoNext}
      >
        <View>
          <FormField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Min. 8 characters"
            secureTextEntry
            required
          />
        </View>
      </SingleFieldLayout>
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
})) ; 
