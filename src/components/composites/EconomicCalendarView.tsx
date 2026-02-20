// src/components/composites/EconomicCalendarView.tsx
// Tier 1 Composite - Interactive calendar for economic events

import { View, ScrollView } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { memo, useState, useCallback } from 'react';
import { Text } from '../primitives';
import { Card } from '../primitives/Card';
import { Badge } from '../primitives/Badge';
import { Pill } from '../primitives/Pill';

export type ImpactLevel = 'low' | 'medium' | 'high';
export type Country = 'US' | 'EU' | 'DE' | 'UK' | 'JP' | 'CN';

export interface EconomicEvent {
  id: string;
  date: string;
  time?: string;
  title: string;
  country: Country;
  impact: ImpactLevel;
  forecast?: string;
  previous?: string;
  actual?: string;
}

export interface EconomicCalendarViewProps {
  countryFilter?: Country | 'all';
  impactFilter?: ImpactLevel | 'all';
  onCountryChange?: (country: Country | 'all') => void;
  onImpactChange?: (impact: ImpactLevel | 'all') => void;
  style?: ViewStyle;
}

const getImpactVariant = (impact: ImpactLevel): 'gain' | 'warn' | 'loss' => {
  switch (impact) {
    case 'high':
      return 'loss';
    case 'medium':
      return 'warn';
    case 'low':
      return 'gain';
  }
};

const generateMockEconomicEvents = (): EconomicEvent[] => {
  return [
    {
      id: 'event-1',
      date: 'Feb 15',
      time: '08:30 EST',
      title: 'US Retail Sales (MoM)',
      country: 'US',
      impact: 'medium',
      forecast: '0.3%',
      previous: '0.4%',
    },
    {
      id: 'event-2',
      date: 'Feb 16',
      time: '02:00 EST',
      title: 'ECB Interest Rate Decision',
      country: 'EU',
      impact: 'high',
      forecast: '4.50%',
      previous: '4.50%',
    },
    {
      id: 'event-3',
      date: 'Feb 16',
      time: '03:00 EST',
      title: 'German ZEW Economic Sentiment',
      country: 'DE',
      impact: 'low',
      forecast: '17.5',
      previous: '15.2',
    },
    {
      id: 'event-4',
      date: 'Feb 17',
      time: '08:30 EST',
      title: 'US Initial Jobless Claims',
      country: 'US',
      impact: 'medium',
      forecast: '215K',
      previous: '218K',
    },
    {
      id: 'event-5',
      date: 'Feb 18',
      time: '04:30 EST',
      title: 'Japan GDP (QoQ)',
      country: 'JP',
      impact: 'low',
      forecast: '-0.1%',
      previous: '0.1%',
    },
  ];
};

const keyExtractorEvent = (item: EconomicEvent) => item.id;

const EventsEmpty = memo(function EventsEmpty() {
  return (
    <View style={styles.emptyState}>
      <Text variant="body" style={styles.emptyText}>
        No events match your filters
      </Text>
    </View>
  );
});
EventsEmpty.displayName = 'EventsEmpty';

function EconomicCalendarViewComponent({
  countryFilter = 'all',
  impactFilter = 'all',
  onCountryChange,
  onImpactChange,
  style,
}: EconomicCalendarViewProps): React.JSX.Element {
  useUnistyles();
  const [activeCountry, setActiveCountry] = useState<Country | 'all'>(countryFilter);
  const [activeImpact, setActiveImpact] = useState<ImpactLevel | 'all'>(impactFilter);

  const events = generateMockEconomicEvents();
  const filteredEvents = events.filter((event) => {
    const matchesCountry = activeCountry === 'all' || event.country === activeCountry;
    const matchesImpact = activeImpact === 'all' || event.impact === activeImpact;
    return matchesCountry && matchesImpact;
  });

  const renderEventItem = useCallback(
    ({ item: event }: { item: EconomicEvent }) => (
      <Card style={styles.eventCard}>
        <View style={styles.eventHeader}>
          <View style={styles.eventDateContainer}>
            <Text variant="title3" style={styles.eventDate}>
              {event.date}
            </Text>
            {event.time && (
              <Text variant="caption1" style={styles.eventTime}>
                {event.time}
              </Text>
            )}
          </View>
          <View style={styles.eventMeta}>
            <Badge variant={getImpactVariant(event.impact)} style={styles.impactBadge}>
              <Text variant="caption1">{event.impact.toUpperCase()}</Text>
            </Badge>
            <Text variant="caption1" style={styles.countryFlag}>
              {event.country}
            </Text>
          </View>
        </View>
        <View style={styles.eventBody}>
          <Text variant="body" style={styles.eventTitle}>
            {event.title}
          </Text>
        </View>
        {(event.forecast || event.previous || event.actual) && (
          <View style={styles.eventValues}>
            <View style={styles.valueRow}>
              <Text variant="caption1" style={styles.valueLabel}>
                Forecast
              </Text>
              <Text variant="body" style={styles.valueText}>
                {event.forecast || '—'}
              </Text>
            </View>
            <View style={styles.valueRow}>
              <Text variant="caption1" style={styles.valueLabel}>
                Previous
              </Text>
              <Text variant="body" style={styles.valueText}>
                {event.previous || '—'}
              </Text>
            </View>
            {event.actual && (
              <View style={styles.valueRow}>
                <Text variant="caption1" style={styles.valueLabel}>
                  Actual
                </Text>
                <Text variant="body" style={{ ...styles.valueText, ...styles.actualValue }}>
                  {event.actual}
                </Text>
              </View>
            )}
          </View>
        )}
      </Card>
    ),
    [],
  );

  const handleCountryPress = useCallback(
    (country: Country | 'all') => {
      setActiveCountry((prev) => {
        const newCountry = prev === country ? 'all' : country;
        onCountryChange?.(newCountry);
        return newCountry;
      });
    },
    [onCountryChange],
  );

  const handleImpactPress = useCallback(
    (impact: ImpactLevel | 'all') => {
      setActiveImpact((prev) => {
        const newImpact = prev === impact ? 'all' : impact;
        onImpactChange?.(newImpact);
        return newImpact;
      });
    },
    [onImpactChange],
  );

  const handleCountryAll = useCallback(() => handleCountryPress('all'), [handleCountryPress]);
  const handleCountryUS = useCallback(() => handleCountryPress('US'), [handleCountryPress]);
  const handleCountryEU = useCallback(() => handleCountryPress('EU'), [handleCountryPress]);
  const handleCountryDE = useCallback(() => handleCountryPress('DE'), [handleCountryPress]);
  const handleCountryUK = useCallback(() => handleCountryPress('UK'), [handleCountryPress]);
  const handleCountryJP = useCallback(() => handleCountryPress('JP'), [handleCountryPress]);
  const handleCountryCN = useCallback(() => handleCountryPress('CN'), [handleCountryPress]);

  const handleImpactAll = useCallback(() => handleImpactPress('all'), [handleImpactPress]);
  const handleImpactHigh = useCallback(() => handleImpactPress('high'), [handleImpactPress]);
  const handleImpactMedium = useCallback(() => handleImpactPress('medium'), [handleImpactPress]);
  const handleImpactLow = useCallback(() => handleImpactPress('low'), [handleImpactPress]);

  return (
    <View style={[styles.container, style]}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="title3" style={styles.title}>
          Economic Calendar
        </Text>
      </View>

      {/* Filters */}
      <View style={styles.filters}>
        <ScrollView horizontal nestedScrollEnabled style={styles.filterScroll}>
          <View style={styles.filterGroup}>
            <Text variant="caption1" style={styles.filterLabel}>
              Country:
            </Text>
            <View style={styles.pillContainer}>
              <Pill label="All" selected={activeCountry === 'all'} onPress={handleCountryAll} />
              <Pill label="US" selected={activeCountry === 'US'} onPress={handleCountryUS} />
              <Pill label="EU" selected={activeCountry === 'EU'} onPress={handleCountryEU} />
              <Pill label="DE" selected={activeCountry === 'DE'} onPress={handleCountryDE} />
              <Pill label="UK" selected={activeCountry === 'UK'} onPress={handleCountryUK} />
              <Pill label="JP" selected={activeCountry === 'JP'} onPress={handleCountryJP} />
              <Pill label="CN" selected={activeCountry === 'CN'} onPress={handleCountryCN} />
            </View>
          </View>

          <View style={styles.filterGroup}>
            <Text variant="caption1" style={styles.filterLabel}>
              Impact:
            </Text>
            <View style={styles.pillContainer}>
              <Pill label="All" selected={activeImpact === 'all'} onPress={handleImpactAll} />
              <Pill label="High" selected={activeImpact === 'high'} onPress={handleImpactHigh} />
              <Pill
                label="Medium"
                selected={activeImpact === 'medium'}
                onPress={handleImpactMedium}
              />
              <Pill label="Low" selected={activeImpact === 'low'} onPress={handleImpactLow} />
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Events List */}
      <View style={styles.eventsScroll}>
        <FlashList
          data={filteredEvents}
          keyExtractor={keyExtractorEvent}
          renderItem={renderEventItem}
          ListEmptyComponent={EventsEmpty}
        />
      </View>
    </View>
  );
}

EconomicCalendarViewComponent.displayName = 'EconomicCalendarView';
export const EconomicCalendarView = memo(EconomicCalendarViewComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  header: {
    paddingVertical: theme.spacing.p1,
  },
  title: {
    ...theme.typography.title3,
    color: theme.colors.label,
  },
  filters: {
    paddingVertical: theme.spacing.p2,
  },
  filterScroll: {
    flexDirection: 'row',
  },
  filterGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    marginRight: theme.spacing.p4,
  },
  filterLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
  },
  pillContainer: {
    flexDirection: 'row',
    gap: theme.spacing.p1,
  },
  eventsScroll: {
    maxHeight: 400,
  },
  eventCard: {
    padding: theme.spacing.p3,
    marginBottom: theme.spacing.p2,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.p2,
  },
  eventDateContainer: {
    flex: 1,
  },
  eventDate: {
    ...theme.typography.title3Bold,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  eventTime: {
    ...theme.typography.caption1,
    color: theme.colors.tertiaryLabel,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  impactBadge: {
    paddingHorizontal: theme.spacing.p1,
    paddingVertical: theme.spacing.p1,
  },
  countryFlag: {
    ...theme.typography.caption1Bold,
    color: theme.colors.tertiaryLabel,
  },
  eventBody: {
    marginBottom: theme.spacing.p2,
  },
  eventTitle: {
    ...theme.typography.body,
    color: theme.colors.label,
  },
  eventValues: {
    gap: theme.spacing.p1,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  valueLabel: {
    ...theme.typography.caption1,
    color: theme.colors.tertiaryLabel,
    flex: 1,
  },
  valueText: {
    ...theme.typography.body,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  actualValue: {
    ...theme.typography.bodyBold,
    fontFamily: theme.fontFamily.mono,
  },
  emptyState: {
    paddingVertical: theme.spacing.p6,
    alignItems: 'center',
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.tertiaryLabel,
  },
}));
