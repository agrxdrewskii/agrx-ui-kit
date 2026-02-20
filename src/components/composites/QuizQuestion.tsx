// src/components/composites/QuizQuestion.tsx
// Tier 1 Composite — Quiz question with multiple-choice options for Learn & Earn

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ────────────────────────────────────────────────────────────────────
export interface QuizQuestionData {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizQuestionProps {
  question: QuizQuestionData;
  onAnswer: (questionId: string, selectedIndex: number) => void;
  answered?: boolean;
  selectedIndex?: number;
  style?: ViewStyle;
}

// ── Component ────────────────────────────────────────────────────────────────
function QuizQuestionComponent({
  question,
  onAnswer,
  answered = false,
  selectedIndex,
  style,
}: QuizQuestionProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleSelectOption = useCallback(
    (index: number) => {
      if (!answered) {
        onAnswer(question.id, index);
      }
    },
    [answered, onAnswer, question.id],
  );

  const isCorrectAnswer = selectedIndex === question.correctIndex;

  const getIconInfo = (isSelected: boolean, isCorrect: boolean) => {
    if (answered && isSelected && isCorrect) {
      return { name: 'checkmark-circle' as keyof typeof Ionicons.glyphMap, color: theme.colors.gain };
    }
    if (answered && isSelected && !isCorrect) {
      return { name: 'close-circle' as keyof typeof Ionicons.glyphMap, color: theme.colors.loss };
    }
    if (answered && !isSelected && isCorrect) {
      return { name: 'checkmark-circle' as keyof typeof Ionicons.glyphMap, color: theme.colors.gain };
    }
    return null;
  };

  return (
    <GlassCard style={[styles.card, style]}>
      {/* Question text */}
      <Text variant="headline" style={styles.questionText}>
        {question.question}
      </Text>

      {/* Options */}
      <View style={styles.options}>
        {question.options.map((option, index) => {
          const isSelected = selectedIndex === index;
          const isCorrect = index === question.correctIndex;
          const iconInfo = getIconInfo(isSelected, isCorrect);

          // Determine option visual state
          let optionStyle: ViewStyle = styles.optionDefault;
          if (answered && isSelected && isCorrect) {
            optionStyle = styles.optionCorrect;
          } else if (answered && isSelected && !isCorrect) {
            optionStyle = styles.optionWrong;
          } else if (answered && !isSelected && isCorrect) {
            optionStyle = styles.optionCorrectHighlight;
          }

          return (
            <Pressable
              key={`${question.id}-opt-${index}`}
              onPress={() => handleSelectOption(index)}
              disabled={answered}
              accessibilityLabel={`Option ${index + 1}: ${option}`}
              accessibilityRole="button"
              style={[styles.optionBase, optionStyle]}
            >
              <Text
                variant="body"
                style={
                  answered && (isSelected && isCorrect || !isSelected && isCorrect)
                    ? styles.optionTextCorrect
                    : answered && isSelected && !isCorrect
                      ? styles.optionTextWrong
                      : styles.optionTextDefault
                }
              >
                {option}
              </Text>
              {iconInfo && (
                <Ionicons name={iconInfo.name} size={20} color={iconInfo.color} />
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Explanation after answering */}
      {answered && (
        <View style={styles.explanationContainer}>
          <Ionicons
            name={isCorrectAnswer ? 'checkmark-circle' : 'information-circle'}
            size={18}
            color={isCorrectAnswer ? theme.colors.gain : theme.colors.accent}
          />
          <Text variant="caption1" style={styles.explanationText}>
            {question.explanation}
          </Text>
        </View>
      )}
    </GlassCard>
  );
}

QuizQuestionComponent.displayName = 'QuizQuestion';

export const QuizQuestion = memo(QuizQuestionComponent);

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p4,
  },
  questionText: {
    color: theme.colors.label,
  },
  options: {
    gap: theme.spacing.p2,
  },
  optionBase: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    borderWidth: 1,
    borderRadius: theme.radii.md,
  },
  optionDefault: {
    backgroundColor: theme.colors.secondaryBackground,
    borderColor: theme.colors.separator,
  },
  optionCorrect: {
    backgroundColor: theme.colors.gainSoft,
    borderColor: theme.colors.gain,
  },
  optionWrong: {
    backgroundColor: theme.colors.lossSoft,
    borderColor: theme.colors.loss,
  },
  optionCorrectHighlight: {
    backgroundColor: theme.colors.gainSoft,
    borderColor: theme.colors.gain,
  },
  optionTextDefault: {
    color: theme.colors.label,
    flex: 1,
  },
  optionTextCorrect: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.gain,
    flex: 1,
  },
  optionTextWrong: {
    color: theme.colors.loss,
    flex: 1,
  },
  explanationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.p2,
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  explanationText: {
    color: theme.colors.secondaryLabel,
    flex: 1,
    lineHeight: 18,
  },
}));
