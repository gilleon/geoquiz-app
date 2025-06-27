import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../styles/theme';

interface QuizHeaderProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  score: number;
  progressPercentage: number;
  category?: string;
}

export function QuizHeader({ 
  currentQuestionIndex, 
  totalQuestions, 
  score, 
  progressPercentage, 
  category 
}: QuizHeaderProps) {
  
  return (
    <>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.questionCounter}>
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </Text>
        <Text style={styles.score}>Score: {score}/{totalQuestions}</Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
      </View>

      {/* Category Badge */}
      {category && (
        <View style={styles.categoryContainer}>
          <Text style={styles.categoryText}>{category}</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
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
});