// src/components/layouts/LearnAndEarnHubLayout.tsx
// Tier 2 Layout — Learn & Earn hub screen with module list and progress summary

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import { ModuleListItem } from '../composites/ModuleListItem';
import type { LearnModule } from '../composites/ModuleListItem';

// ── Types ────────────────────────────────────────────────────────────────────
export interface LearnAndEarnHubLayoutProps {
  modules: LearnModule[];
  totalCreditsEarned: number;
  modulesCompleted: number;
  onModulePress?: (id: string) => void;
  onBack?: () => void;
}

// ── Component ────────────────────────────────────────────────────────────────
function LearnAndEarnHubLayoutComponent({
  modules,
  totalCreditsEarned,
  modulesCompleted,
  onModulePress,
  onBack,
}: LearnAndEarnHubLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const totalModules = modules.length;
  const progressPercent = totalModules > 0 ? Math.round((modulesCompleted / totalModules) * 100) : 0;

  const handleModulePress = useCallback(
    (id: string) => {
      onModulePress?.(id);
    },
    [onModulePress],
  );

  const renderModuleItem = useCallback(
    ({ item }: { item: LearnModule }) => (
      <ModuleListItem module={item} onPress={handleModulePress} />
    ),
    [handleModulePress],
  );

  const moduleKeyExtractor = useCallback(
    (item: LearnModule) => item.id,
    [],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
          <View style={styles.headerRow}>
            {onBack && (
              <Pressable
                onPress={handleBack}
                style={styles.backButton}
                accessibilityLabel="Go back"
                accessibilityRole="button"
              >
                <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
              </Pressable>
            )}
          <Ionicons name="school-outline" size={24} color={theme.colors.accent} />
          <Text variant="title1" style={styles.headerTitle}>
            Learn & Earn
          </Text>
        </View>
      </View>

      <View style={styles.scroll}>
        <FlashList
          data={modules}
          renderItem={renderModuleItem}
          keyExtractor={moduleKeyExtractor}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <GlassCard style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <Text variant="headline" style={styles.progressTitle}>
                  {modulesCompleted} of {totalModules} modules completed
                </Text>
                <Text variant="headline" style={styles.earnedAmount}>
                  €{totalCreditsEarned} earned
                </Text>
              </View>

              {/* Progress bar */}
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${progressPercent}%` as `${number}%` },
                  ]}
                />
              </View>
              <Text variant="caption2" style={styles.progressPercent}>
                {progressPercent}% complete
              </Text>
            </GlassCard>
          }
          ListFooterComponent={<View style={{ height: insets.bottom + theme.spacing.p8 }} />}
        />
      </View>
    </View>
  );
}

LearnAndEarnHubLayoutComponent.displayName = 'LearnAndEarnHubLayout';

export const LearnAndEarnHubLayout = memo(LearnAndEarnHubLayoutComponent);

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  headerTitle: {
    color: theme.colors.headingPrimary,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p3,
  },
  progressCard: {
    gap: theme.spacing.p3,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    color: theme.colors.label,
    flex: 1,
  },
  earnedAmount: {
    ...theme.typography.headlineBold,
    color: theme.colors.gain,
  },
  progressTrack: {
    height: 6,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.full,
  },
  progressPercent: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
}));
