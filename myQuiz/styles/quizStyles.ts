import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const quizStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: spacing.lg,
  },
});

export const getLandscapeStyles = (isLandscape: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: isLandscape ? spacing.md : spacing.lg,
    paddingTop: isLandscape ? spacing.sm : spacing.lg,
    flexDirection: isLandscape ? 'row' : 'column',
  },
  leftColumn: {
    flex: isLandscape ? 1 : 0,
    paddingRight: isLandscape ? spacing.md : 0,
  },
  rightColumn: {
    flex: isLandscape ? 1 : 0,
    paddingLeft: isLandscape ? spacing.md : 0,
  },
});