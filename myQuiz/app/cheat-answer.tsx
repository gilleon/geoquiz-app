import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';
import { useOrientation } from '../hooks/useOrientation';

export default function CheatAnswerScreen() {
  const { correctAnswer, question, currentQuestionIndex } = useLocalSearchParams<{
    correctAnswer: string;
    question: string;
    currentQuestionIndex: string;
  }>();

  const { isLandscape } = useOrientation();
  const answer = correctAnswer === 'true';
  const questionIndex = parseInt(currentQuestionIndex || '0');

  const goBackToQuiz = () => {
    router.back();
    router.back();
  };

  const answerIcon = answer ? 'checkmark-circle' : 'close-circle';
  const answerColor = answer ? '#28a745' : '#dc3545';
  const styles = getStyles(isLandscape);

  const renderHeader = () => (
    <View style={styles.headerSection}>
      <Ionicons name="eye" size={isLandscape ? 50 : 60} color="#ff6b35" />
      <Text style={styles.title}>Answer Revealed</Text>
    </View>
  );

  const renderQuestion = () => (
    <View style={styles.questionSection}>
      <Text style={styles.questionLabel}>Question {questionIndex + 1}:</Text>
      <Text style={styles.questionText}>{question}</Text>
    </View>
  );

  const renderAnswer = () => (
    <View style={styles.answerSection}>
      <Text style={styles.answerLabel}>Correct Answer:</Text>
      <View style={styles.answerContainer}>
        <Ionicons name={answerIcon} size={isLandscape ? 35 : 40} color={answerColor} />
        <Text style={[styles.answerText, { color: answerColor }]}>
          {answer ? 'TRUE' : 'FALSE'}
        </Text>
      </View>
    </View>
  );

  const renderReminder = () => (
    <View style={styles.reminderSection}>
      <Ionicons name="school" size={isLandscape ? 20 : 24} color={colors.textSecondary} />
      <Text style={styles.reminderText}>
        Now you know the answer! Try to remember it for next time.
      </Text>
    </View>
  );

  const renderBackButton = () => (
    <TouchableOpacity style={styles.backButton} onPress={goBackToQuiz}>
      <Ionicons name="arrow-back" size={isLandscape ? 18 : 20} color={colors.cardBackground} />
      <Text style={styles.backButtonText}>Back to Quiz</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {isLandscape ? (
          <>
            <View style={styles.leftColumn}>
              {renderHeader()}
              {renderQuestion()}
            </View>
            <View style={styles.rightColumn}>
              {renderAnswer()}
              {renderReminder()}
              {renderBackButton()}
            </View>
          </>
        ) : (
          <>
            {renderHeader()}
            {renderQuestion()}
            {renderAnswer()}
            {renderReminder()}
            {renderBackButton()}
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const getStyles = (isLandscape: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: isLandscape ? spacing.lg : spacing.xl,
    flexDirection: isLandscape ? 'row' : 'column',
  },
  leftColumn: {
    flex: 1,
    alignItems: 'center',
    paddingRight: spacing.lg,
  },
  rightColumn: {
    flex: 1,
    alignItems: 'center',
    paddingLeft: spacing.lg,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
  },
  title: {
    ...typography.title,
    fontSize: isLandscape ? 20 : 24,
    color: '#ff6b35',
    marginTop: spacing.md,
    fontWeight: 'bold',
  },
  questionSection: {
    backgroundColor: colors.cardBackground,
    padding: isLandscape ? spacing.md : spacing.lg,
    borderRadius: spacing.sm,
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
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
    fontSize: isLandscape ? 14 : 16,
  },
  questionText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontSize: isLandscape ? 14 : 16,
    lineHeight: isLandscape ? 20 : 24,
  },
  answerSection: {
    alignItems: 'center',
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
  },
  answerLabel: {
    ...typography.cardTitle,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    fontSize: isLandscape ? 16 : 18,
  },
  answerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.cardBackground,
    padding: isLandscape ? spacing.md : spacing.lg,
    borderRadius: spacing.sm,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  answerText: {
    ...typography.title,
    fontSize: isLandscape ? 28 : 32,
    fontWeight: 'bold',
  },
  reminderSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#e3f2fd',
    padding: isLandscape ? spacing.md : spacing.lg,
    borderRadius: spacing.sm,
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  reminderText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    flex: 1,
    fontSize: isLandscape ? 12 : 14,
  },
  backButton: {
    backgroundColor: colors.primary,
    padding: isLandscape ? spacing.md : spacing.lg,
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
    fontSize: isLandscape ? 14 : 16,
    fontWeight: '600',
  },
});