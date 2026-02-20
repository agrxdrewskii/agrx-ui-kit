// src/components/primitives/Leaderboard.tsx
// Tier 0 Primitive - Leaderboard component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface LeaderboardProps {
  children?: React.ReactNode;
  style?: ViewStyle;
}

function LeaderboardComponent({ children, style }: LeaderboardProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

LeaderboardComponent.displayName = 'Leaderboard';
export const Leaderboard = memo(LeaderboardComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p2,
  },
}));
