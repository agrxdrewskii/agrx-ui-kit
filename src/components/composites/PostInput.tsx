// src/components/composites/PostInput.tsx
// Tier 1 Composite — Post creation input with character count

import React, { memo, useCallback, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface PostInputProps {
  onPost: (content: string) => void;
  maxLength?: number;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function PostInputComponent({
  onPost,
  maxLength = 280,
  style,
}: PostInputProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [content, setContent] = useState('');

  const trimmed = content.trim();
  const canPost = trimmed.length > 0;

  const handlePost = useCallback(() => {
    const text = content.trim();
    if (text.length > 0) {
      onPost(text);
      setContent('');
    }
  }, [content, onPost]);

  const handleChangeText = useCallback((text: string) => {
    setContent(text);
  }, []);

  return (
    <GlassCard style={[styles.card, style]}>
      <TextInput
        style={[styles.input, { color: theme.colors.label }]}
        placeholder="What's on your mind? Use $ to tag assets..."
        placeholderTextColor={theme.colors.tertiaryLabel}
        multiline
        maxLength={maxLength}
        value={content}
        onChangeText={handleChangeText}
        accessibilityLabel="Post content input"
      />

      <View style={styles.bottomRow}>
        <Text variant="caption1" style={styles.charCount}>
          {content.length}/{maxLength}
        </Text>

        <Pressable
          onPress={handlePost}
          disabled={!canPost}
          style={[
            styles.postButton,
            { backgroundColor: canPost ? theme.colors.accent : theme.colors.tertiaryBackground },
          ]}
          accessibilityLabel="Post"
          accessibilityRole="button"
        >
          <Text
            variant="footnote"
            style={{
              color: canPost ? theme.colors.accentButtonText : theme.colors.tertiaryLabel,
              fontFamily: theme.fontFamily.medium,
            }}
          >
            Post
          </Text>
        </Pressable>
      </View>
    </GlassCard>
  );
}

PostInputComponent.displayName = 'PostInput';

export const PostInput = memo(PostInputComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  input: {
    ...theme.typography.body,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  charCount: {
    color: theme.colors.tertiaryLabel,
  },
  postButton: {
    paddingHorizontal: theme.spacing.p5,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
  },
}));
