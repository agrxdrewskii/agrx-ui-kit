// src/components/composites/IndicatorSelector.tsx
// Tier 1 Composite — Technical indicator selector panel for charts

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';
import { usePress } from '../../hooks/usePress';

export type Indicator =
  | 'MA50'
  | 'EMA20'
  | 'EMA12'
  | 'MACD'
  | 'RSI'
  | 'VOL'
  | 'BB';

export interface IndicatorSelectorProps {
  available: Indicator[];
  selected: Indicator[];
  onToggle: (indicator: Indicator) => void;
}

interface IndicatorChipProps {
  indicator: Indicator;
  isSelected: boolean;
  onPress: () => void;
  accentColor: string;
  tertiaryBg: string;
  accentTextColor: string;
  labelColor: string;
  shortLabel: string;
  fullLabel: string;
}

const IndicatorChip = memo(function IndicatorChip({
  indicator: _indicator,
  isSelected,
  onPress,
  accentColor,
  tertiaryBg,
  accentTextColor,
  labelColor,
  shortLabel,
  fullLabel,
}: IndicatorChipProps) {
  const { animatedStyle, pressHandlers } = usePress('chip');
  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.chip,
          { backgroundColor: isSelected ? accentColor : tertiaryBg },
        ]}
        accessibilityLabel={`${isSelected ? 'Remove' : 'Add'} ${fullLabel} indicator`}
        accessibilityRole="button"
        accessibilityState={{ selected: isSelected }}
      >
        <Text
          variant={isSelected ? 'subheadSemiBold' : 'subhead'}
          style={{
            color: isSelected ? accentTextColor : labelColor,
          }}
        >
          {shortLabel}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

const INDICATOR_LABELS: Record<Indicator, { short: string; full: string }> = {
  MA50: { short: 'MA50', full: 'Moving Average (50)' },
  EMA20: { short: 'EMA20', full: 'EMA (20)' },
  EMA12: { short: 'EMA12', full: 'EMA (12)' },
  MACD: { short: 'MACD', full: 'MACD Line' },
  RSI: { short: 'RSI', full: 'Relative Strength Index' },
  VOL: { short: 'VOL', full: 'Volume' },
  BB: { short: 'BB', full: 'Bollinger Bands' },
};

function IndicatorSelectorComponent({
  available,
  selected,
  onToggle,
}: IndicatorSelectorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleToggle = useCallback(
    (indicator: Indicator) => {
      onToggle(indicator);
    },
    [onToggle],
  );

  return (
    <GlassCard>
      <Text variant="headline" style={styles.title}>
        Technical Indicators
      </Text>
      <View style={styles.grid}>
        {available.map((indicator) => {
          const isSelected = selected.includes(indicator);
          const label = INDICATOR_LABELS[indicator];
          return (
            <IndicatorChip
              key={indicator}
              indicator={indicator}
              isSelected={isSelected}
              onPress={() => handleToggle(indicator)}
              accentColor={theme.colors.accent}
              tertiaryBg={theme.colors.tertiaryBackground}
              accentTextColor={theme.colors.accentButtonText}
              labelColor={theme.colors.label}
              shortLabel={label.short}
              fullLabel={label.full}
            />
          );
        })}
      </View>
    </GlassCard>
  );
}

IndicatorSelectorComponent.displayName = 'IndicatorSelector';

export const IndicatorSelector = memo(IndicatorSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  title: {
    color: theme.colors.label,
    marginBottom: theme.spacing.p3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p2,
  },
  chip: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
  },
}));
