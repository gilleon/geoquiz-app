import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';
import { useOrientation } from '../hooks/useOrientation';

export default function QuizCompleteScreen() {
  const { score, totalQuestions } = useLocalSearchParams<{
    score: string;
    totalQuestions: string;
  }>();

  const { isLandscape } = useOrientation();
  const finalScore = parseInt(score || '0');
  const total = parseInt(totalQuestions || '0');
  const percentage = Math.round((finalScore / total) * 100);

  const getScoreData = () => {
    if (percentage >= 80) return { message: "Excellent! 🏆", color: '#28a745' };
    if (percentage >= 60) return { message: "Good job! 👍", color: '#17a2b8' };
    if (percentage >= 40) return { message: "Not bad! 👌", color: '#ffc107' };
    return { message: "Keep trying! 💪", color: '#dc3545' };
  };

  const { message, color } = getScoreData();
  const styles = getStyles(isLandscape);

  const goToHome = () => router.push('/');
  const restartQuiz = () => router.push('/quiz');

  const renderScoreSection = () => (
    <>
      <Ionicons 
        name="trophy" 
        size={isLandscape ? 60 : 80} 
        color={color} 
        style={styles.trophyIcon}
      />
      
      <Text style={styles.completionTitle}>Quiz Complete!</Text>
      
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreText}>Your Score</Text>
        <Text style={[styles.scoreNumbers, { color }]}>
          {finalScore}/{total}
        </Text>
        <Text style={[styles.percentageText, { color }]}>
          {percentage}%
        </Text>
      </View>
      
      <Text style={styles.messageText}>{message}</Text>
    </>
  );

  const renderActionsSection = () => (
    <>
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.primaryButton, { backgroundColor: color }]} 
          onPress={restartQuiz}
        >
          <Ionicons name="refresh" size={18} color={colors.cardBackground} />
          <Text style={styles.primaryButtonText}>Try Again</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton} onPress={goToHome}>
          <Ionicons name="home" size={18} color={colors.primary} />
          <Text style={styles.secondaryButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Ionicons name="checkmark-circle" size={20} color="#28a745" />
          <Text style={styles.statText}>Correct: {finalScore}</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="close-circle" size={20} color="#dc3545" />
          <Text style={styles.statText}>Wrong: {total - finalScore}</Text>
        </View>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {isLandscape ? (
          <>
            <View style={styles.leftColumn}>{renderScoreSection()}</View>
            <View style={styles.rightColumn}>{renderActionsSection()}</View>
          </>
        ) : (
          <>
            {renderScoreSection()}
            {renderActionsSection()}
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
  trophyIcon: {
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
  },
  completionTitle: {
    ...typography.title,
    fontSize: isLandscape ? 24 : 32,
    color: colors.textPrimary,
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
    padding: isLandscape ? spacing.md : spacing.lg,
    backgroundColor: colors.cardBackground,
    borderRadius: spacing.md,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  scoreText: {
    ...typography.cardDescription,
    fontSize: isLandscape ? 14 : 16,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  scoreNumbers: {
    ...typography.title,
    fontSize: isLandscape ? 24 : 28,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  percentageText: {
    ...typography.title,
    fontSize: isLandscape ? 36 : 48,
    fontWeight: 'bold',
  },
  messageText: {
    ...typography.cardDescription,
    fontSize: isLandscape ? 16 : 20,
    color: colors.textSecondary,
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
    textAlign: 'center',
    fontWeight: '600',
  },
  buttonContainer: {
    gap: spacing.md,
    width: '100%',
    marginBottom: isLandscape ? spacing.lg : spacing.xl,
  },
  primaryButton: {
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
  primaryButtonText: {
    ...typography.cardTitle,
    color: colors.cardBackground,
    fontSize: isLandscape ? 14 : 16,
    fontWeight: '600',
  },
  secondaryButton: {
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
  secondaryButtonText: {
    ...typography.cardTitle,
    color: colors.primary,
    fontSize: isLandscape ? 14 : 16,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.cardBackground,
    padding: isLandscape ? spacing.sm : spacing.md,
    borderRadius: spacing.sm,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  statText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: isLandscape ? 12 : 14,
  },
});