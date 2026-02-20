// src/components/primitives/Toast.tsx
// Tier 0 Primitive — Top-positioned toast notification system
// Usage: Toast.show({ title: 'Done', variant: 'success' })

import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { View, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, runOnJS, Easing } from 'react-native-reanimated';
import { Portal } from '@gorhom/portal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';

// ── Types ───────────────────────────────────────────────────────────────────

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastConfig {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  action?: { label: string; onPress: () => void };
}

interface ToastState extends ToastConfig {
  id: number;
}

// ── Global state (singleton) ────────────────────────────────────────────────

let _showToast: ((config: ToastConfig) => void) | null = null;

export const Toast = {
  show: (config: ToastConfig) => {
    if (_showToast) _showToast(config);
  },
};

// ── Icon map ────────────────────────────────────────────────────────────────

const VARIANT_ICON: Record<ToastVariant, keyof typeof Ionicons.glyphMap> = {
  success: 'checkmark-circle',
  error: 'close-circle',
  warning: 'alert-circle',
  info: 'information-circle',
};

// ── Toast Item ──────────────────────────────────────────────────────────────

const ToastItem = memo(function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastState;
  onDismiss: (id: number) => void;
}): React.JSX.Element {
  const { theme } = useUnistyles();
  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  const variant = toast.variant ?? 'info';
  const duration = toast.duration ?? 3000;

  const colorMap: Record<ToastVariant, string> = {
    success: theme.colors.gain,
    error: theme.colors.loss,
    warning: theme.colors.warn,
    info: theme.colors.orange,
  };

  const tintMap: Record<ToastVariant, string> = {
    success: theme.colors.gainTint,
    error: theme.colors.lossTint,
    warning: theme.colors.warnTint,
    info: theme.colors.orangeTint,
  };

  const dismiss = useCallback(() => onDismiss(toast.id), [onDismiss, toast.id]);

  useEffect(() => {
    // Enter
    translateY.value = withTiming(0, { duration: 250, easing: Easing.out(Easing.cubic) });
    opacity.value = withTiming(1, { duration: 200 });
    // Auto-dismiss
    translateY.value = withDelay(duration, withTiming(-100, { duration: 200 }, (finished) => {
      if (finished) runOnJS(dismiss)();
    }));
    opacity.value = withDelay(duration, withTiming(0, { duration: 200 }));
  }, [translateY, opacity, duration, dismiss]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.toast, { backgroundColor: tintMap[variant] }, animatedStyle]}>
      <View style={[styles.accentBar, { backgroundColor: colorMap[variant] }]} />
      <Ionicons name={VARIANT_ICON[variant]} size={20} color={colorMap[variant]} />
      <View style={styles.textContainer}>
        <Text variant="subheadSemiBold" style={styles.title}>{toast.title}</Text>
        {toast.description && (
          <Text variant="caption1" style={styles.description}>{toast.description}</Text>
        )}
      </View>
      {toast.action && (
        <Pressable
          onPress={toast.action.onPress}
          accessibilityLabel={toast.action.label}
          accessibilityRole="button"
        >
          <Text variant="caption1SemiBold" style={styles.action}>{toast.action.label}</Text>
        </Pressable>
      )}
      <Pressable onPress={dismiss} accessibilityLabel="Dismiss" accessibilityRole="button" hitSlop={8}>
        <Ionicons name="close" size={16} style={styles.closeIcon} />
      </Pressable>
    </Animated.View>
  );
});

// ── Toast Host (mount once in AppLayout) ────────────────────────────────────

function ToastHostComponent(): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const [toasts, setToasts] = useState<ToastState[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    _showToast = (config: ToastConfig) => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev, { ...config, id }]);
    };
    return () => { _showToast = null; };
  }, []);

  const handleDismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <Portal>
      <View style={[styles.host, { top: insets.top + 8 }]} pointerEvents="box-none">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={handleDismiss} />
        ))}
      </View>
    </Portal>
  );
}

ToastHostComponent.displayName = 'ToastHost';
export const ToastHost = memo(ToastHostComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  host: {
    position: 'absolute',
    left: theme.spacing.p4,
    right: theme.spacing.p4,
    zIndex: 9999,
    gap: theme.spacing.p2,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.lg,
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    overflow: 'hidden',
    ...theme.shadows.lg,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    borderTopLeftRadius: theme.radii.lg,
    borderBottomLeftRadius: theme.radii.lg,
  },
  textContainer: {
    flex: 1,
    gap: theme.spacing.p0_5,
  },
  title: {
    color: theme.colors.label,
  },
  description: {
    color: theme.colors.secondaryLabel,
  },
  action: {
    color: theme.colors.accent,
  },
  closeIcon: {
    color: theme.colors.tertiaryLabel,
  },
}));
