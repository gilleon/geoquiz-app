import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';

export default function CheatAnswerScreen() {
  const { correctAnswer, question, currentQuestionIndex } = useLocalSearchParams<{
    correctAnswer: string;
    question: string;
    currentQuestionIndex: string;
  }>();

  const answer = correctAnswer === 'true';
  const questionIndex = parseInt(currentQuestionIndex || '0');

  const goBackToQuiz = () => {
    router.back();
    router.back();
  };

  const getAnswerIcon = () => {
    return answer ? 'checkmark-circle' : 'close-circle';
  };

  const getAnswerColor = () => {
    return answer ? '#28a745' : '#dc3545';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Ionicons name="eye" size={60} color="#ff6b35" />
          <Text style={styles.title}>Answer Revealed</Text>
        </View>
        
        <View style={styles.questionSection}>
          <Text style={styles.questionLabel}>Question {questionIndex + 1}:</Text>
          <Text style={styles.questionText}>
            {question}
          </Text>
        </View>
        
        <View style={styles.answerSection}>
          <Text style={styles.answerLabel}>Correct Answer:</Text>
          <View style={styles.answerContainer}>
            <Ionicons 
              name={getAnswerIcon()} 
              size={40} 
              color={getAnswerColor()} 
            />
            <Text style={[styles.answerText, { color: getAnswerColor() }]}>
              {answer ? 'TRUE' : 'FALSE'}
            </Text>
          </View>
        </View>
        
        <View style={styles.reminderSection}>
          <Ionicons name="school" size={24} color={colors.textSecondary} />
          <Text style={styles.reminderText}>
            Now you know the answer! Try to remember it for next time.
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={goBackToQuiz}
        >
          <Ionicons name="arrow-back" size={20} color={colors.primary} />
          <Text style={styles.backButtonText}>Back to Quiz</Text>
        </TouchableOpacity>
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
  headerSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.title,
    fontSize: 24,
    color: '#ff6b35',
    marginTop: spacing.md,
    fontWeight: 'bold',
  },
  questionSection: {
    backgroundColor: colors.cardBackground,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    marginBottom: spacing.xl,
    width: '100%',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  questionLabel: {
    ...typography.cardTitle,
    color: colors.primary,
    marginBottom: spacing.sm,
    fontSize: 16,
  },
  questionText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontSize: 16,
    lineHeight: 24,
  },
  answerSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  answerLabel: {
    ...typography.cardTitle,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    fontSize: 18,
  },
  answerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.cardBackground,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  answerText: {
    ...typography.title,
    fontSize: 32,
    fontWeight: 'bold',
  },
  reminderSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#e3f2fd',
    padding: spacing.lg,
    borderRadius: spacing.sm,
    marginBottom: spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  reminderText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    flex: 1,
    fontSize: 14,
  },
  backButton: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    width: '100%',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  backButtonText: {
    ...typography.cardTitle,
    color: colors.cardBackground,
    fontSize: 16,
    fontWeight: '600',
  },
});