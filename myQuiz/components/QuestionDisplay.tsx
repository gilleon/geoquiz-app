import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Question } from '../data/questions';
import { colors, spacing, typography } from '../styles/theme';

interface QuestionDisplayProps {
  question: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  userAnswer: boolean | null;
  isAnswered: boolean;
}

export function QuestionDisplay({ 
  question, 
  currentQuestionIndex, 
  totalQuestions, 
  userAnswer, 
  isAnswered 
}: QuestionDisplayProps) {
  
  return (
    <View style={styles.questionContainer}>
      <Text style={styles.questionText}>
        {question.question}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
});