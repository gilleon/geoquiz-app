import { Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { QuizBank } from "../data/quizBanks";
import { colors, spacing, typography } from "../styles/theme";

interface QuizBankCardProps {
  bank: QuizBank;
}

export function QuizBankCard({ bank }: QuizBankCardProps) {
  return (
    <Link href={bank.href as any} asChild>
      <TouchableOpacity 
        style={styles.bankCard} 
        accessibilityRole="button"
        accessibilityLabel={`${bank.title}. ${bank.description}`}
      >
        <Text style={styles.bankTitle}>
          {bank.emoji} {bank.title}
        </Text>
        <Text style={styles.bankDescription}>
          {bank.description}
        </Text>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  bankCard: {
    backgroundColor: colors.cardBackground,
    padding: spacing.lg,
    borderRadius: spacing.sm,
    marginHorizontal: spacing.lg,
    elevation: 4,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  bankTitle: {
    ...typography.cardTitle,
    marginBottom: spacing.xs,
    color: colors.textPrimary,
  },
  bankDescription: {
    ...typography.cardDescription,
    color: colors.textSecondary,
  },
});