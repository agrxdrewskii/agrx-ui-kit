// src/components/charts/composites/TimeframeSelector.tsx
// Segmented pill control for timeframe selection (1D / 1W / 1M / 3M / 1Y / All).

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { TimeframePill } from '../primitives/TimeframePill';
import type { Timeframe } from '../core/chartTypes';

export interface TimeframeSelectorProps {
  selected: Timeframe;
  onChange: (tf: Timeframe) => void;
  options?: Timeframe[];
}

const DEFAULT_TIMEFRAMES: Timeframe[] = ['1D', '1W', '1M', '3M', '1Y', 'All'];

function TimeframeSelectorComponent({
  selected,
  onChange,
  options = DEFAULT_TIMEFRAMES,
}: TimeframeSelectorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  return (
    <View
      style={styles.container}
      accessibilityRole="tablist"
      accessibilityLabel="Timeframe selector"
    >
      {options.map((tf) => {
        const isActive = tf === selected;
        return (
          <TimeframePill
            key={tf}
            label={tf}
            isActive={isActive}
            onPress={() => onChange(tf)}
            activeColor={theme.colors.accent}
            activeBg={theme.colors.accentTint}
            inactiveColor={theme.colors.tertiaryLabel}
          />
        );
      })}
    </View>
  );
}

TimeframeSelectorComponent.displayName = 'TimeframeSelector';

export const TimeframeSelector = memo(TimeframeSelectorComponent);

// ── Styles ──

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.p1,
  },

}));
