// src/components/layouts/ResponsibleTradingSettingsLayout.tsx
// Tier 2 Layout — Full responsible trading settings screen

import React, { memo, useCallback, useState } from 'react';
import { View, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import { LossLimitSetting, type LossLimits } from '../composites/LossLimitSetting';
import { TakeABreakModal, type BreakDuration } from '../composites/TakeABreakModal';
import { PortfolioHealthIndicator } from '../composites/PortfolioHealthIndicator';
import { EducationalNudge, type NudgeData } from '../composites/EducationalNudge';

// ── Types ───────────────────────────────────────────────────────────────────

export interface ResponsibleTradingSettingsLayoutProps {
  limits: LossLimits;
  diversificationScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  topHoldingPercent: number;
  assetClasses: number;
  nudges: NudgeData[];
  onLimitChange: (period: 'daily' | 'weekly' | 'monthly', value: number) => void;
  onToggle: (period: 'daily' | 'weekly' | 'monthly', enabled: boolean) => void;
  onTakeBreak: (duration: BreakDuration) => void;
  onDismissNudge: (id: string) => void;
  onLearnMore?: (id: string) => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function ResponsibleTradingSettingsLayoutComponent({
  limits,
  diversificationScore,
  riskLevel,
  topHoldingPercent,
  assetClasses,
  nudges,
  onLimitChange,
  onToggle,
  onTakeBreak,
  onDismissNudge,
  onLearnMore,
  onBack,
}: ResponsibleTradingSettingsLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [breakModalVisible, setBreakModalVisible] = useState(false);

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleOpenBreakModal = useCallback(() => {
    setBreakModalVisible(true);
  }, []);

  const handleCloseBreakModal = useCallback(() => {
    setBreakModalVisible(false);
  }, []);

  const handleConfirmBreak = useCallback(
    (duration: BreakDuration) => {
      onTakeBreak(duration);
      setBreakModalVisible(false);
    },
    [onTakeBreak],
  );

  const renderNudgeItem = useCallback(
    ({ item: nudge }: { item: NudgeData }) => (
      <EducationalNudge
        nudge={nudge}
        onDismiss={onDismissNudge}
        onLearnMore={onLearnMore}
      />
    ),
    [onDismissNudge, onLearnMore],
  );

  const keyExtractorNudge = useCallback(
    (item: NudgeData) => item.id,
    [],
  );

  const ListHeader = useCallback(
    () => (
      <>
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
            <Ionicons name="shield-checkmark" size={28} color={theme.colors.accent} />
            <Text variant="title1" style={styles.headerTitle}>
              Responsible Trading
            </Text>
          </View>
        </View>

        {/* Portfolio Health */}
        <PortfolioHealthIndicator
          diversificationScore={diversificationScore}
          riskLevel={riskLevel}
          topHoldingPercent={topHoldingPercent}
          assetClasses={assetClasses}
        />

        {/* Loss Limits */}
        <LossLimitSetting
          limits={limits}
          onLimitChange={onLimitChange}
          onToggle={onToggle}
        />

        {/* Take a Break section */}
        <GlassCard>
          <View style={styles.breakInner}>
            <View style={styles.breakHeaderRow}>
              <Ionicons name="pause-circle-outline" size={22} color={theme.colors.warn} />
              <Text variant="title3" style={styles.breakTitle}>
                Take a Break
              </Text>
            </View>
            <Text variant="body" style={styles.breakDescription}>
              Temporarily pause your trading account to avoid emotional decisions.
            </Text>
            <Pressable
              onPress={handleOpenBreakModal}
              accessibilityLabel="Start a trading break"
              accessibilityRole="button"
              style={styles.startBreakButton}
            >
              <View style={[styles.startBreakButtonTint, { backgroundColor: theme.colors.warn }]} />
              <Text variant="headline" style={styles.startBreakButtonText}>
                Start Break
              </Text>
            </Pressable>
          </View>
        </GlassCard>

        {/* Nudges section title */}
        {nudges.length > 0 && (
          <Text variant="headline" style={styles.nudgesSectionTitle}>
            Insights & Tips
          </Text>
        )}
      </>
    ),
    [
      onBack, handleBack, theme.colors.label, theme.colors.accent, theme.colors.warn,
      diversificationScore, riskLevel, topHoldingPercent, assetClasses,
      limits, onLimitChange, onToggle, handleOpenBreakModal, nudges.length,
    ],
  );

  const ListFooter = useCallback(
    () => <View style={{ height: insets.bottom + theme.spacing.p8 }} />,
    [insets.bottom, theme.spacing.p8],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.scrollView}>
        <FlashList
          data={nudges}
          renderItem={renderNudgeItem}
          keyExtractor={keyExtractorNudge}
          ListHeaderComponent={ListHeader}
          ListFooterComponent={ListFooter}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Take a Break Modal */}
      <TakeABreakModal
        visible={breakModalVisible}
        onClose={handleCloseBreakModal}
        onConfirm={handleConfirmBreak}
      />
    </View>
  );
}

ResponsibleTradingSettingsLayoutComponent.displayName = 'ResponsibleTradingSettingsLayout';
export const ResponsibleTradingSettingsLayout = memo(ResponsibleTradingSettingsLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p4,
  },
  header: {
    gap: theme.spacing.p1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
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
  breakInner: {
    gap: theme.spacing.p3,
  },
  breakHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  breakTitle: {
    color: theme.colors.label,
  },
  breakDescription: {
    color: theme.colors.secondaryLabel,
  },
  startBreakButton: {
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    overflow: 'hidden',
  },
  startBreakButtonTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.12,
  },
  startBreakButtonText: {
    color: theme.colors.warn,
  },
  nudgesSection: {
    gap: theme.spacing.p3,
  },
  nudgesSectionTitle: {
    color: theme.colors.label,
  },
}));
