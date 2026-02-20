// app/learn-module.tsx
// Module detail screen for "Introduction to Options" with lessons and quiz

import React, { useState, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '@/components/primitives';
import { QuizQuestion, RewardConfirmation } from '@/components/composites';
import type { QuizQuestionData } from '@/components/composites/QuizQuestion';

// ── Lesson Content ───────────────────────────────────────────────────────────
const LESSONS = [
  {
    title: 'What Are Options?',
    body: 'Options are financial derivatives that give the buyer the right, but not the obligation, to buy or sell an underlying asset at a predetermined price within a specific time period. They are one of the most versatile instruments available to traders and investors, used for hedging risk, generating income, and speculating on price movements.',
  },
  {
    title: 'Calls vs Puts',
    body: 'A call option gives the holder the right to buy an asset at the strike price before expiration. Traders buy calls when they expect the price to rise. A put option gives the holder the right to sell an asset at the strike price before expiration. Traders buy puts when they expect the price to fall or want to hedge existing positions against downside risk.',
  },
  {
    title: 'Key Options Terminology',
    body: 'The strike price is the price at which the option can be exercised. The premium is the cost of purchasing the option contract. Expiration date is when the option contract ceases to exist. An option is "in the money" when exercising would be profitable, "at the money" when the strike equals the current price, and "out of the money" when exercising would not be profitable.',
  },
] as const;

// ── Quiz Data ────────────────────────────────────────────────────────────────
const QUIZ_QUESTIONS: QuizQuestionData[] = [
  {
    id: 'q1',
    question: 'What gives you the right, but not obligation, to buy?',
    options: ['Call Option', 'Put Option', 'Futures Contract', 'Stock'],
    correctIndex: 0,
    explanation: 'A call option gives the holder the right (but not the obligation) to buy an underlying asset at a specified price within a given time frame.',
  },
  {
    id: 'q2',
    question: 'What is the price at which an option can be exercised?',
    options: ['Market Price', 'Strike Price', 'Premium', 'Intrinsic Value'],
    correctIndex: 1,
    explanation: 'The strike price (or exercise price) is the fixed price at which the owner of the option can buy (call) or sell (put) the underlying asset.',
  },
  {
    id: 'q3',
    question: 'What happens to an option at expiration if it\'s out of the money?',
    options: ['Auto-exercised', 'Rolled over', 'Expires worthless', 'Converted to stock'],
    correctIndex: 2,
    explanation: 'An out-of-the-money option has no intrinsic value at expiration and expires worthless. The buyer loses the premium paid.',
  },
];

const MODULE_NAME = 'Introduction to Options';
const MODULE_REWARD = 15;
const TOTAL_STEPS = LESSONS.length + QUIZ_QUESTIONS.length; // 3 lessons + 3 quiz questions

// ── Screen ───────────────────────────────────────────────────────────────────
export default function LearnModuleScreen() {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showReward, setShowReward] = useState(false);

  const isLessonPhase = currentStep < LESSONS.length;
  const quizIndex = currentStep - LESSONS.length;
  const isLastStep = currentStep === TOTAL_STEPS - 1;
  const allQuizAnswered = QUIZ_QUESTIONS.every((q) => quizAnswers[q.id] !== undefined);

  const handleNext = useCallback(() => {
    if (isLastStep && allQuizAnswered) {
      setShowReward(true);
    } else if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, isLastStep, allQuizAnswered]);

  const handleQuizAnswer = useCallback((questionId: string, selectedIndex: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: selectedIndex,
    }));
  }, []);

  const handleContinue = useCallback(() => {
    setShowReward(false);
    router.back();
  }, [router]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  // Determine if the "Next" button should be enabled
  const canProceed = isLessonPhase || (quizIndex >= 0 && quizIndex < QUIZ_QUESTIONS.length && QUIZ_QUESTIONS[quizIndex] !== undefined && quizAnswers[QUIZ_QUESTIONS[quizIndex].id] !== undefined);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]} accessibilityLabel="Learn Module screen" accessibilityRole="none">
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.label} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text variant="headline" style={styles.headerTitle}>
            {MODULE_NAME}
          </Text>
          <Text variant="caption2" style={styles.stepIndicator}>
            {currentStep + 1} / {TOTAL_STEPS}
          </Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${Math.round(((currentStep + 1) / TOTAL_STEPS) * 100)}%` as `${number}%` },
          ]}
        />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLessonPhase ? (
          /* Lesson content */
          <GlassCard style={styles.lessonCard}>
            <Text variant="title3" style={styles.lessonTitle}>
              {LESSONS[currentStep]!.title}
            </Text>
            <Text variant="body" style={styles.lessonBody}>
              {LESSONS[currentStep]!.body}
            </Text>
          </GlassCard>
        ) : (
          /* Quiz question */
          quizIndex >= 0 && quizIndex < QUIZ_QUESTIONS.length && (
            <QuizQuestion
              question={QUIZ_QUESTIONS[quizIndex]!}
              onAnswer={handleQuizAnswer}
              answered={quizAnswers[QUIZ_QUESTIONS[quizIndex]!.id] !== undefined}
              selectedIndex={quizAnswers[QUIZ_QUESTIONS[quizIndex]!.id]}
            />
          )
        )}

        <View style={{ height: theme.spacing.p16 }} />
      </ScrollView>

      {/* Bottom action */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + theme.spacing.p4 }]}>
        <Pressable
          onPress={handleNext}
          disabled={!canProceed}
          style={[styles.nextButton, !canProceed && styles.nextButtonDisabled]}
          accessibilityLabel={isLastStep && allQuizAnswered ? 'Complete module' : 'Next'}
          accessibilityRole="button"
        >
          <Text variant="headline" style={styles.nextButtonText}>
            {isLastStep && allQuizAnswered ? 'Complete' : 'Next'}
          </Text>
        </Pressable>
      </View>

      {/* Reward modal */}
      <RewardConfirmation
        visible={showReward}
        reward={MODULE_REWARD}
        moduleName={MODULE_NAME}
        onContinue={handleContinue}
      />
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  headerTitle: {
    color: theme.colors.label,
  },
  stepIndicator: {
    color: theme.colors.tertiaryLabel,
  },
  headerSpacer: {
    width: 40,
  },
  progressTrack: {
    height: 3,
    backgroundColor: theme.colors.tertiaryBackground,
    marginHorizontal: theme.spacing.p4,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.full,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.p4,
  },
  lessonCard: {
    gap: theme.spacing.p4,
  },
  lessonTitle: {
    color: theme.colors.label,
  },
  lessonBody: {
    color: theme.colors.secondaryLabel,
    lineHeight: 24,
  },
  bottomBar: {
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  nextButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p4,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.4,
  },
  nextButtonText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
}));
