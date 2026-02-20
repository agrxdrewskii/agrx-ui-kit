// src/components/composites/HorizontalPillSelector.tsx
// Tier 1 Composite - Horizontal pill selector for futures expiry

import React, { memo } from 'react';
import { View, ScrollView } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { TappableCard } from './TappableCard';

export interface ExpiryMonth {
  date: Date;
  label: string;
}

export interface HorizontalPillSelectorProps {
  expiries: ExpiryMonth[];
  selected: Date;
  onSelect: (date: Date) => void;
}

function HorizontalPillSelectorComponent({
  expiries,
  selected,
  onSelect,
}: HorizontalPillSelectorProps): React.JSX.Element {
  useUnistyles();

  const _formatDate = (date: Date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[date.getMonth()] + ' ' + date.getFullYear();
  };

  const scrollViewRef = React.useRef<ScrollView>(null);

  const scrollToSelected = React.useCallback(() => {
    if (scrollViewRef.current) {
      const selectedIndex = expiries.findIndex((e) => e.date.getTime() === selected.getTime());
      if (selectedIndex >= 0) {
        scrollViewRef.current.scrollTo({
          x: selectedIndex * 100,
          animated: true,
        });
      }
    }
  }, [expiries, selected]);

  React.useEffect(() => {
    scrollToSelected();
  }, [scrollToSelected]);

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        scrollEventThrottle={16}
      >
        {expiries.map((expiry) => {
          const isSelected = expiry.date.getTime() === selected.getTime();

          return (
            <TappableCard
              key={expiry.date.toISOString()}
              onPress={() => onSelect(expiry.date)}
              style={[
                styles.pill,
                isSelected && styles.pillSelected,
              ]}
            >
              <Text
                variant="caption1"
                style={isSelected ? styles.pillTextActive : styles.pillText}
              >
                {expiry.label}
              </Text>
            </TappableCard>
          );
        })}
      </ScrollView>
    </View>
  );
}

HorizontalPillSelectorComponent.displayName = 'HorizontalPillSelector';
export const HorizontalPillSelector = memo(HorizontalPillSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    height: 44,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p3,
    gap: theme.spacing.p2,
    alignItems: 'center',
  },
  pill: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.secondaryBackground,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    minWidth: 90,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillSelected: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accent,
  },
  pillText: {
    ...theme.typography.caption1,
    color: theme.colors.label,
  },
  pillTextActive: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
}));
