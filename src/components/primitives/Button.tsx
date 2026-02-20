// src/components/primitives/Button.tsx
// Tier 0 Primitive — Button with full state coverage
// Compound component: Button, Button.Text, Button.Icon, Button.Spinner
// Backward compat: string children + leftIcon/rightIcon/loading props still work
//
// States: default, pressed, disabled, loading
// Variants: filled (accent/gain/loss/warn), gray, outline, ghost
// Sizes: sm (36), md (44), lg (52)

import React, { memo, createContext, useContext } from 'react';
import { Pressable, View, ActivityIndicator } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';
import { usePress } from '../../hooks/usePress';

// ── Types ───────────────────────────────────────────────────────────────────

export type ButtonVariant = 'filled' | 'gray' | 'soft' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonColorScheme = 'accent' | 'gain' | 'loss' | 'warn';

// ── Context ─────────────────────────────────────────────────────────────────

interface ButtonContextValue {
  variant: ButtonVariant;
  size: ButtonSize;
}

const ButtonContext = createContext<ButtonContextValue>({ variant: 'filled', size: 'lg' });

// ── Sub-components ──────────────────────────────────────────────────────────

interface ButtonTextProps {
  children: React.ReactNode;
  style?: TextStyle;
}

const ButtonText = memo(function ButtonText({ children, style }: ButtonTextProps): React.JSX.Element {
  const { variant, size } = useContext(ButtonContext);
  const textStyle =
    variant === 'filled'
      ? styles.filledText
      : variant === 'gray' || variant === 'soft'
        ? styles.softText
        : variant === 'ghost'
          ? styles.ghostText
          : styles.accentText;

  return (
    <Text variant={size === 'sm' ? 'subhead' : 'headline'} style={{ ...textStyle, ...style }}>
      {children}
    </Text>
  );
});
ButtonText.displayName = 'Button.Text';

interface ButtonIconProps {
  children: React.ReactNode;
  position?: 'left' | 'right';
  style?: ViewStyle;
}

const ButtonIcon = memo(function ButtonIcon({ children, position = 'left', style }: ButtonIconProps): React.JSX.Element {
  return (
    <View style={[position === 'left' ? styles.iconLeft : styles.iconRight, style]}>
      {children}
    </View>
  );
});
ButtonIcon.displayName = 'Button.Icon';

interface ButtonSpinnerProps {
  color?: string;
}

const ButtonSpinner = memo(function ButtonSpinner({ color }: ButtonSpinnerProps): React.JSX.Element {
  const { variant } = useContext(ButtonContext);
  const { theme } = useUnistyles();
  const resolvedColor = color ?? (variant === 'filled' ? theme.colors.accentButtonText : theme.colors.accent);
  return <ActivityIndicator size="small" color={resolvedColor} />;
});
ButtonSpinner.displayName = 'Button.Spinner';

// ── Color helpers ───────────────────────────────────────────────────────────

function getFilledBg(scheme: ButtonColorScheme, colors: Record<string, string>): string {
  switch (scheme) {
    case 'gain': return colors.gain!;
    case 'loss': return colors.loss!;
    case 'warn': return colors.warn!;
    default:     return colors.accent!;
  }
}

function getFilledPressedBg(scheme: ButtonColorScheme, colors: Record<string, string>): string {
  switch (scheme) {
    case 'gain': return colors.gainPressed!;
    case 'loss': return colors.lossPressed!;
    case 'warn': return colors.warnPressed!;
    default:     return colors.accentSecondary!;
  }
}

// ── Main component ──────────────────────────────────────────────────────────

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  colorScheme?: ButtonColorScheme;
  size?: ButtonSize;
  onPress: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;

  // ── Legacy monolithic props (backward compat) ──
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

function ButtonComponent({
  children,
  variant = 'filled',
  colorScheme = 'accent',
  size = 'lg',
  onPress,
  disabled = false,
  fullWidth = true,
  style,
  // Legacy
  loading = false,
  leftIcon,
  rightIcon,
}: ButtonProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const isDisabled = disabled || loading;
  const themeColors = theme.colors as unknown as Record<string, string>;
  const ghostCfg = theme.button.ghost;
  const softCfg = theme.button.soft;

  const filledBg = getFilledBg(colorScheme, themeColors);
  const filledPressedBg = getFilledPressedBg(colorScheme, themeColors);

  const pressPreset = variant === 'ghost' ? 'ghost' : 'button';
  const { animatedStyle: pressStyle, pressHandlers } = usePress(pressPreset);

  // Detect compound mode: any child is a Button.* sub-component
  const isCompound = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && (
      (child.type as { displayName?: string }).displayName?.startsWith('Button.') ?? false
    ),
  );

  return (
    <ButtonContext.Provider value={{ variant, size }}>
      <Animated.View style={[fullWidth && { width: '100%' as const }, !isDisabled && pressStyle]}>
        <Pressable
          onPress={onPress}
          disabled={isDisabled}
          {...(!isDisabled ? pressHandlers : {})}
          style={({ pressed }) => [
            {
              borderRadius: theme.radii.md,
              alignItems: 'center' as const,
              justifyContent: 'center' as const,
              height: size === 'sm' ? 36 : size === 'md' ? 44 : 52,
              paddingHorizontal: size === 'sm' ? theme.spacing.p3 : theme.spacing.p5,
              ...(variant === 'filled' && {
                backgroundColor: pressed && !isDisabled ? filledPressedBg : filledBg,
              }),
              ...((variant === 'gray' || variant === 'soft') && {
                backgroundColor: pressed && !isDisabled ? softCfg.backgroundHover : softCfg.background,
                borderWidth: 0.5,
                borderColor: softCfg.border,
              }),
              ...(variant === 'outline' && {
                backgroundColor: pressed && !isDisabled ? theme.colors.tertiaryBackground : 'transparent',
                borderWidth: 0.5,
                borderColor: theme.colors.inputBorder,
              }),
              ...(variant === 'ghost' && {
                backgroundColor: pressed && !isDisabled ? ghostCfg.backgroundHover : ghostCfg.background,
                borderWidth: 0.5,
                borderColor: pressed && !isDisabled ? ghostCfg.borderHover : ghostCfg.border,
              }),
            },
            isDisabled && { opacity: 0.35 },
            style,
          ]}
          accessibilityRole="button"
          accessibilityState={{ disabled: isDisabled }}
        >
          <View style={styles.content}>
            {isCompound ? (
              children
            ) : loading ? (
              <ButtonSpinner />
            ) : (
              <>
                {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
                <ButtonText>{children}</ButtonText>
                {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
              </>
            )}
          </View>
        </Pressable>
      </Animated.View>
    </ButtonContext.Provider>
  );
}

ButtonComponent.displayName = 'Button';

// ── Compound export ─────────────────────────────────────────────────────────

export const Button = Object.assign(memo(ButtonComponent), {
  Text: ButtonText,
  Icon: ButtonIcon,
  Spinner: ButtonSpinner,
});

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
  },
  filledText: {
    color: theme.colors.accentButtonText,
    textAlign: 'center' as const,
  },
  softText: {
    color: theme.button.soft.text,
    textAlign: 'center' as const,
  },
  ghostText: {
    color: theme.button.ghost.text,
    textAlign: 'center' as const,
  },
  accentText: {
    color: theme.colors.accent,
    textAlign: 'center' as const,
  },
  iconLeft: {
    marginRight: theme.spacing.p1,
  },
  iconRight: {
    marginLeft: theme.spacing.p1,
  },
}));
