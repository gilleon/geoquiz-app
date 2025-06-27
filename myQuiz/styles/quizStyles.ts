import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from './theme';

export const quizStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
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
  answersContainer: {
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  answerButton: {
    backgroundColor: colors.cardBackground,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  answerText: {
    ...typography.cardTitle,
    color: colors.textPrimary,
  },
  explanationContainer: {
    backgroundColor: '#e3f2fd',
    padding: spacing.lg,
    borderRadius: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    marginTop: spacing.md,
  },
  explanationTitle: {
    ...typography.cardTitle,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  explanationText: {
    ...typography.cardDescription,
    color: colors.textPrimary,
    fontStyle: 'italic',
  },
});