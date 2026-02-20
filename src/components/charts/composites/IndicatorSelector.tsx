// src/components/charts/composites/IndicatorSelector.tsx
// Modal/bottom sheet for selecting technical indicators.

import React, { memo } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { sizes } from '../../../theme/tokens/sizes';
import { Text } from '../../primitives/Text';
import { GlassCard } from '../../primitives/GlassCard';
import type { IndicatorConfig, IndicatorType } from '../core/indicators';

export interface IndicatorSelectorProps {
  visible: boolean;
  onClose: () => void;
  indicators: IndicatorConfig[];
  onToggle: (type: IndicatorType, period?: number) => void;
  onPeriodChange?: (type: IndicatorType, period: number) => void;
}

const INDICATOR_LABELS: Record<IndicatorType, string> = {
  sma: 'Simple Moving Average (SMA)',
  ema: 'Exponential Moving Average (EMA)',
  rsi: 'Relative Strength Index (RSI)',
  macd: 'Moving Average Convergence Divergence (MACD)',
  bollinger: 'Bollinger Bands',
};

const DEFAULT_PERIODS: Record<IndicatorType, number> = {
  sma: 20,
  ema: 12,
  rsi: 14,
  macd: 12,
  bollinger: 20,
};

const PERIOD_OPTIONS: Record<IndicatorType, number[]> = {
  sma: [5, 10, 20, 50, 100, 200],
  ema: [5, 10, 12, 20, 26, 50],
  rsi: [7, 14, 21, 28],
  macd: [8, 12, 16],
  bollinger: [10, 15, 20, 25, 30],
};

function IndicatorSelectorComponent({
  visible,
  onClose,
  indicators,
  onToggle,
  onPeriodChange,
}: IndicatorSelectorProps): React.JSX.Element | null {
  const { theme } = useUnistyles();

  if (!visible) {
    return null;
  }

  const isIndicatorEnabled = (type: IndicatorType): boolean => {
    return indicators.some((ind) => ind.type === type && ind.enabled);
  };

  const getIndicatorPeriod = (type: IndicatorType): number => {
    const indicator = indicators.find((ind) => ind.type === type);
    return indicator?.period ?? DEFAULT_PERIODS[type];
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <GlassCard style={styles.container}>
          <Pressable onPress={onClose}>
            <View style={styles.header}>
              <Text variant="title2">Technical Indicators</Text>
            </View>
          </Pressable>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {(Object.keys(INDICATOR_LABELS) as IndicatorType[]).map((type) => {
              const enabled = isIndicatorEnabled(type);
              const period = getIndicatorPeriod(type);
              const periodOptions = PERIOD_OPTIONS[type] ?? [period];

              return (
                <View key={type} style={styles.indicatorRow}>
                  <Pressable
                    style={styles.toggleArea}
                    onPress={() => onToggle(type, period)}
                    accessibilityRole="switch"
                    accessibilityState={{ checked: enabled }}
                    accessibilityLabel={`${INDICATOR_LABELS[type]} ${enabled ? 'enabled' : 'disabled'}`}
                  >
                    <View
                      style={[styles.toggle, enabled && { backgroundColor: theme.colors.accent }]}
                    >
                      {enabled && (
                        <Text variant="caption2" style={styles.checkmark}>
                          ✓
                        </Text>
                      )}
                    </View>
                    <Text
                      variant="body"
                      style={{
                        ...styles.label,
                        color: enabled ? theme.colors.label : theme.colors.secondaryLabel,
                      }}
                    >
                      {INDICATOR_LABELS[type]}
                    </Text>
                  </Pressable>

                  {enabled && onPeriodChange && (
                    <View style={styles.periodSelector}>
                      <Text variant="caption1" style={styles.periodLabel}>
                        Period:
                      </Text>
                      <View style={styles.periodPills}>
                        {periodOptions.map((p) => {
                          const isActive = p === period;
                          return (
                            <Pressable
                              key={p}
                              style={{
                                ...styles.periodPill,
                                ...(isActive ? { backgroundColor: theme.colors.accentTint } : {}),
                              }}
                              onPress={() => onPeriodChange(type, p)}
                              accessibilityRole="button"
                              accessibilityState={{ selected: isActive }}
                              accessibilityLabel={`Period ${p}`}
                            >
                              <Text
                                variant="caption1"
                                style={{
                                  color: isActive
                                    ? theme.colors.accent
                                    : theme.colors.tertiaryLabel,
                                }}
                              >
                                {p}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </View>
                    </View>
                  )}
                </View>
              );
            })}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              style={{
                ...styles.button,
                backgroundColor: theme.colors.accent,
              }}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Done"
            >
              <Text variant="body" style={styles.buttonText}>
                Done
              </Text>
            </Pressable>
          </View>
        </GlassCard>
      </Pressable>
    </View>
  );
}

IndicatorSelectorComponent.displayName = 'IndicatorSelector';

export const IndicatorSelector = memo(IndicatorSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  backdrop: {
    width: '100%',
    height: '100%',
  },
  container: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: theme.radii.lg,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.separator,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  indicatorRow: {
    marginBottom: theme.spacing.p3,
  },
  toggleArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  toggle: {
    width: sizes.iconLg,
    height: sizes.iconLg,
    borderRadius: theme.radii.full,
    borderWidth: 2,
    borderColor: theme.colors.tertiaryLabel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: theme.colors.label,
    fontSize: theme.typography.footnote.fontSize,
  },
  label: {
    flex: 1,
  },
  periodSelector: {
    marginTop: theme.spacing.p2,
    marginLeft: theme.spacing.p9,
  },
  periodLabel: {
    marginBottom: theme.spacing.p1,
    color: theme.colors.secondaryLabel,
  },
  periodPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p1,
  },
  periodPill: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    borderWidth: 1,
    borderColor: theme.colors.tertiaryLabel,
  },
  footer: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    borderTopWidth: 1,
    borderTopColor: theme.colors.separator,
  },
  button: {
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.semiBold,
  },
}));
