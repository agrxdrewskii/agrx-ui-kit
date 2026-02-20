// src/components/primitives/Sheet.tsx
// Tier 0 Primitive — Themed bottom sheet (wraps @gorhom/bottom-sheet)
// Compound component: Sheet, Sheet.Handle, Sheet.Header, Sheet.Content

import React, { memo, useCallback, useMemo, useRef, useEffect, createContext, useContext } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import BottomSheetLib, { BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';

// ── Context ─────────────────────────────────────────────────────────────────

interface SheetContextValue {
  close: () => void;
}

const SheetContext = createContext<SheetContextValue>({ close: () => {} });

// ── Sub-components ──────────────────────────────────────────────────────────

function SheetHandle(): React.JSX.Element {
  return (
    <View style={styles.handleContainer} accessibilityRole="adjustable">
      <View style={styles.handle} />
    </View>
  );
}
SheetHandle.displayName = 'Sheet.Handle';

interface SheetHeaderProps {
  title: string;
  onClose?: () => void;
}

const SheetHeader = memo(function SheetHeader({ title, onClose }: SheetHeaderProps): React.JSX.Element {
  const { close } = useContext(SheetContext);
  const handleClose = useCallback(() => {
    onClose?.();
    close();
  }, [onClose, close]);

  return (
    <View style={styles.header}>
      <Text variant="headline" style={styles.headerTitle}>{title}</Text>
      <Pressable
        onPress={handleClose}
        accessibilityLabel="Close sheet"
        accessibilityRole="button"
        hitSlop={8}
      >
        <Ionicons name="close" size={22} style={styles.closeIcon} />
      </Pressable>
    </View>
  );
});
SheetHeader.displayName = 'Sheet.Header';

interface SheetContentProps {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: ViewStyle;
}

const SheetContent = memo(function SheetContent({ children, scrollable = false, style }: SheetContentProps): React.JSX.Element {
  if (scrollable) {
    return (
      <BottomSheetScrollView contentContainerStyle={[styles.content, style]}>
        {children}
      </BottomSheetScrollView>
    );
  }
  return <View style={[styles.content, style]}>{children}</View>;
});
SheetContent.displayName = 'Sheet.Content';

// ── Main component ──────────────────────────────────────────────────────────

export interface SheetProps {
  visible: boolean;
  onDismiss: () => void;
  snapPoints?: (string | number)[];
  children: React.ReactNode;
  enablePanDownToClose?: boolean;
}

function SheetComponent({
  visible,
  onDismiss,
  snapPoints: snapPointsProp,
  children,
  enablePanDownToClose = true,
}: SheetProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const ref = useRef<BottomSheetLib>(null);
  const resolvedSnapPoints = useMemo(() => snapPointsProp ?? ['40%'], [snapPointsProp]);

  useEffect(() => {
    if (visible) {
      ref.current?.snapToIndex(0);
    } else {
      ref.current?.close();
    }
  }, [visible]);

  const handleSheetChanges = useCallback((index: number) => {
    if (index === -1) onDismiss();
  }, [onDismiss]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
        pressBehavior="close"
      />
    ),
    [],
  );

  const ctx = useMemo<SheetContextValue>(() => ({
    close: () => ref.current?.close(),
  }), []);

    return (
      <SheetContext.Provider value={ctx}>
        <BottomSheetLib
          ref={ref}
          index={visible ? 0 : -1}
          snapPoints={resolvedSnapPoints}
          onChange={handleSheetChanges}
          enablePanDownToClose={enablePanDownToClose}
          backdropComponent={renderBackdrop}
          backgroundStyle={{
            backgroundColor: theme.colors.secondaryBackground,
            borderTopLeftRadius: theme.radii.xl,
            borderTopRightRadius: theme.radii.xl,
          }}
          handleIndicatorStyle={{ backgroundColor: theme.colors.separator }}
        >
          <View
            accessibilityViewIsModal={visible}
            importantForAccessibility={visible ? 'yes' : 'no-hide-descendants'}
            style={styles.sheetContent}
          >
            {children}
          </View>
        </BottomSheetLib>
      </SheetContext.Provider>
    );
}

SheetComponent.displayName = 'Sheet';

// ── Compound export ─────────────────────────────────────────────────────────

export const Sheet = Object.assign(memo(SheetComponent), {
  Handle: SheetHandle,
  Header: SheetHeader,
  Content: SheetContent,
});

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  handleContainer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.separator,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p5,
    paddingVertical: theme.spacing.p3,
  },
  headerTitle: {
    color: theme.colors.label,
  },
  closeIcon: {
    color: theme.colors.secondaryLabel,
  },
  content: {
    paddingHorizontal: theme.spacing.p5,
    paddingBottom: theme.spacing.p4,
  },
}));
