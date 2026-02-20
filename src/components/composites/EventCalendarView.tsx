// src/components/composites/EventCalendarView.tsx
// Tier 1 Composite — Calendar-style event list with filter pills

import React, { memo, useCallback, useMemo, useState } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FlashList } from '@shopify/flash-list';
import { Text, GlassCard } from '../primitives';
import { EventCard } from './EventCard';
import type { MarketEvent, EventType } from './EventCard';

// ── Types ───────────────────────────────────────────────────────────────────

type FilterValue = EventType | 'all';

export interface EventCalendarViewProps {
  events: MarketEvent[];
  onEventPress?: (id: string) => void;
  style?: ViewStyle;
}

// ── Filter pill data ────────────────────────────────────────────────────────

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'earnings', label: 'Earnings' },
  { value: 'dividend', label: 'Dividends' },
  { value: 'ipo', label: 'IPOs' },
  { value: 'milestone', label: 'Milestones' },
];

// ── Helpers ─────────────────────────────────────────────────────────────────

function dateGroupLabel(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.round((target.getTime() - today.getTime()) / 86_400_000);

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function dateKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

interface DateGroup {
  key: string;
  label: string;
  events: MarketEvent[];
}

type FlatListItem =
  | { type: 'header'; key: string; label: string }
  | { type: 'event'; key: string; event: MarketEvent };

// ── FilterPill (internal) ───────────────────────────────────────────────────

interface FilterPillProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

const FilterPill = memo(function FilterPill({ label, active, onPress }: FilterPillProps) {
  const { theme } = useUnistyles();
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={`Filter by ${label}`}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={[styles.pill, active && styles.pillActive]}
    >
      <Text
        variant={active ? 'caption1SemiBold' : 'caption1'}
        style={active ? { color: theme.colors.accentButtonText } : styles.pillText}
      >
        {label}
      </Text>
    </Pressable>
  );
});
FilterPill.displayName = 'FilterPill';

// ── Component ───────────────────────────────────────────────────────────────

function EventCalendarViewComponent({
  events,
  onEventPress,
  style,
}: EventCalendarViewProps): React.JSX.Element {
  const [selectedFilter, setSelectedFilter] = useState<FilterValue>('all');

  const handleFilterPress = useCallback((value: FilterValue) => {
    setSelectedFilter(value);
  }, []);

  const handleEventPress = useCallback(
    (id: string) => {
      onEventPress?.(id);
    },
    [onEventPress],
  );

  const filteredEvents = useMemo(() => {
    if (selectedFilter === 'all') return events;
    return events.filter((e) => e.type === selectedFilter);
  }, [events, selectedFilter]);

  const grouped = useMemo<DateGroup[]>(() => {
    const map = new Map<string, DateGroup>();
    const sorted = [...filteredEvents].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );
    for (const event of sorted) {
      const k = dateKey(event.date);
      if (!map.has(k)) {
        map.set(k, { key: k, label: dateGroupLabel(event.date), events: [] });
      }
      map.get(k)!.events.push(event);
    }
    return Array.from(map.values());
  }, [filteredEvents]);

  const flatItems = useMemo<FlatListItem[]>(() => {
    const items: FlatListItem[] = [];
    for (const group of grouped) {
      items.push({ type: 'header', key: `header-${group.key}`, label: group.label });
      for (const event of group.events) {
        items.push({ type: 'event', key: event.id, event });
      }
    }
    return items;
  }, [grouped]);

  const renderFlatItem = useCallback(
    ({ item }: { item: FlatListItem }) => {
      if (item.type === 'header') {
        return (
          <View style={styles.group}>
            <Text variant="caption1" style={styles.groupLabel}>
              {item.label}
            </Text>
          </View>
        );
      }
      return <EventCard event={item.event} onPress={handleEventPress} />;
    },
    [handleEventPress],
  );

  const flatKeyExtractor = useCallback((item: FlatListItem) => item.key, []);

  const getItemType = useCallback((item: FlatListItem) => item.type, []);

  const ListHeaderContent = useCallback(
    () => (
      <View style={styles.card}>
        <Text variant="title3" style={styles.header}>
          Upcoming Events
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsRow}
        >
          {FILTERS.map((f) => (
            <FilterPill
              key={f.value}
              label={f.label}
              active={selectedFilter === f.value}
              onPress={() => handleFilterPress(f.value)}
            />
          ))}
        </ScrollView>
      </View>
    ),
    [selectedFilter, handleFilterPress],
  );

  return (
    <GlassCard style={[styles.card, style]}>
      <FlashList
        data={flatItems}
        renderItem={renderFlatItem}
        keyExtractor={flatKeyExtractor}
        getItemType={getItemType}
        ListHeaderComponent={ListHeaderContent}
        ListEmptyComponent={
          <Text variant="body" style={styles.emptyText}>
            No events match the selected filter.
          </Text>
        }
        scrollEnabled={false}
      />
    </GlassCard>
  );
}

EventCalendarViewComponent.displayName = 'EventCalendarView';

export const EventCalendarView = memo(EventCalendarViewComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p4,
  },
  header: {
    color: theme.colors.label,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
  },
  pill: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillActive: {
    backgroundColor: theme.colors.accent,
  },
  pillText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  group: {
    gap: theme.spacing.p2,
  },
  groupLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
    textTransform: 'uppercase',
  },
  emptyText: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
    paddingVertical: theme.spacing.p6,
  },
}));
