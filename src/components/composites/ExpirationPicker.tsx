// src/components/composites/ExpirationPicker.tsx
// Tier 1 Composite — Horizontal scrolling pill selector for expiration dates

import React, { memo, useCallback } from 'react';
import { ScrollView, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';

export interface ExpirationPickerProps {
  expirations: string[]; // ISO date strings
  selected: string;
  onSelect: (expiration: string) => void;
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatExpiration(iso: string): string {
  const d = new Date(iso);
  return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
}

interface ExpirationPillProps {
  exp: string;
  isSelected: boolean;
  onPress: () => void;
  selectedBg: string;
  defaultBg: string;
}

const ExpirationPill = memo(function ExpirationPill({
  exp,
  isSelected,
  onPress,
  selectedBg,
  defaultBg,
}: ExpirationPillProps) {
  const { animatedStyle, pressHandlers } = usePress('chip');
  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[styles.pill, { backgroundColor: isSelected ? selectedBg : defaultBg }]}
        accessibilityLabel={`Expiration ${formatExpiration(exp)}`}
        accessibilityRole="button"
      >
        <Text variant="caption1" style={isSelected ? styles.pillTextSelected : styles.pillText}>
          {formatExpiration(exp)}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

function ExpirationPickerComponent({
  expirations,
  selected,
  onSelect,
}: ExpirationPickerProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleSelect = useCallback(
    (exp: string) => () => {
      onSelect(exp);
    },
    [onSelect],
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {expirations.map((exp) => (
        <ExpirationPill
          key={exp}
          exp={exp}
          isSelected={exp === selected}
          onPress={handleSelect(exp)}
          selectedBg={theme.colors.accent}
          defaultBg={theme.colors.secondaryBackground}
        />
      ))}
    </ScrollView>
  );
}

ExpirationPickerComponent.displayName = 'ExpirationPicker';

export const ExpirationPicker = memo(ExpirationPickerComponent);

const styles = StyleSheet.create((theme) => ({
  scrollContent: {
    paddingHorizontal: theme.spacing.p3,
    gap: theme.spacing.p2,
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
  },
  pill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
  },

  pillText: {
    color: theme.colors.label,
  },
  pillTextSelected: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
}));
