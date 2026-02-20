// src/components/composites/LanguageSelector.tsx
// Tier 1 Composite - Language selector (Greek/English)

import { memo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';

export type Language = 'en' | 'el';

export interface LanguageSelectorProps {
  value: Language;
  onValueChange: (value: Language) => void;
  style?: ViewStyle;
}

const LANGUAGES: { key: Language; name: string; nativeName: string }[] = [
  { key: 'en', name: 'English', nativeName: 'English' },
  { key: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
];

function LanguageSelectorComponent({ value, onValueChange, style }: LanguageSelectorProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {LANGUAGES.map((lang) => (
        <Pressable
          key={lang.key}
          style={[styles.option, value === lang.key && styles.activeOption]}
          onPress={() => onValueChange(lang.key)}
          accessibilityRole="button"
          accessibilityLabel={`Select ${lang.name}`}
          accessibilityState={{ selected: value === lang.key }}
        >
          <Text
            variant="headline"
            style={value === lang.key ? styles.activeText : styles.inactiveText}
          >
            {lang.nativeName}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

LanguageSelectorComponent.displayName = 'LanguageSelector';
export const LanguageSelector = memo(LanguageSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
    padding: theme.spacing.p1,
    gap: theme.spacing.p2,
  },
  option: {
    flex: 1,
    paddingVertical: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
    borderRadius: theme.radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeOption: {
    backgroundColor: theme.colors.accent,
  },
  activeText: {
    color: theme.colors.accentButtonText,
  },
  inactiveText: {
    color: theme.colors.secondaryLabel,
  },
}));
