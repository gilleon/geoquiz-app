import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';

interface QuizNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
}

export function QuizNavigation({ 
  onPrevious, 
  onNext, 
  isFirstQuestion, 
  isLastQuestion 
}: QuizNavigationProps) {
  return (
    <View style={styles.navigationContainer}>
      <TouchableOpacity
        style={[styles.navButton, isFirstQuestion && styles.disabledButton]}
        onPress={onPrevious}
        disabled={isFirstQuestion}
      >
        <Ionicons 
          name="chevron-back" 
          size={24} 
          color={isFirstQuestion ? colors.textSecondary : colors.primary} 
        />
        <Text style={[
          styles.navButtonText, 
          isFirstQuestion && styles.disabledText
        ]}>
          Previous
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.navButton, isLastQuestion && styles.disabledButton]}
        onPress={onNext}
        disabled={isLastQuestion}
      >
        <Text style={[
          styles.navButtonText, 
          isLastQuestion && styles.disabledText
        ]}>
          Next
        </Text>
        <Ionicons 
          name="chevron-forward" 
          size={24} 
          color={isLastQuestion ? colors.textSecondary : colors.primary} 
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: spacing.sm,
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.primary,
    gap: spacing.xs,
  },
  disabledButton: {
    backgroundColor: colors.background,
    borderColor: '#e0e0e0',
  },
  navButtonText: {
    ...typography.cardDescription,
    color: colors.primary,
    fontWeight: '600',
  },
  disabledText: {
    color: colors.textSecondary,
  },
});