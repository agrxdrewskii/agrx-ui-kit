// src/components/primitives/Tooltip.tsx
// Tier 0 Primitive — Tooltip component

import React, { memo, useState, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface TooltipProps {
  children: React.ReactNode;
  style?: ViewStyle;
  content: React.ReactNode;
}

function TooltipComponent({ children, style, content }: TooltipProps): React.JSX.Element {
  const [visible, setVisible] = useState(false);

  const showTooltip = useCallback(() => setVisible(true), []);
  const hideTooltip = useCallback(() => setVisible(false), []);

  return (
    <View style={[styles.wrapper, style]}>
      <Pressable
        onPressIn={showTooltip}
        onPressOut={hideTooltip}
        accessibilityRole="button"
        accessibilityLabel="Show tooltip"
      >
        {children}
      </Pressable>
        {visible && (
          <View
            style={styles.tooltip}
            accessibilityLiveRegion="polite"
            accessibilityRole="tooltip"
          >
            <Text variant="caption1" style={styles.text}>{content}</Text>
          </View>
        )}
    </View>
  );
}

TooltipComponent.displayName = 'Tooltip';

export const Tooltip = memo(TooltipComponent);

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    position: 'relative',
  },
  tooltip: {
    position: 'absolute',
    bottom: '100%',
    marginBottom: theme.spacing.p1,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.sm,
    padding: theme.spacing.p2,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
  },
  text: {
    color: theme.colors.label,
  },
}));
