import { View, Text, StyleSheet } from "react-native";
import { QuizBankCard } from "../components/QuizBankCard";
import { QUIZ_BANKS } from "../data/quizBanks";
import { colors, spacing, typography } from "../styles/theme";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Quiz Bank</Text>

      <View style={styles.bankContainer}>
        {QUIZ_BANKS.map((bank) => (
          <QuizBankCard key={bank.id} bank={bank} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: "flex-start",
    alignItems: "stretch",
  },
  title: {
    ...typography.title,
    marginBottom: spacing.xl,
    marginTop: spacing.lg,
    textAlign: "center",
    color: colors.secondary,
  },
  bankContainer: {
    gap: spacing.md,
  },
});
