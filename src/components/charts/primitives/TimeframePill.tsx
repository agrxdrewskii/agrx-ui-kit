// src/components/charts/primitives/TimeframePill.tsx
// Shared timeframe pill button used by ChartToolbar and TimeframeSelector.

import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../../primitives/Text';

export interface TimeframePillProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
  activeColor: string;
  activeBg: string;
  inactiveColor: string;
}

function TimeframePillComponent({
  label,
  isActive,
  onPress,
  activeColor,
  activeBg,
  inactiveColor,
}: TimeframePillProps): React.JSX.Element {
  const { theme } = useUnistyles();

  return (
    <Pressable
      onPress={onPress}
      style={[styles.pill, isActive && { backgroundColor: activeBg }]}
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={`${label} timeframe`}
    >
      <Text
        variant="caption2"
        style={{
          color: isActive ? activeColor : inactiveColor,
          fontFamily: isActive ? theme.fontFamily.semiBold : theme.fontFamily.medium,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

TimeframePillComponent.displayName = 'TimeframePill';

export const TimeframePill = memo(TimeframePillComponent);

const styles = StyleSheet.create((theme) => ({
  pill: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 36,
  },
}));
