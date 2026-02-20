// app/register-confirm-password.tsx
// Registration Step 3: Confirm Password

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { FormField } from '@/components/composites';
import { SingleFieldLayout } from '@/components/layouts';
import { useRegistrationStore } from '@/stores/useRegistrationStore';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

export default function RegisterConfirmPasswordScreen() {
  const router = useRouter();
  const password = useRegistrationStore((s) => s.password);
  const confirmPassword = useRegistrationStore((s) => s.confirmPassword);
  const setConfirmPassword = useRegistrationStore((s) => s.setConfirmPassword);
  const nextStep = useRegistrationStore((s) => s.nextStep);
  const previousStep = useRegistrationStore((s) => s.previousStep);
  const currentStep = useRegistrationStore((s) => s.currentStep);
  const totalSteps = useRegistrationStore((s) => s.totalSteps);

  const canGoNext = confirmPassword === password && confirmPassword.length >= 8;

  const handleNext = useCallback(() => {
    if (canGoNext) {
      nextStep();
      router.push('/register-terms');
    }
  }, [canGoNext, nextStep, router]);

  const handleBack = useCallback(() => {
    previousStep();
    router.back();
  }, [previousStep, router]);

  return (
    <TabErrorBoundary tabName="Register Confirm Password">
      <View style={styles.root} accessibilityLabel="Confirm Password screen" accessibilityRole="none">
      <SingleFieldLayout
        title="Create Your Account"
        subtitle="Confirm your password"
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={handleBack}
        onNext={handleNext}
        canGoNext={canGoNext}
      >
        <View>
          <FormField
            label="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Enter password again"
            secureTextEntry
            required
            error={confirmPassword.length > 0 && confirmPassword !== password}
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
