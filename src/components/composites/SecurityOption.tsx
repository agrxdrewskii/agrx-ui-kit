// src/components/composites/SecurityOption.tsx
// Tier 1 Composite - Security option for 2FA settings

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, Badge, Switch } from '../primitives';

export interface SecurityOptionProps {
  label: string;
  description?: string;
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
  style?: ViewStyle;
  badge?: string;
}

function SecurityOptionComponent({
  label,
  description,
  enabled,
  onEnabledChange,
  style,
  badge,
}: SecurityOptionProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.labelRow}>
        <View style={styles.labelContainer}>
          <Text variant="headline">{label}</Text>
          {description && (
            <Text variant="caption1" style={styles.description}>
              {description}
            </Text>
          )}
        </View>
        <View style={styles.badgeContainer}>
          {badge && <Badge variant="gain">{badge}</Badge>}
          <Switch
            value={enabled}
            onValueChange={onEnabledChange}
          />
        </View>
      </View>
    </View>
  );
}

SecurityOptionComponent.displayName = 'SecurityOption';
export const SecurityOption = memo(SecurityOptionComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingVertical: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelContainer: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  description: {
    color: theme.colors.secondaryLabel,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
}));
