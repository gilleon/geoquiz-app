import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Quiz Bank</Text>

      <Link href="/quiz" asChild>
        <TouchableOpacity style={styles.bankCard}>
          <Text style={styles.bankTitle}>🧠 General Knowledge Quiz</Text>
          <Text style={styles.bankDescription}>
            Test your knowledge with true/false questions!
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6fafd",
    padding: 40,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#118ab2",
  },
  bankCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  bankTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
  },
  bankDescription: {
    fontSize: 14,
    color: "#666",
  },
});
