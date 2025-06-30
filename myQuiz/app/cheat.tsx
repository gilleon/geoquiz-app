import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';
import { useOrientation } from '../hooks/useOrientation';

export default function CheatScreen() {
  const { correctAnswer, question, currentQuestionIndex } = useLocalSearchParams<{
    correctAnswer: string;
    question: string;
    currentQuestionIndex: string;
  }>();

  const { isLandscape } = useOrientation();
  const questionIndex = parseInt(currentQuestionIndex || '0');

  const goBack = () => router.back();
  const showAnswer = () => router.push({
    pathname: '/cheat-answer',
    params: { correctAnswer, question, currentQuestionIndex }
  });

  const styles = getStyles(isLandscape);

  const renderContent = () => (
    <>
      <View style={styles.warningIcon}>
        <Ionicons name="warning" size={isLandscape ? 60 : 80} color="#ff6b35" />
      </View>
      
      <Text style={styles.title}>Cheat Mode</Text>
      <Text style={styles.warningText}>Are you sure you want to do this?</Text>
      <Text style={styles.description}>
        Viewing the answer will reveal the correct response for Question {questionIndex + 1}.
      </Text>
    </>
  );

  const renderActions = () => (
    <>
      <View style={styles.questionPreview}>
        <Text style={styles.questionText} numberOfLines={isLandscape ? 4 : 3}>
          "{question}"
        </Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.showAnswerButton} onPress={showAnswer}>
          <Ionicons name="eye" size={isLandscape ? 18 : 20} color={colors.cardBackground} />
          <Text style={styles.showAnswerText}>Show Answer</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <Ionicons name="arrow-back" size={isLandscape ? 18 : 20} color={colors.primary} />
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.disclaimer}>💡 Remember: Cheating won't help you learn!</Text>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {isLandscape ? (
          <>
            <View style={styles.leftColumn}>{renderContent()}</View>
            <View style={styles.rightColumn}>{renderActions()}</View>
          </>
        ) : (
          <>
            {renderContent()}
            {renderActions()}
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
  warningIcon: {
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
  },
  title: {
    ...typography.title,
    fontSize: isLandscape ? 24 : 28,
    color: '#ff6b35',
    marginBottom: isLandscape ? spacing.md : spacing.lg,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  warningText: {
    ...typography.cardTitle,
    fontSize: isLandscape ? 18 : 20,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  description: {
    ...typography.cardDescription,
    fontSize: isLandscape ? 14 : 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
    lineHeight: isLandscape ? 20 : 24,
  },
  questionPreview: {
    backgroundColor: colors.cardBackground,
    padding: isLandscape ? spacing.md : spacing.lg,
    borderRadius: spacing.sm,
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b35',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    width: '100%',
  },
  questionText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontStyle: 'italic',
    textAlign: 'center',
    fontSize: isLandscape ? 14 : 16,
  },
  buttonContainer: {
    gap: spacing.md,
    width: '100%',
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
  },
  showAnswerButton: {
    backgroundColor: '#ff6b35',
    padding: isLandscape ? spacing.md : spacing.lg,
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
    fontSize: isLandscape ? 14 : 16,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: colors.cardBackground,
    padding: isLandscape ? spacing.md : spacing.lg,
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
    fontSize: isLandscape ? 14 : 16,
    fontWeight: '600',
  },
  disclaimer: {
    ...typography.cardDescription,
    fontSize: isLandscape ? 12 : 14,
    color: colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});