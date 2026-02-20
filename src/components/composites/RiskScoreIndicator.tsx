// src/components/composites/RiskScoreIndicator.tsx
// Tier 1 Composite - Visual risk score bar with segmented display

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export interface RiskScoreIndicatorProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
}

const _TOTAL_SEGMENTS = 10;
const SEGMENT_KEYS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'] as const;

function RiskScoreIndicatorComponent({
  score,
  size = 'medium',
}: RiskScoreIndicatorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const riskInfo = useMemo(() => {
    if (score <= 3)
      return {
        color: theme.colors.gain,
        trackColor: theme.colors.gainMuted,
        label: 'Low Risk',
        simpleLabel: 'Safe',
      };
    if (score <= 6)
      return {
        color: theme.colors.warn,
        trackColor: theme.colors.warnMuted,
        label: 'Medium Risk',
        simpleLabel: 'Moderate',
      };
    return {
      color: theme.colors.loss,
      trackColor: theme.colors.lossMuted,
      label: 'High Risk',
      simpleLabel: 'Aggressive',
    };
  }, [
    score,
    theme.colors.gain,
    theme.colors.warn,
    theme.colors.loss,
    theme.colors.gainMuted,
    theme.colors.warnMuted,
    theme.colors.lossMuted,
  ]);

  const segmentHeight = size === 'small' ? 4 : size === 'large' ? 10 : 6;
  const segmentGap = size === 'small' ? 2 : 3;

  const segments = useMemo(() => {
    return SEGMENT_KEYS.map((key, idx) => {
      const isFilled = idx < score;
      return (
        <View
          key={key}
          style={{
            flex: 1,
            height: segmentHeight,
            borderRadius: theme.radii.sm,
            backgroundColor: isFilled ? riskInfo.color : riskInfo.trackColor,
          }}
        />
      );
    });
  }, [score, segmentHeight, riskInfo.color, riskInfo.trackColor, theme.radii.sm]);

  const content = (
    <View style={styles.inner}>
      <View style={styles.header}>
        <Text variant={size === 'small' ? 'caption2' : 'caption1'} style={styles.label}>
          {riskInfo.label}
        </Text>
        <Text
          variant={size === 'small' ? 'caption2SemiBold' : 'headlineSemiBold'}
          style={{ color: riskInfo.color, fontFamily: theme.fontFamily.mono }}
        >
          {score}/10
        </Text>
      </View>
      <View style={[styles.segmentsRow, { gap: segmentGap }]}>{segments}</View>
    </View>
  );

  if (size === 'small') {
    return content;
  }

  return (
    <GlassCard style={size === 'large' ? styles.cardLarge : styles.cardMedium}>{content}</GlassCard>
  );
}

RiskScoreIndicatorComponent.displayName = 'RiskScoreIndicator';

export default memo(RiskScoreIndicatorComponent);
export { RiskScoreIndicatorComponent as RiskScoreIndicator };

const styles = StyleSheet.create((theme) => ({
  cardMedium: {
    padding: theme.spacing.p3,
  },
  cardLarge: {
    padding: theme.spacing.cardPadding,
  },
  inner: {
    gap: theme.spacing.p2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  segmentsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
}));
