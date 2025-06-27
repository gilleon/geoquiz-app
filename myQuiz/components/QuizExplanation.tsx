import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';

interface QuizExplanationProps {
  explanation: string;
  isCorrect: boolean;
  isVisible: boolean;
}

export function QuizExplanation({ 
  explanation, 
  isCorrect, 
  isVisible 
}: QuizExplanationProps) {
  
  if (!isVisible) return null;

  const getTitle = () => {
    return isCorrect ? "Correct!" : "Not quite...";
  };

  const getTitleStyle = () => {
    return isCorrect 
      ? [styles.explanationTitle, styles.correctTitle]
      : [styles.explanationTitle, styles.incorrectTitle];
  };

  const getIcon = () => {
    return isCorrect 
      ? <Ionicons name="checkmark-circle" size={20} color="#155724" />
      : <Ionicons name="information-circle" size={20} color="#721c24" />;
  };

  return (
    <View style={styles.explanationContainer}>
      <View style={styles.titleContainer}>
        {getIcon()}
        <Text style={getTitleStyle()}>
          {getTitle()}
        </Text>
      </View>
      <Text style={styles.explanationText}>{explanation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  explanationContainer: {
    backgroundColor: '#e3f2fd',
    padding: spacing.lg,
    borderRadius: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    marginTop: spacing.md,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  explanationTitle: {
    ...typography.cardTitle,
    fontSize: 16,
  },
  correctTitle: {
    color: '#155724',
  },
  incorrectTitle: {
    color: '#721c24',
  },
  explanationText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontStyle: 'italic',
  },
});