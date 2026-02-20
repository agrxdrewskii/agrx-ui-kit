// src/components/composites/LossLimitSetting.tsx
// Tier 1 Composite — Configurable loss limits with toggle, progress, warnings

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface PeriodLimit {
  limit: number;
  used: number;
  enabled: boolean;
}

export interface LossLimits {
  daily: PeriodLimit;
  weekly: PeriodLimit;
  monthly: PeriodLimit;
}

type Period = 'daily' | 'weekly' | 'monthly';

export interface LossLimitSettingProps {
  limits: LossLimits;
  onLimitChange: (period: Period, value: number) => void;
  onToggle: (period: Period, enabled: boolean) => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const PERIOD_LABELS: Record<Period, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
};

const PERIODS: Period[] = ['daily', 'weekly', 'monthly'];

// ── Component ───────────────────────────────────────────────────────────────

function LossLimitSettingComponent({
  limits,
  onLimitChange: _onLimitChange,
  onToggle,
  style,
}: LossLimitSettingProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleToggle = useCallback(
    (period: Period) => {
      onToggle(period, !limits[period].enabled);
    },
    [limits, onToggle],
  );

  const getProgressColor = useCallback(
    (ratio: number) => {
      if (ratio > 0.8) return theme.colors.loss;
      if (ratio > 0.5) return theme.colors.warn;
      return theme.colors.gain;
    },
    [theme],
  );

  const getTrackColor = useCallback(
    (ratio: number) => {
      if (ratio > 0.8) return theme.colors.lossMuted;
      if (ratio > 0.5) return theme.colors.warnMuted;
      return theme.colors.gainMuted;
    },
    [theme],
  );

  return (
    <GlassCard style={style}>
      <View style={styles.inner}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Ionicons name="shield-checkmark-outline" size={22} color={theme.colors.accent} />
          <Text variant="title3" style={styles.headerText}>
            Loss Limits
          </Text>
        </View>

        {/* Period rows */}
        {PERIODS.map((period) => {
          const data = limits[period];
          const ratio = data.limit > 0 ? data.used / data.limit : 0;
          const clampedRatio = Math.min(ratio, 1);
          const progressColor = getProgressColor(ratio);
          const trackColor = getTrackColor(ratio);
          const showWarning = ratio >= 0.8;

          return (
            <View key={period} style={styles.periodBlock}>
              {/* Label + toggle row */}
              <View style={styles.periodTopRow}>
                <Text variant="headline" style={styles.periodLabel}>
                  {PERIOD_LABELS[period]}
                </Text>
                <Pressable
                  onPress={() => handleToggle(period)}
                  accessibilityLabel={`${data.enabled ? 'Disable' : 'Enable'} ${PERIOD_LABELS[period]} loss limit`}
                  accessibilityRole="button"
                  style={styles.toggleOuter}
                >
                  <View
                    style={[
                      styles.toggleTrack,
                      { backgroundColor: data.enabled ? theme.colors.accent : theme.colors.tertiaryBackground },
                    ]}
                  >
                    <View
                      style={[
                        styles.toggleThumb,
                        {
                          backgroundColor: theme.colors.accentButtonText,
                          transform: [{ translateX: data.enabled ? 16 : 0 }],
                        },
                      ]}
                    />
                  </View>
                </Pressable>
              </View>

              {data.enabled && (
                <>
                  {/* Limit amount display */}
                  <Text variant="caption1" style={styles.limitAmount}>
                    Limit: €{data.limit.toLocaleString()}
                  </Text>

                  {/* Progress bar */}
                  <View style={[styles.progressBarBg, { backgroundColor: trackColor }]}>
                    <View
                      style={[
                        styles.progressBarFill,
                        {
                          width: `${Math.round(clampedRatio * 100)}%`,
                          backgroundColor: progressColor,
                        },
                      ]}
                    />
                  </View>

                  {/* Used text */}
                  <Text variant="caption1" style={styles.usedText}>
                    €{data.used.toLocaleString()} of €{data.limit.toLocaleString()} used
                  </Text>

                  {/* Warning */}
                  {showWarning && (
                    <View style={styles.warningRow}>
                      <Ionicons name="warning-outline" size={14} color={theme.colors.loss} />
                      <Text variant="caption1" style={styles.warningText}>
                        Approaching your {PERIOD_LABELS[period].toLowerCase()} loss limit
                      </Text>
                    </View>
                  )}
                </>
              )}
            </View>
          );
        })}
      </View>
    </GlassCard>
  );
}

LossLimitSettingComponent.displayName = 'LossLimitSetting';

export const LossLimitSetting = memo(LossLimitSettingComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  inner: {
    gap: theme.spacing.p4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  headerText: {
    color: theme.colors.label,
  },
  periodBlock: {
    gap: theme.spacing.p2,
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  periodTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  periodLabel: {
    color: theme.colors.label,
  },
  toggleOuter: {
    padding: theme.spacing.p1,
  },
  toggleTrack: {
    width: 44,
    height: 28,
    borderRadius: theme.radii.full,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.p1,
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: theme.radii.full,
  },
  limitAmount: {
    color: theme.colors.secondaryLabel,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: theme.colors.separator,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: theme.radii.full,
  },
  usedText: {
    color: theme.colors.secondaryLabel,
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    backgroundColor: theme.colors.lossTint,
    borderRadius: theme.radii.sm,
    padding: theme.spacing.p2,
  },
  warningText: {
    color: theme.colors.loss,
  },
}));
