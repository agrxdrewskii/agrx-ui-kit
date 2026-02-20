// src/components/composites/ThemeSelector.tsx
// Tier 1 Composite — Theme selector with live preview (light/dark/OLED)

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';

export type ThemeName = 'light' | 'dark' | 'oled';

export interface ThemeSelectorProps {
  value: ThemeName;
  onValueChange: (value: ThemeName) => void;
}

const THEMES: { key: ThemeName; label: string; icon: string; desc: string }[] = [
  { key: 'light', label: 'Light', icon: 'sunny-outline', desc: 'Clean & bright' },
  { key: 'dark',  label: 'Dark',  icon: 'moon-outline',  desc: 'Navy blue' },
  { key: 'oled',  label: 'OLED',  icon: 'contrast-outline', desc: 'Pure black' },
];

interface ThemeOptionProps {
  themeKey: ThemeName;
  label: string;
  icon: string;
  desc: string;
  isActive: boolean;
  onPress: () => void;
  accentColor: string;
  secondaryLabelColor: string;
}

const ThemeOption = memo(function ThemeOption({
  themeKey: _themeKey,
  label,
  icon,
  desc,
  isActive,
  onPress,
  accentColor,
  secondaryLabelColor,
}: ThemeOptionProps) {
  const { animatedStyle, pressHandlers } = usePress('iconButton');
  return (
    <Animated.View style={[{ flex: 1 }, animatedStyle]}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.option,
          isActive && styles.activeOption,
        ]}
        accessibilityLabel={`${label} theme: ${desc}`}
        accessibilityRole="radio"
        accessibilityState={{ selected: isActive }}
      >
        <Ionicons
          name={icon as keyof typeof Ionicons.glyphMap}
          size={20}
          color={isActive ? accentColor : secondaryLabelColor}
        />
        <Text
          variant="subhead"
          style={isActive ? styles.activeLabel : styles.inactiveLabel}
        >
          {label}
        </Text>
        <Text
          variant="caption2"
          style={styles.desc}
        >
          {desc}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

function ThemeSelectorComponent({ value, onValueChange }: ThemeSelectorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleSelect = useCallback(
    (key: ThemeName) => onValueChange(key),
    [onValueChange],
  );

  return (
    <View style={styles.container}>
      {THEMES.map((t) => (
        <ThemeOption
          key={t.key}
          themeKey={t.key}
          label={t.label}
          icon={t.icon}
          desc={t.desc}
          isActive={value === t.key}
          onPress={() => handleSelect(t.key)}
          accentColor={theme.colors.accent}
          secondaryLabelColor={theme.colors.secondaryLabel}
        />
      ))}
    </View>
  );
}

ThemeSelectorComponent.displayName = 'ThemeSelector';

export const ThemeSelector = memo(ThemeSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  option: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    gap: theme.spacing.p1,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeOption: {
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.accentTint,
  },

  activeLabel: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.accent,
  },
  inactiveLabel: {
    color: theme.colors.secondaryLabel,
  },
  desc: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
}));
