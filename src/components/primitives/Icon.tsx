// src/components/primitives/Icon.tsx
// Tier 0 Primitive — Themed icon component (wraps Ionicons)

import React, { memo } from 'react';
import { type ViewStyle } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';

export type IconName = keyof typeof Ionicons.glyphMap;

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

function IconComponent({
  name,
  size = 24,
  color,
  style,
  accessibilityLabel,
}: IconProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const iconColor = color ?? theme.colors.secondaryLabel;

  return (
    <Ionicons
      name={name}
      size={size}
      color={iconColor}
      style={style}
      accessibilityLabel={accessibilityLabel ?? name}
      accessibilityRole="image"
    />
  );
}

IconComponent.displayName = 'Icon';

export const Icon = memo(IconComponent);
