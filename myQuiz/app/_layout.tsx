import { Stack } from "expo-router";
import { colors, typography } from "../styles/theme";

export default function RootLayout() {
  return (
    <Stack 
      screenOptions={{
        headerShown: true,
        headerTitle: "My Quiz App",
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.cardBackground,
        headerTitleStyle: {
          fontWeight: typography.title.fontWeight,
        },
      }}
    />
  );
}
