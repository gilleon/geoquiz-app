import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { QuizNavigation } from '../components/QuizNavigation';
import { SAMPLE_QUESTIONS, Question } from '../data/questions';
import { colors, spacing, typography } from '../styles/theme';

export default function QuizScreen() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  const totalQuestions = SAMPLE_QUESTIONS.length;
  const currentQuestion = SAMPLE_QUESTIONS[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.questionCounter}>
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </Text>
          <Text style={styles.score}>Score: 0/{totalQuestions}</Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
        </View>

        {/* Category Badge */}
        {currentQuestion.category && (
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryText}>{currentQuestion.category}</Text>
          </View>
        )}

        {/* Navigation Component */}
        <QuizNavigation
          onPrevious={goToPrevious}
          onNext={goToNext}
          isFirstQuestion={isFirstQuestion}
          isLastQuestion={isLastQuestion}
        />

        {/* Question Section */}
        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>
            {currentQuestion.question}
          </Text>
        </View>

        {/* Answer Buttons */}
        <View style={styles.answersContainer}>
          <TouchableOpacity style={styles.answerButton}>
            <Text style={styles.answerText}>✓ True</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.answerButton}>
            <Text style={styles.answerText}>✗ False</Text>
          </TouchableOpacity>
        </View>

        {/* Explanation Placeholder */}
        {currentQuestion.explanation && (
          <View style={styles.explanationContainer}>
            <Text style={styles.explanationTitle}>Did you know?</Text>
            <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  questionCounter: {
    ...typography.cardDescription,
    color: colors.textSecondary,
  },
  score: {
    ...typography.cardDescription,
    color: colors.primary,
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  categoryContainer: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 16,
    marginBottom: spacing.md,
  },
  categoryText: {
    ...typography.cardDescription,
    color: colors.cardBackground,
    fontSize: 12,
    fontWeight: '600',
  },
  questionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  questionText: {
    ...typography.title,
    fontSize: 22,
    lineHeight: 32,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  answersContainer: {
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  answerButton: {
    backgroundColor: colors.cardBackground,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  answerText: {
    ...typography.cardTitle,
    color: colors.textPrimary,
  },
  explanationContainer: {
    backgroundColor: '#e3f2fd',
    padding: spacing.lg,
    borderRadius: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    marginTop: spacing.md,
  },
  explanationTitle: {
    ...typography.cardTitle,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  explanationText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontStyle: 'italic',
  },
});