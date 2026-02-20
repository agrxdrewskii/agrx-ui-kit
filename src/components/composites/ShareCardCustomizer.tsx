// src/components/composites/ShareCardCustomizer.tsx
// Tier 1 Composite — Customization panel for share card options

import React, { memo, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';
import type { ShareTemplate } from './ShareCard';

export interface ShareCardCustomizerProps {
  selectedTemplate: ShareTemplate;
  onTemplateChange: (t: ShareTemplate) => void;
  showChart: boolean;
  onShowChartChange: (v: boolean) => void;
  showUsername: boolean;
  onShowUsernameChange: (v: boolean) => void;
  showQR: boolean;
  onShowQRChange: (v: boolean) => void;
  style?: ViewStyle;
}

const TEMPLATES: { key: ShareTemplate; label: string }[] = [
  { key: 'minimal', label: 'Minimal' },
  { key: 'gradient', label: 'Gradient' },
  { key: 'chart', label: 'Chart' },
];

// ── Toggle row sub-component ───────────────────────────────────────

interface ToggleRowProps {
  label: string;
  value: boolean;
  onToggle: () => void;
}

const ToggleRow = memo(function ToggleRow({ label, value, onToggle }: ToggleRowProps) {
  const { theme } = useUnistyles();

  return (
    <Pressable
      onPress={onToggle}
      style={styles.toggleRow}
      accessibilityLabel={`${label} ${value ? 'on' : 'off'}`}
      accessibilityRole="switch"
    >
      <Text variant="body" style={styles.toggleLabel}>
        {label}
      </Text>
      <View
        style={[
          styles.toggleIndicator,
          {
            backgroundColor: value ? theme.colors.accent : theme.colors.tertiaryBackground,
          },
        ]}
      />
    </Pressable>
  );
});
ToggleRow.displayName = 'ToggleRow';

// ── Main Component ─────────────────────────────────────────────────

function ShareCardCustomizerComponent({
  selectedTemplate,
  onTemplateChange,
  showChart,
  onShowChartChange,
  showUsername,
  onShowUsernameChange,
  showQR,
  onShowQRChange,
  style,
}: ShareCardCustomizerProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleToggleChart = useCallback(() => {
    onShowChartChange(!showChart);
  }, [onShowChartChange, showChart]);

  const handleToggleUsername = useCallback(() => {
    onShowUsernameChange(!showUsername);
  }, [onShowUsernameChange, showUsername]);

  const handleToggleQR = useCallback(() => {
    onShowQRChange(!showQR);
  }, [onShowQRChange, showQR]);

  return (
    <GlassCard style={[styles.container, style]}>
      <Text variant="headline" style={styles.header}>
        Customize
      </Text>

      {/* Template selector pills */}
      <View style={styles.pillRow}>
        {TEMPLATES.map((t) => {
          const isSelected = t.key === selectedTemplate;
          return (
            <Pressable
              key={t.key}
              onPress={() => onTemplateChange(t.key)}
              style={[
                styles.pill,
                {
                  backgroundColor: isSelected
                    ? theme.colors.accent
                    : theme.colors.tertiaryBackground,
                },
              ]}
              accessibilityLabel={`Select ${t.label} template`}
              accessibilityRole="button"
            >
              <Text
                variant={isSelected ? 'caption1Bold' : 'caption1'}
                style={{
                  color: isSelected
                    ? theme.colors.accentButtonText
                    : theme.colors.secondaryLabel,
                }}
              >
                {t.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Toggle rows */}
      <View style={styles.toggles}>
        <ToggleRow label="Show Chart" value={showChart} onToggle={handleToggleChart} />
        <ToggleRow label="Show Username" value={showUsername} onToggle={handleToggleUsername} />
        <ToggleRow label="Show QR Code" value={showQR} onToggle={handleToggleQR} />
      </View>
    </GlassCard>
  );
}

ShareCardCustomizerComponent.displayName = 'ShareCardCustomizer';

export const ShareCardCustomizer = memo(ShareCardCustomizerComponent);
export default ShareCardCustomizer;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p4,
  },
  header: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  pillRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  pill: {
    flex: 1,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    alignItems: 'center',
  },
  toggles: {
    gap: theme.spacing.p1,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.p3,
  },
  toggleLabel: {
    color: theme.colors.label,
  },
  toggleIndicator: {
    width: 20,
    height: 20,
    borderRadius: theme.radii.full,
  },
}));
