// src/components/composites/RiskWarningBanner.tsx
// Tier 1 Composite — Risk warning banner for high-volatility instruments

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface RiskWarningBannerProps {
  instrument: string;
  riskLevel: 'high' | 'extreme';
  onDismiss: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function RiskWarningBannerComponent({
  instrument,
  riskLevel,
  onDismiss,
  style,
}: RiskWarningBannerProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleDismiss = useCallback(() => {
    onDismiss();
  }, [onDismiss]);

  const riskLabel = riskLevel === 'extreme' ? 'extreme' : 'high';

  return (
    <GlassCard style={[styles.card, { borderLeftWidth: 4, borderLeftColor: theme.colors.warn }, style]}>
      <View style={styles.inner}>
        {/* Warning row */}
        <View style={styles.warningRow}>
          <Ionicons name="warning-outline" size={22} color={theme.colors.warn} />
          <Text variant="body" style={styles.warningText}>
            Trading {instrument} carries {riskLabel} risk. You may lose more than your initial investment.
          </Text>
        </View>

        {/* Dismiss button */}
        <Pressable
          onPress={handleDismiss}
          accessibilityLabel="I understand the risks"
          accessibilityRole="button"
          style={styles.dismissButton}
        >
          <View style={[styles.dismissButtonTint, { backgroundColor: theme.colors.warn }]} />
          <Text variant="headline" style={styles.dismissButtonText}>
            I Understand the Risks
          </Text>
        </Pressable>
      </View>
    </GlassCard>
  );
}

RiskWarningBannerComponent.displayName = 'RiskWarningBanner';

export const RiskWarningBanner = memo(RiskWarningBannerComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    overflow: 'hidden',
  },
  inner: {
    gap: theme.spacing.p4,
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.p3,
  },
  warningText: {
    flex: 1,
    color: theme.colors.label,
  },
  dismissButton: {
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    overflow: 'hidden',
  },
  dismissButtonTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.12,
  },
  dismissButtonText: {
    color: theme.colors.warn,
  },
}));
