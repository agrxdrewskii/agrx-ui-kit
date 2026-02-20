// src/components/composites/ExpirationPill.tsx
// Tier 1 Composite - Horizontal expiration date selector pills

import React, { memo, useCallback } from 'react';
import { View, ScrollView } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { TappableCard } from './TappableCard';

export interface ExpirationDate {
  date: Date;
  label: string;
  isITM: boolean;
}

export interface ExpirationPillProps {
  expirations: ExpirationDate[];
  selected: Date;
  onSelect: (date: Date) => void;
}

function ExpirationPillComponent({
  expirations,
  selected,
  onSelect,
}: ExpirationPillProps): React.JSX.Element {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { theme } = useUnistyles();

  const handleSelect = useCallback(
    (date: Date) => {
      onSelect(date);
    },
    [onSelect],
  );

  const _formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 7) return `${diffDays}d`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)}w`;
    return `${Math.ceil(diffDays / 30)}mo`;
  };

  const scrollViewRef = React.useRef<ScrollView>(null);

  const scrollToSelected = React.useCallback(() => {
    if (scrollViewRef.current) {
      const selectedIndex = expirations.findIndex((e) => e.date.getTime() === selected.getTime());
      if (selectedIndex >= 0) {
        scrollViewRef.current.scrollTo({
          x: selectedIndex * 100,
          animated: true,
        });
      }
    }
  }, [expirations, selected]);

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
        {expirations.map((expiry) => {
          const isSelected = expiry.date.getTime() === selected.getTime();
          const isITM = expiry.isITM;

          return (
            <TappableCard
              key={expiry.date.toISOString()}
              onPress={() => handleSelect(expiry.date)}
              style={[styles.pill, isSelected && styles.pillSelected, isITM && styles.itmPill]}
            >
              <View style={styles.pillContent}>
                <Text
                  variant="caption1"
                  style={isSelected ? styles.pillTextActive : styles.pillText}
                >
                  {expiry.label}
                </Text>
                {isITM && (
                  <Text variant="caption1" style={styles.itmLabel}>
                    ITM
                  </Text>
                )}
              </View>
            </TappableCard>
          );
        })}
      </ScrollView>
    </View>
  );
}

ExpirationPillComponent.displayName = 'ExpirationPill';
export const ExpirationPill = memo(ExpirationPillComponent);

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
    minWidth: 80,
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
  pillContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  itmPill: {
    backgroundColor: theme.colors.tertiaryBackground,
    opacity: 0.7,
  },
  itmLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.warn,
  },
}));
