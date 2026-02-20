// src/components/primitives/Dialog.tsx
// Tier 0 Primitive — Modal dialog overlay with animated entrance
// Compound component: Dialog, Dialog.Title, Dialog.Description, Dialog.Actions

import React, { memo, useEffect } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { Portal } from '@gorhom/portal';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

// ── Sub-components ──────────────────────────────────────────────────────────

interface DialogTitleProps {
  children: string;
}

const DialogTitle = memo(function DialogTitle({ children }: DialogTitleProps): React.JSX.Element {
  return (
    <View accessibilityRole="header">
      <Text variant="title3" style={styles.title}>
        {children}
      </Text>
    </View>
  );
});
DialogTitle.displayName = 'Dialog.Title';

interface DialogDescriptionProps {
  children: string;
}

const DialogDescription = memo(function DialogDescription({ children }: DialogDescriptionProps): React.JSX.Element {
  return (
    <Text variant="body" style={styles.description}>
      {children}
    </Text>
  );
});
DialogDescription.displayName = 'Dialog.Description';

interface DialogActionsProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const DialogActions = memo(function DialogActions({ children, style }: DialogActionsProps): React.JSX.Element {
  return (
    <View style={[styles.actions, style]}>
      {children}
    </View>
  );
});
DialogActions.displayName = 'Dialog.Actions';

// ── Main component ──────────────────────────────────────────────────────────

export interface DialogProps {
  visible: boolean;
  onDismiss: () => void;
  children: React.ReactNode;
  dismissOnBackdrop?: boolean;
  style?: ViewStyle;
}

function DialogComponent({
  visible,
  onDismiss,
  children,
  dismissOnBackdrop = true,
  style,
}: DialogProps): React.JSX.Element | null {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);

  useEffect(() => {
    if (visible) {
      opacity.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
      scale.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
    } else {
      opacity.value = withTiming(0, { duration: 150 });
      scale.value = withTiming(0.9, { duration: 150 });
    }
  }, [visible, opacity, scale]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  if (!visible) return null;

  return (
    <Portal>
      <View style={styles.overlay} pointerEvents="box-none">
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable
            style={styles.backdropPress}
            onPress={dismissOnBackdrop ? onDismiss : undefined}
            accessibilityLabel="Close dialog"
            accessibilityRole="button"
          />
        </Animated.View>
        <Animated.View
          style={[styles.card, cardStyle, style]}
          accessibilityRole="alert"
          accessibilityViewIsModal
        >
          {children}
        </Animated.View>
      </View>
    </Portal>
  );
}

DialogComponent.displayName = 'Dialog';

// ── Compound export ─────────────────────────────────────────────────────────

export const Dialog = Object.assign(memo(DialogComponent), {
  Title: DialogTitle,
  Description: DialogDescription,
  Actions: DialogActions,
});

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9998,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
  },
  backdropPress: {
    flex: 1,
  },
  card: {
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.xl,
    paddingVertical: theme.spacing.p6,
    paddingHorizontal: theme.spacing.p5,
    marginHorizontal: theme.spacing.p6,
    maxWidth: 340,
    width: '100%',
    gap: theme.spacing.p3,
    ...theme.shadows.xl,
  },
  title: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    marginTop: theme.spacing.p2,
  },
}));
