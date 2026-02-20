// src/components/primitives/Tabs.tsx
// Stub — Tab selector component

import React, { memo, useState } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

interface TabsProps {
  tabs: string[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export const Tabs = memo(function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  const [selected, setSelected] = useState(activeTab || tabs[0]);
  const handlePress = (tab: string) => {
    setSelected(tab);
    onTabChange?.(tab);
  };
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <Pressable key={tab} onPress={() => handlePress(tab)} style={[styles.tab, selected === tab && styles.activeTab]}>
          <Text variant="subhead" style={selected === tab ? styles.activeText : styles.inactiveText}>{tab}</Text>
        </Pressable>
      ))}
    </View>
  );
});
Tabs.displayName = 'Tabs';

const styles = StyleSheet.create((theme) => ({
  container: { flexDirection: 'row', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.separator },
  tab: { paddingVertical: theme.spacing.p2, paddingHorizontal: theme.spacing.p3, marginRight: theme.spacing.p1 },
  activeTab: { borderBottomWidth: 2, borderBottomColor: theme.colors.accent },
  activeText: { color: theme.colors.accent },
  inactiveText: { color: theme.colors.secondaryLabel },
}));
