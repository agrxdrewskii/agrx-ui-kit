import React, { memo } from 'react';
import { View, Text, Image, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export type AvatarSize = 'small' | 'medium' | 'large';

const SIZES: Record<AvatarSize, number> = {
  small: 32,
  medium: 40,
  large: 56,
};

export interface AvatarProps {
  style?: ViewStyle;
  size?: AvatarSize;
  source?: { uri: string };
  fallback?: string;
}

function AvatarComponent({
  style,
  size = 'medium',
  source,
  fallback,
}: AvatarProps): React.JSX.Element {
  useUnistyles();
  const dimension = SIZES[size];
  const label = fallback ? fallback.charAt(0).toUpperCase() : '?';

  return (
    <View
      style={[
        styles.container,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
        },
        style,
      ]}
      accessibilityLabel={fallback ? `Avatar for ${fallback}` : 'Avatar'}
      accessibilityRole="image"
    >
      {source ? (
        <Image source={source} style={{ width: dimension, height: dimension }} />
      ) : (
        <Text style={styles.fallback}>{label}</Text>
      )}
    </View>
  );
}

AvatarComponent.displayName = 'Avatar';

export const Avatar = memo(AvatarComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.secondaryBackground,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  fallback: {
    ...theme.typography.headline,
    color: theme.colors.secondaryLabel,
  },
}));
