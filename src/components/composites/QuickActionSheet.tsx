// src/components/composites/QuickActionSheet.tsx
// Tier 1 Composite — Quick-action bottom sheet triggered by center FAB
//
// Skeleton — placeholder actions. Wire real functionality per feature PRDs.

import React, { memo, useCallback, useMemo, useRef, useEffect } from 'react';
import { View, Pressable } from 'react-native';
import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { useQuickActionStore } from '../../stores/useQuickActionStore';

// ── Action definitions ──────────────────────────────────────────────────────
interface QuickAction {
  key: string;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: 'accent' | 'gain' | 'loss' | 'warn';
}

const ACTIONS: QuickAction[] = [
  { key: 'trade',    icon: 'trending-up',  label: 'Quick Trade',  color: 'accent' },
  { key: 'deposit',  icon: 'arrow-down',   label: 'Deposit',      color: 'gain' },
  { key: 'withdraw', icon: 'arrow-up',     label: 'Withdraw',     color: 'loss' },
  { key: 'send',     icon: 'send',         label: 'Send',         color: 'accent' },
];

// ── Action Row ──────────────────────────────────────────────────────────────
const ActionRow = memo(function ActionRow({
  action,
  onPress,
}: {
  action: QuickAction;
  onPress: (key: string) => void;
}) {
  const { theme } = useUnistyles();

  const iconBg =
    action.color === 'gain'   ? theme.colors.gainSoft :
    action.color === 'loss'   ? theme.colors.lossSoft :
    action.color === 'warn'   ? theme.colors.warnSoft :
                                theme.colors.accentTint;

  const iconColor =
    action.color === 'gain'   ? theme.colors.gain :
    action.color === 'loss'   ? theme.colors.loss :
    action.color === 'warn'   ? theme.colors.warn :
                                theme.colors.accent;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={action.label}
      onPress={() => onPress(action.key)}
      style={styles.actionRow}
    >
      <View style={[styles.actionIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={action.icon} size={20} color={iconColor} />
      </View>
      <Text variant="body" style={styles.actionLabel}>{action.label}</Text>
      <Ionicons
        name="chevron-forward"
        size={18}
        color={theme.colors.tertiaryLabel}
      />
    </Pressable>
  );
});

ActionRow.displayName = 'ActionRow';

// ── Main Sheet ──────────────────────────────────────────────────────────────
function QuickActionSheetComponent() {
  const { theme } = useUnistyles();
  const sheetRef = useRef<BottomSheet>(null);
  const isOpen = useQuickActionStore((s) => s.isOpen);
  const close = useQuickActionStore((s) => s.close);

  const snapPoints = useMemo(() => ['38%'], []);

  useEffect(() => {
    if (isOpen) {
      sheetRef.current?.snapToIndex(0);
    } else {
      sheetRef.current?.close();
    }
  }, [isOpen]);

  const handleSheetChange = useCallback(
    (index: number) => {
      if (index === -1) close();
    },
    [close],
  );

  const handleAction = useCallback(
    (_key: string) => {
      // TODO: route to the action's screen
      close();
    },
    [close],
  );

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    [],
  );

  return (
    <BottomSheet
      ref={sheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      onChange={handleSheetChange}
      backdropComponent={renderBackdrop}
      backgroundStyle={[
        styles.sheetBg,
        { backgroundColor: theme.colors.secondaryBackground },
      ]}
      handleIndicatorStyle={{ backgroundColor: theme.colors.tertiaryLabel }}
    >
      <View style={styles.content}>
        <Text variant="headline" style={styles.title}>Quick Actions</Text>

        <View style={styles.actionList}>
          {ACTIONS.map((action) => (
            <ActionRow
              key={action.key}
              action={action}
              onPress={handleAction}
            />
          ))}
        </View>
      </View>
    </BottomSheet>
  );
}

QuickActionSheetComponent.displayName = 'QuickActionSheet';

export const QuickActionSheet = memo(QuickActionSheetComponent);

// ── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  sheetBg: {
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
  },

  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.screenPx,
    paddingTop: theme.spacing.p2,
  },

  title: {
    marginBottom: theme.spacing.p4,
  },

  actionList: {
    gap: theme.spacing.p1,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
    borderRadius: theme.radii.md,
    gap: theme.spacing.p3,
  },

  actionIcon: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionLabel: {
    flex: 1,
  },
}));
