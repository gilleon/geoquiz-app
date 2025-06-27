import React from 'react';
import { Stack } from 'expo-router';
import Toast from 'react-native-toast-message';
import { colors, typography } from "../styles/theme";

export default function RootLayout() {
  return (
    <>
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
      >
        <Stack.Screen name="index" options={{ headerShown: true }} />
        <Stack.Screen name="quiz" options={{ headerShown: true }} />
        <Stack.Screen name="quiz-complete" options={{ headerShown: false }} />
        <Stack.Screen 
          name="cheat" 
          options={{ 
            headerShown: false,
            presentation: 'modal'
          }} 
        />
        <Stack.Screen 
          name="cheat-answer" 
          options={{ 
            headerShown: false,
            presentation: 'modal'
          }} 
        />
      </Stack>
      <Toast />
    </>
  );
}
