// src/components/layouts/AdvancedDesktopWorkspace.tsx
// Tier 2 Layout — Multi-panel workspace for tablet/desktop

import React, { memo, useCallback } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

export interface WorkspacePanel {
  id: string;
  title: string;
  component: React.ReactNode;
}

export interface AdvancedDesktopWorkspaceProps {
  children?: React.ReactNode;
  panels: WorkspacePanel[];
  onPanelClose?: (id: string) => void;
}

function AdvancedDesktopWorkspaceComponent({
  children,
  panels,
  onPanelClose,
}: AdvancedDesktopWorkspaceProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  // Responsive: horizontal if width >= 768, vertical otherwise
  const isWide = width >= 768;

  const handleClosePanel = useCallback(
    (id: string) => {
      onPanelClose?.(id);
    },
    [onPanelClose],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="title2" style={styles.title}>
          Advanced Workspace
        </Text>
        <Text variant="caption1" style={styles.panelCount}>
          {panels.length} panel{panels.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Panels */}
      <ScrollView
        style={styles.panelScroll}
        contentContainerStyle={
          isWide ? styles.panelsHorizontal : styles.panelsVertical
        }
        horizontal={isWide}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={!isWide}
      >
        {panels.map((panel) => (
          <GlassCard
            key={panel.id}
            style={isWide ? styles.panelCardWide : styles.panelCardNarrow}
          >
            {/* Panel title bar */}
            <View style={styles.panelTitleBar}>
              <Text variant="caption1" style={styles.panelTitle}>
                {panel.title}
              </Text>
              <Pressable
                onPress={() => handleClosePanel(panel.id)}
                accessibilityLabel={`Close ${panel.title} panel`}
                accessibilityRole="button"
                style={styles.closeButton}
              >
                <Ionicons name="close" size={16} color={theme.colors.secondaryLabel} />
              </Pressable>
            </View>

            {/* Panel content */}
            <View style={styles.panelContent}>
              {panel.component}
            </View>
          </GlassCard>
        ))}
      </ScrollView>

      {/* Optional children */}
      {children}
    </View>
  );
}

AdvancedDesktopWorkspaceComponent.displayName = 'AdvancedDesktopWorkspace';

export const AdvancedDesktopWorkspace = memo(AdvancedDesktopWorkspaceComponent);
export default AdvancedDesktopWorkspace;

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.separator,
  },
  title: {
    color: theme.colors.label,
  },
  panelCount: {
    color: theme.colors.tertiaryLabel,
  },
  panelScroll: {
    flex: 1,
  },
  panelsHorizontal: {
    flexDirection: 'row',
    padding: theme.spacing.p3,
    gap: theme.spacing.p3,
  },
  panelsVertical: {
    padding: theme.spacing.p3,
    gap: theme.spacing.p3,
  },
  panelCardWide: {
    width: 380,
    minHeight: 300,
  },
  panelCardNarrow: {
    minHeight: 240,
  },
  panelTitleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: theme.spacing.p2,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.separator,
    marginBottom: theme.spacing.p2,
  },
  panelTitle: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.label,
  },
  closeButton: {
    width: theme.sizes.iconLg,
    height: theme.sizes.iconLg,
    borderRadius: theme.radii.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  panelContent: {
    flex: 1,
  },
}));
