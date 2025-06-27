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
});