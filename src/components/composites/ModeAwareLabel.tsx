// src/components/composites/ModeAwareLabel.tsx
// Tier 1 Composite - Text label that displays different strings based on Simple/Advanced mode

import React, { memo } from 'react';
import type { TextStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useModeStore } from '../../stores/useModeStore';

import { Text } from '../primitives';

export interface ModeAwareLabelProps {
  simple: React.ReactNode;
  advanced: React.ReactNode;
  style?: TextStyle;
}

function ModeAwareLabelComponent({ simple, advanced, style }: ModeAwareLabelProps): React.JSX.Element {
  const mode = useModeStore((s) => s.mode);

    return (
      <Text style={{ ...styles.text, ...style }}>
        {mode === 'simple' ? simple : advanced}
      </Text>
    );
}

ModeAwareLabelComponent.displayName = 'ModeAwareLabel';
export const ModeAwareLabel = memo(ModeAwareLabelComponent);

const styles = StyleSheet.create((theme) => ({
  text: {
    ...theme.typography.body,
    color: theme.colors.label,
  },
}));
