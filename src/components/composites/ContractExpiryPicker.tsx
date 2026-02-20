// src/components/composites/ContractExpiryPicker.tsx
// Tier 1 Composite — Horizontal scrollable pill selector for futures expiry months

import React, { memo, useCallback, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';
import type { FuturesContract } from './ContractCard';

export interface ContractExpiryPickerProps {
  contracts: FuturesContract[];
  selectedId: string;
  onSelect: (id: string) => void;
}

interface PillProps {
  id: string;
  label: string;
  isSelected: boolean;
  onPress: () => void;
  accentColor: string;
  accentBorderColor: string;
}

const Pill = memo(function Pill({ id: _id, label, isSelected, onPress, accentColor, accentBorderColor }: PillProps) {
  const { animatedStyle, pressHandlers } = usePress('chip');
  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.pill,
          isSelected && { backgroundColor: accentColor, borderColor: accentBorderColor },
        ]}
        accessibilityLabel={`Expiry ${label}`}
        accessibilityRole="button"
        accessibilityState={{ selected: isSelected }}
      >
        <Text
          variant="caption1"
          style={isSelected ? styles.pillTextSelected : styles.pillText}
        >
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

function ContractExpiryPickerComponent({
  contracts,
  selectedId,
  onSelect,
}: ContractExpiryPickerProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const pills = useMemo(
    () =>
      contracts.map((c) => {
        const d = new Date(c.expiry);
        const month = d
          .toLocaleDateString('en-US', { month: 'short' })
          .toUpperCase();
        const year = d.getFullYear().toString().slice(2);
        return { id: c.id, label: `${month} ${year}` };
      }),
    [contracts],
  );

  const handleSelect = useCallback(
    (id: string) => {
      onSelect(id);
    },
    [onSelect],
  );

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {pills.map((pill) => (
          <Pill
            key={pill.id}
            id={pill.id}
            label={pill.label}
            isSelected={pill.id === selectedId}
            onPress={() => handleSelect(pill.id)}
            accentColor={theme.colors.accent}
            accentBorderColor={theme.colors.accent}
          />
        ))}
      </ScrollView>
    </View>
  );
}

ContractExpiryPickerComponent.displayName = 'ContractExpiryPicker';

export const ContractExpiryPicker = memo(ContractExpiryPickerComponent);
export default ContractExpiryPicker;

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    height: 44,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p2,
    alignItems: 'center',
  },
  pill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.secondaryBackground,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    ...theme.typography.caption1Medium,
    color: theme.colors.label,
  },
  pillTextSelected: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },

}));
