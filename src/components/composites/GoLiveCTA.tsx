// src/components/composites/GoLiveCTA.tsx
// Tier 1 Composite — Call-to-action to upgrade to live trading

import React, { memo, useCallback } from 'react';
import { StyleSheet } from 'react-native-unistyles';
import { Text, GlassCard, GradientButton } from '../primitives';

export interface GoLiveCTAProps {
  onGoLive: () => void;
}

function GoLiveCTAComponent({ onGoLive }: GoLiveCTAProps): React.JSX.Element {
  const handleGoLive = useCallback(() => {
    onGoLive();
  }, [onGoLive]);

  return (
    <GlassCard variant="elevated" style={styles.card}>
      <Text variant="title3" style={styles.headline}>
        Ready for Real Trading?
      </Text>

      <Text variant="subhead" style={styles.description}>
        Open a live account to trade with real capital, access full market depth, and compete for
        cash prizes.
      </Text>

      <GradientButton onPress={handleGoLive}>Open Live Account</GradientButton>
    </GlassCard>
  );
}

GoLiveCTAComponent.displayName = 'GoLiveCTA';

export const GoLiveCTA = memo(GoLiveCTAComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
    alignItems: 'center',
  },
  headline: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  button: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.accent,
    marginTop: theme.spacing.p1,
  },
  buttonText: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.accentButtonText,
  },
}));
