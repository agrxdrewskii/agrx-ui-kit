// app/register-email.tsx
// Registration Step 1: Email

import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { FormField } from '@/components/composites';
import { SingleFieldLayout } from '@/components/layouts';
import { useRegistrationStore } from '@/stores/useRegistrationStore';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

export default function RegisterEmailScreen() {
  const router = useRouter();
  const email = useRegistrationStore((s) => s.email);
  const setEmail = useRegistrationStore((s) => s.setEmail);
  const nextStep = useRegistrationStore((s) => s.nextStep);
  const currentStep = useRegistrationStore((s) => s.currentStep);
  const totalSteps = useRegistrationStore((s) => s.totalSteps);

  const canGoNext = email.length > 0 && email.includes('@');

  const handleNext = useCallback(() => {
    if (canGoNext) {
      nextStep();
      router.push('/register-password');
    }
  }, [canGoNext, nextStep, router]);

  return (
    <TabErrorBoundary tabName="Register Email">
      <View style={styles.root} accessibilityLabel="Register Email screen" accessibilityRole="none">
      <SingleFieldLayout
        title="Create Your Account"
        subtitle="Let's start with your email"
        currentStep={currentStep}
        totalSteps={totalSteps}
        onNext={handleNext}
        canGoNext={canGoNext}
      >
        <View>
          <FormField
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            keyboardType="email-address"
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
