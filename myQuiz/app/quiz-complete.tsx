import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../styles/theme';

export default function QuizCompleteScreen() {
  const { score, totalQuestions } = useLocalSearchParams<{
    score: string;
    totalQuestions: string;
  }>();

  const finalScore = parseInt(score || '0');
  const total = parseInt(totalQuestions || '0');
  const percentage = Math.round((finalScore / total) * 100);

  const getScoreMessage = () => {
    if (percentage >= 80) return "Excellent! 🏆";
    if (percentage >= 60) return "Good job! 👍";
    if (percentage >= 40) return "Not bad! 👌";
    return "Keep trying! 💪";
  };

  const getScoreColor = () => {
    if (percentage >= 80) return '#28a745';
    if (percentage >= 60) return '#17a2b8';
    if (percentage >= 40) return '#ffc107';
    return '#dc3545';
  };

  const goToHome = () => {
    router.push('/');
  };

  const restartQuiz = () => {
    router.push('/quiz');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Ionicons 
          name="trophy" 
          size={80} 
          color={getScoreColor()} 
          style={styles.trophyIcon}
        />
        
        <Text style={styles.completionTitle}>Quiz Complete!</Text>
        
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>
            Your Score
          </Text>
          <Text style={[styles.scoreNumbers, { color: getScoreColor() }]}>
            {finalScore}/{total}
          </Text>
          <Text style={[styles.percentageText, { color: getScoreColor() }]}>
            {percentage}%
          </Text>
        </View>
        
        <Text style={styles.messageText}>
          {getScoreMessage()}
        </Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.primaryButton, { backgroundColor: getScoreColor() }]} 
            onPress={restartQuiz}
          >
            <Ionicons name="refresh" size={20} color={colors.cardBackground} />
            <Text style={styles.primaryButtonText}>Try Again</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={goToHome}
          >
            <Ionicons name="home" size={20} color={colors.primary} />
            <Text style={styles.secondaryButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Ionicons name="checkmark-circle" size={24} color="#28a745" />
            <Text style={styles.statText}>Correct: {finalScore}</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="close-circle" size={24} color="#dc3545" />
            <Text style={styles.statText}>Wrong: {total - finalScore}</Text>
          </View>
        </View>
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
  trophyIcon: {
    marginBottom: spacing.xl,
  },
  completionTitle: {
    ...typography.title,
    fontSize: 32,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    padding: spacing.lg,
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
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  scoreNumbers: {
    ...typography.title,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  percentageText: {
    ...typography.title,
    fontSize: 48,
    fontWeight: 'bold',
  },
  messageText: {
    ...typography.cardDescription,
    fontSize: 20,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    textAlign: 'center',
    fontWeight: '600',
  },
  buttonContainer: {
    gap: spacing.md,
    width: '100%',
    marginBottom: spacing.xl,
  },
  primaryButton: {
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
  primaryButtonText: {
    ...typography.cardTitle,
    color: colors.cardBackground,
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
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
  secondaryButtonText: {
    ...typography.cardTitle,
    color: colors.primary,
    fontSize: 16,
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
    padding: spacing.md,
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
  },
});