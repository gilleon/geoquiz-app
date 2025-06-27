import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../styles/theme';

interface CheatButtonProps {
  onCheat: () => void;
  isVisible: boolean;
}

export function CheatButton({ onCheat, isVisible }: CheatButtonProps) {
  if (!isVisible) return null;

  return (
    <View style={styles.cheatContainer}>
      <TouchableOpacity style={styles.cheatButton} onPress={onCheat}>
        <Ionicons name="eye-outline" size={16} color="#ff6b35" />
        <Text style={styles.cheatButtonText}>Cheat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cheatContainer: {
    alignItems: "flex-end",
    marginBottom: spacing.sm,
  },
  cheatButton: {
    backgroundColor: colors.cardBackground,
    padding: spacing.sm,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ff6b35",
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    flexDirection: "row",
    alignItems: "center",
  },
  cheatButtonText: {
    color: "#ff6b35",
    marginLeft: 6,
    fontWeight: "bold",
    fontSize: 16,
  },
});