import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';

export default function CheatScreen() {
  const { correctAnswer, question, currentQuestionIndex } = useLocalSearchParams<{
    correctAnswer: string;
    question: string;
    currentQuestionIndex: string;
  }>();

  const answer = correctAnswer === 'true';
  const questionIndex = parseInt(currentQuestionIndex || '0');

  const goBack = () => {
    router.back();
  };

  const showAnswer = () => {
    router.push({
      pathname: '/cheat-answer',
      params: {
        correctAnswer,
        question,
        currentQuestionIndex
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.warningIcon}>
          <Ionicons name="warning" size={80} color="#ff6b35" />
        </View>
        
        <Text style={styles.title}>Cheat Mode</Text>
        
        <Text style={styles.warningText}>
          Are you sure you want to do this?
        </Text>
        
        <Text style={styles.description}>
          Viewing the answer will reveal the correct response for Question {questionIndex + 1}.
        </Text>
        
        <View style={styles.questionPreview}>
          <Text style={styles.questionText} numberOfLines={3}>
            "{question}"
          </Text>
        </View>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.showAnswerButton} 
            onPress={showAnswer}
          >
            <Ionicons name="eye" size={20} color={colors.cardBackground} />
            <Text style={styles.showAnswerText}>Show Answer</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={goBack}
          >
            <Ionicons name="arrow-back" size={20} color={colors.primary} />
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.disclaimer}>
          💡 Remember: Cheating won't help you learn!
        </Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  warningIcon: {
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.title,
    fontSize: 28,
    color: '#ff6b35',
    marginBottom: spacing.lg,
    fontWeight: 'bold',
  },
  warningText: {
    ...typography.cardTitle,
    fontSize: 20,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  description: {
    ...typography.cardDescription,
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  questionPreview: {
    backgroundColor: colors.cardBackground,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    marginBottom: spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b35',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  questionText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: spacing.md,
    width: '100%',
    marginBottom: spacing.xl,
  },
  showAnswerButton: {
    backgroundColor: '#ff6b35',
    padding: spacing.lg,
    borderRadius: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  showAnswerText: {
    ...typography.cardTitle,
    color: colors.cardBackground,
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: colors.cardBackground,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  backButtonText: {
    ...typography.cardTitle,
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  disclaimer: {
    ...typography.cardDescription,
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});