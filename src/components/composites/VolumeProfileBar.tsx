// src/components/composites/VolumeProfileBar.tsx
// Tier 1 Composite — Horizontal volume bar for each trading ladder level

import React, { memo, useMemo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';

export interface VolumeProfileBarProps {
  volume: number;
  maxVolume: number;
  isPOC?: boolean;
}

function VolumeProfileBarComponent({
  volume,
  maxVolume,
  isPOC = false,
}: VolumeProfileBarProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const fillWidth = useMemo(() => {
    if (maxVolume <= 0) return '0%';
    const pct = Math.min(1, volume / maxVolume) * 100;
    return `${pct}%`;
  }, [volume, maxVolume]);

  const fillColor = isPOC ? theme.colors.accent : theme.colors.secondaryLabel;

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: fillWidth, backgroundColor: fillColor } as ViewStyle,
          ]}
        />
      </View>
      <Text
        variant="caption2"
        style={isPOC ? styles.volumeTextPOC : styles.volumeText}
      >
        {volume.toLocaleString()}
      </Text>
    </View>
  );
}

VolumeProfileBarComponent.displayName = 'VolumeProfileBar';

export const VolumeProfileBar = memo(VolumeProfileBarComponent);
export default VolumeProfileBar;

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    gap: theme.spacing.p0_5,
    justifyContent: 'center',
  },
  track: {
    height: 6,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.separator,
    overflow: 'hidden',
  },
  fill: {
    height: 6,
    borderRadius: theme.radii.full,
  },
  volumeText: {
    color: theme.colors.tertiaryLabel,
    ...theme.typography.caption2,
    textAlign: 'center',
  },
  volumeTextPOC: {
    ...theme.typography.caption2Bold,
    color: theme.colors.accent,
    textAlign: 'center',
  },
}));
