// src/components/navigation/TabBarIcon.tsx
// Simple wrapper around Ionicons for tab bar icons

import React, { memo } from 'react';
import { Ionicons } from '@expo/vector-icons';

interface TabBarIconProps {
  name: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  size?: number;
}

export const TabBarIcon = memo(function TabBarIcon({ name, color, size = 24 }: TabBarIconProps) {
  return <Ionicons name={name} size={size} color={color} />;
});
TabBarIcon.displayName = 'TabBarIcon';
