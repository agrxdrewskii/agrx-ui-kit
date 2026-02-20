// src/components/composites/CountdownTimer.tsx
// Tier 1 Composite — Live countdown to a target date (flip-clock style)

import React, { memo, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface CountdownTimerProps {
  targetDate: string; // ISO date
  label?: string;
  compact?: boolean;
  style?: ViewStyle;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function calcRemaining(target: string): TimeRemaining {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

// ── Component ───────────────────────────────────────────────────────────────

function CountdownTimerComponent({
  targetDate,
  label,
  compact = false,
  style,
}: CountdownTimerProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [time, setTime] = useState<TimeRemaining>(() => calcRemaining(targetDate));

  useEffect(() => {
    setTime(calcRemaining(targetDate));
    const id = setInterval(() => {
      const next = calcRemaining(targetDate);
      setTime(next);
      if (next.days === 0 && next.hours === 0 && next.minutes === 0 && next.seconds === 0) {
        clearInterval(id);
      }
    }, 1_000);
    return () => clearInterval(id);
  }, [targetDate]);

  const compactLabel = useMemo(
    () => `${time.days}d ${time.hours}h ${pad(time.minutes)}m`,
    [time.days, time.hours, time.minutes],
  );

  const accessLabel = useMemo(
    () =>
      `${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds remaining`,
    [time.days, time.hours, time.minutes, time.seconds],
  );

  if (compact) {
    return (
      <View
        style={[styles.compactRow, style]}
        accessibilityLabel={accessLabel}
        accessibilityRole="timer"
      >
        {label ? (
          <Text variant="caption1" style={styles.labelText}>
            {label}
          </Text>
        ) : null}
        <Text variant="headline" style={{ color: theme.colors.accent }}>
          {compactLabel}
        </Text>
      </View>
    );
  }

  return (
    <View accessibilityLabel={accessLabel} accessibilityRole="timer">
      {label ? (
        <Text variant="caption1" style={styles.labelText}>
          {label}
        </Text>
      ) : null}

      <View style={[styles.row, style]}>
        <View style={styles.block}>
          <View style={styles.digitBox}>
            <Text variant="title1" style={styles.digit}>
              {pad(time.days)}
            </Text>
          </View>
          <Text variant="caption2" style={styles.unit}>
            DAYS
          </Text>
        </View>

        <Text variant="title2" style={styles.separator}>
          :
        </Text>

        <View style={styles.block}>
          <View style={styles.digitBox}>
            <Text variant="title1" style={styles.digit}>
              {pad(time.hours)}
            </Text>
          </View>
          <Text variant="caption2" style={styles.unit}>
            HRS
          </Text>
        </View>

        <Text variant="title2" style={styles.separator}>
          :
        </Text>

        <View style={styles.block}>
          <View style={styles.digitBox}>
            <Text variant="title1" style={styles.digit}>
              {pad(time.minutes)}
            </Text>
          </View>
          <Text variant="caption2" style={styles.unit}>
            MIN
          </Text>
        </View>

        <Text variant="title2" style={styles.separator}>
          :
        </Text>

        <View style={styles.block}>
          <View style={styles.digitBox}>
            <Text variant="title1" style={styles.digit}>
              {pad(time.seconds)}
            </Text>
          </View>
          <Text variant="caption2" style={styles.unit}>
            SEC
          </Text>
        </View>
      </View>
    </View>
  );
}

CountdownTimerComponent.displayName = 'CountdownTimer';

export const CountdownTimer = memo(CountdownTimerComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  compactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  labelText: {
    color: theme.colors.secondaryLabel,
    marginBottom: theme.spacing.p2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p1,
  },
  block: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  digitBox: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    minWidth: 52,
    alignItems: 'center',
  },
  digit: {
    color: theme.colors.accent,
  },
  unit: {
    ...theme.typography.caption2SemiBold,
    color: theme.colors.tertiaryLabel,
  },
  separator: {
    color: theme.colors.tertiaryLabel,
    marginBottom: theme.spacing.p5,
  },
}));
