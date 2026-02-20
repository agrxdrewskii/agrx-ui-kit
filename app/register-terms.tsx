// app/register-terms.tsx
// Registration Step 4: Terms and Newsletter

import { useState, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import { Text, Checkbox } from '@/components/primitives';
import { SingleFieldLayout } from '@/components/layouts';
import { useRegistrationStore, useAuthStore } from '@/stores';
import { ConfirmationDialog as ConfirmationDialog } from '@/components/composites';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

export default function RegisterTermsScreen() {
  const router = useRouter();
  const agreedToTerms = useRegistrationStore((s) => s.agreedToTerms);
  const setAgreedToTerms = useRegistrationStore((s) => s.setAgreedToTerms);
  const subscribedToNewsletter = useRegistrationStore((s) => s.subscribedToNewsletter);
  const setSubscribedToNewsletter = useRegistrationStore((s) => s.setSubscribedToNewsletter);
  const previousStep = useRegistrationStore((s) => s.previousStep);
  const currentStep = useRegistrationStore((s) => s.currentStep);
  const totalSteps = useRegistrationStore((s) => s.totalSteps);
  const reset = useRegistrationStore((s) => s.reset);
  const login = useAuthStore((s) => s.login);

  const [showDialog, setShowDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const canGoNext = agreedToTerms;

  const handleNext = useCallback(async () => {
    if (!canGoNext) return;

    setIsLoading(true);

    try {
      // TODO: Replace with actual registration API call
      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Create user object
      const newUser = {
        id: '1',
        email: useRegistrationStore.getState().email,
        name: 'Demo User',
      };

      login(newUser);

      // Show success dialog
      setShowDialog(true);
    } catch (err) {
      console.error('Registration failed:', err);
      // TODO: Show error
    } finally {
      setIsLoading(false);
    }
  }, [canGoNext, login]);

  const handleBack = useCallback(() => {
    previousStep();
    router.back();
  }, [previousStep, router]);

  const handleDialogClose = useCallback(() => {
    setShowDialog(false);
    reset();
    router.replace('/onboarding');
  }, [reset, router]);

  return (
    <TabErrorBoundary tabName="Register Terms">
      <View style={styles.root} accessibilityLabel="Accept Terms screen" accessibilityRole="none">
        <SingleFieldLayout
          title="Create Your Account"
          subtitle="Review and agree"
          currentStep={currentStep}
          totalSteps={totalSteps}
          onBack={handleBack}
          onNext={handleNext}
          canGoNext={canGoNext && !isLoading}
          onNextLabel={isLoading ? 'Creating...' : 'Complete Registration'}
        >
          <View style={styles.container}>
            {/* Terms Agreement */}
            <View style={styles.checkboxRow}>
              <Checkbox checked={agreedToTerms} onCheckedChange={setAgreedToTerms} />
              <View style={styles.termsText}>
                <Text variant="caption1">I agree to the </Text>
                <Text variant="caption1" style={styles.link}>
                  Terms of Service
                </Text>
                <Text variant="caption1"> and </Text>
                <Text variant="caption1" style={styles.link}>
                  Privacy Policy
                </Text>
              </View>
            </View>
  
            {/* Newsletter Subscription */}
            <View style={styles.checkboxRow}>
              <Checkbox
                checked={subscribedToNewsletter}
                onCheckedChange={setSubscribedToNewsletter}
              />
              <Text variant="body">Subscribe to trading insights</Text>
            </View>
          </View>
  
          {showDialog && (
            <ConfirmationDialog
              title="Registration Successful"
              message="Welcome to AGRX! Your account has been created."
              confirmText="Continue"
              onConfirm={handleDialogClose}
            />
          )}
        </SingleFieldLayout>
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
  },
  container: {
    gap: theme.spacing.p4,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  termsText: {
    flex: 1,
    flexWrap: 'wrap',
  },
  link: {
    color: theme.colors.accent,
    textDecorationLine: 'underline',
  },
}));
