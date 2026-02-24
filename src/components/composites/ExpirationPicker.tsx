// src/components/composites/ExpirationPicker.tsx
// Tier 1 Composite — Horizontal scrolling expiration date chips (Robinhood/Webull style)

import React, { memo, useCallback } from 'react';
import { ScrollView, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';

export interface ExpirationPickerProps {
  expirations: string[];
  selected: string;
  onSelect: (expiration: string) => void;
}

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function formatExpiration(iso: string): string {
  const d = new Date(iso);
  return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
}

function getDTE(iso: string): number {
  return Math.max(0, Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000));
}

interface ExpirationChipProps {
  exp: string;
  isSelected: boolean;
  onPress: () => void;
}

const ExpirationChip = memo(function ExpirationChip({
  exp,
  isSelected,
  onPress,
}: ExpirationChipProps) {
  const { theme } = useUnistyles();
  const { animatedStyle, pressHandlers } = usePress('chip');
  const dte = getDTE(exp);
  const isUrgent = dte <= 7;
  const isWarn = dte > 7 && dte <= 14;

  const dteLabelColor = isSelected
    ? theme.colors.accentButtonText
    : isUrgent
      ? theme.colors.loss
      : isWarn
        ? theme.colors.warn
        : theme.colors.tertiaryLabel;

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.chip,
          isSelected
            ? { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent }
            : { backgroundColor: theme.colors.secondaryBackground, borderColor: theme.colors.cardBorder },
        ]}
        accessibilityLabel={`Expiration ${formatExpiration(exp)}, ${dte} days`}
        accessibilityRole="button"
        accessibilityState={{ selected: isSelected }}
      >
        <Text
          variant="caption1"
          style={{
            ...theme.typography.caption1SemiBold,
            color: isSelected ? theme.colors.accentButtonText : theme.colors.label,
          }}
        >
          {formatExpiration(exp)}
        </Text>
        <Text
          variant="caption2"
          style={{ color: dteLabelColor }}
        >
          {dte}d
        </Text>
      </Pressable>
    </Animated.View>
  );
});
ExpirationChip.displayName = 'ExpirationChip';

function ExpirationPickerComponent({
  expirations,
  selected,
  onSelect,
}: ExpirationPickerProps): React.JSX.Element {
  const handleSelect = useCallback((exp: string) => () => { onSelect(exp); }, [onSelect]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {expirations.map((exp) => (
        <ExpirationChip
          key={exp}
          exp={exp}
          isSelected={exp === selected}
          onPress={handleSelect(exp)}
        />
      ))}
    </ScrollView>
  );
}

ExpirationPickerComponent.displayName = 'ExpirationPicker';
export const ExpirationPicker = memo(ExpirationPickerComponent);

const styles = StyleSheet.create((theme) => ({
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    gap: theme.spacing.p2,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    borderWidth: 1,
  },
}));
