// src/components/composites/TrendingTopicsList.tsx
// Tier 1 Composite — Horizontal trending topics/assets chips

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface TrendingTopic {
  name: string;
  postCount: number;
  isAsset: boolean;
}

export interface TrendingTopicsListProps {
  topics: TrendingTopic[];
  onTopicPress: (name: string) => void;
  style?: ViewStyle;
}

// ── Chip sub-component ──────────────────────────────────────────────────────

interface TopicChipProps {
  topic: TrendingTopic;
  onPress: (name: string) => void;
}

function TopicChipComponent({ topic, onPress }: TopicChipProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress(topic.name);
  }, [onPress, topic.name]);

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`${topic.name}, ${topic.postCount} posts`}
      accessibilityRole="button"
    >
      <View
        style={[
          styles.chip,
          {
            backgroundColor: topic.isAsset
              ? theme.colors.accentTint
              : theme.colors.secondaryBackground,
          },
        ]}
      >
        <Text
          variant="footnote"
          style={{
            color: topic.isAsset ? theme.colors.accent : theme.colors.label,
            fontFamily: theme.fontFamily.medium,
          }}
        >
          {topic.name}
        </Text>
        <Text variant="caption2" style={styles.chipCount}>
          {topic.postCount} posts
        </Text>
      </View>
    </Pressable>
  );
}

TopicChipComponent.displayName = 'TopicChip';

const TopicChip = memo(TopicChipComponent);

// ── Main component ──────────────────────────────────────────────────────────

const keyExtractorTopic = (item: TrendingTopic) => item.name;

function TrendingTopicsListComponent({
  topics,
  onTopicPress,
  style,
}: TrendingTopicsListProps): React.JSX.Element {
  const renderTopic = useCallback(
    ({ item }: { item: TrendingTopic }) => (
      <TopicChip topic={item} onPress={onTopicPress} />
    ),
    [onTopicPress],
  );

  return (
    <View style={[styles.container, style]}>
      <Text variant="headline" style={styles.header}>
        Trending
      </Text>

      <FlashList
        data={topics}
        horizontal

        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        renderItem={renderTopic}
        keyExtractor={keyExtractorTopic}
      />
    </View>
  );
}

TrendingTopicsListComponent.displayName = 'TrendingTopicsList';

export const TrendingTopicsList = memo(TrendingTopicsListComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  header: {
    color: theme.colors.label,
  },
  scrollContent: {
    gap: theme.spacing.p2,
    paddingRight: theme.spacing.p4,
  },
  chip: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    gap: theme.spacing.p0_5,
    alignItems: 'center',
  },
  chipCount: {
    color: theme.colors.secondaryLabel,
  },
}));
