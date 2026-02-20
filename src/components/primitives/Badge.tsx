// src/components/primitives/Badge.tsx
// Tier 0 Primitive — Pill-shaped badge with soft tinted backgrounds
// Compound component: Badge, Badge.Text, Badge.Icon
// Backward compat: string/number children auto-wrapped in Badge.Text

import React, { memo, createContext, useContext } from 'react';
import { View } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

// ── Types ───────────────────────────────────────────────────────────────────

export type BadgeVariant = 'gain' | 'loss' | 'warn' | 'neutral' | 'accent' | 'orange' | 'purple' | 'pink' | 'amberBright' | 'lime';

// ── Context ─────────────────────────────────────────────────────────────────

interface BadgeContextValue {
  variant: BadgeVariant;
  mono: boolean;
}

const BadgeContext = createContext<BadgeContextValue>({ variant: 'neutral', mono: false });

// ── Sub-components ──────────────────────────────────────────────────────────

interface BadgeTextProps {
  children: React.ReactNode;
  style?: TextStyle;
}

const BadgeText = memo(function BadgeText({ children, style }: BadgeTextProps): React.JSX.Element {
  const { variant, mono } = useContext(BadgeContext);
  return (
    <Text
      variant="caption2"
      style={{ ...styles.text(variant), ...(mono ? styles.mono : undefined), ...style }}
    >
      {children}
    </Text>
  );
});
BadgeText.displayName = 'Badge.Text';

interface BadgeIconProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const BadgeIcon = memo(function BadgeIcon({ children, style }: BadgeIconProps): React.JSX.Element {
  return <View style={[styles.icon, style]}>{children}</View>;
});
BadgeIcon.displayName = 'Badge.Icon';

// ── Main component ──────────────────────────────────────────────────────────

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  mono?: boolean;
  style?: ViewStyle;
}

function BadgeComponent({ children, variant = 'neutral', mono = false, style }: BadgeProps): React.JSX.Element {
  // Backward compat: if children is a plain string/number, auto-wrap in Badge.Text
  const isCompound = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && (
      (child.type as { displayName?: string }).displayName === 'Badge.Text' ||
      (child.type as { displayName?: string }).displayName === 'Badge.Icon'
    ),
  );

  return (
    <BadgeContext.Provider value={{ variant, mono }}>
      <View
        style={[styles.container(variant), style]}
        accessibilityRole="text"
      >
        {isCompound ? (
          children
        ) : (
          <BadgeText>{children}</BadgeText>
        )}
      </View>
    </BadgeContext.Provider>
  );
}

BadgeComponent.displayName = 'Badge';

// ── Compound export ─────────────────────────────────────────────────────────

export const Badge = Object.assign(memo(BadgeComponent), {
  Text: BadgeText,
  Icon: BadgeIcon,
});

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: (variant: BadgeVariant) => ({
    alignSelf: 'flex-start' as const,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.chipPy,
    borderRadius: theme.radii.full,
    backgroundColor:
      variant === 'gain'        ? theme.colors.gainSoft
      : variant === 'loss'      ? theme.colors.lossSoft
      : variant === 'warn'      ? theme.colors.warnSoft
      : variant === 'accent'    ? theme.colors.accentTint
      : variant === 'orange'    ? theme.colors.orangeSoft
      : variant === 'purple'    ? theme.colors.purpleSoft
      : variant === 'pink'      ? theme.colors.pinkSoft
      : variant === 'amberBright' ? theme.colors.amberBrightSoft
      : variant === 'lime'     ? theme.colors.limeSoft
      : theme.colors.tertiaryBackground,
  }),
  text: (variant: BadgeVariant) => ({
    ...theme.typography.caption2SemiBold,
    color:
      variant === 'gain'        ? theme.colors.gain
      : variant === 'loss'      ? theme.colors.loss
      : variant === 'warn'      ? theme.colors.warn
      : variant === 'accent'    ? theme.colors.accent
      : variant === 'orange'    ? theme.colors.orange
      : variant === 'purple'    ? theme.colors.purple
      : variant === 'pink'      ? theme.colors.pink
      : variant === 'amberBright' ? theme.colors.amberBright
      : variant === 'lime'     ? theme.colors.lime
      : theme.colors.secondaryLabel,
  }),
  mono: {
    fontFamily: theme.fontFamily.mono,
  },
  icon: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
}));
