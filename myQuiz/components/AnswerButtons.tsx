import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';
import { colors, spacing, typography } from '../styles/theme';

interface AnswerButtonsProps {
  onAnswer: (answer: boolean) => void;
  userAnswer: boolean | null;
  correctAnswer: boolean;
  isAnswered: boolean;
  explanation?: string;
}

export function AnswerButtons({ 
  onAnswer, 
  userAnswer, 
  correctAnswer, 
  isAnswered,
  explanation 
}: AnswerButtonsProps) {
  
  const getButtonStyle = (answer: boolean) => {
    if (!isAnswered) {
      return styles.answerButton;
    }
    
    // Show correct answer in green
    if (answer === correctAnswer) {
      return [styles.answerButton, styles.correctAnswer];
    }
    
    // Show user's wrong answer in red
    if (answer === userAnswer && userAnswer !== correctAnswer) {
      return [styles.answerButton, styles.incorrectAnswer];
    }
    
    // Dim other buttons
    return [styles.answerButton, styles.disabledButton];
  };

  const getButtonTextStyle = (answer: boolean) => {
    if (!isAnswered) {
      return styles.answerText;
    }
    
    if (answer === correctAnswer) {
      return [styles.answerText, styles.correctText];
    }
    
    if (answer === userAnswer && userAnswer !== correctAnswer) {
      return [styles.answerText, styles.incorrectText];
    }
    
    return [styles.answerText, styles.disabledText];
  };

  const getIconColor = (answer: boolean) => {
    if (!isAnswered) {
      return colors.primary;
    }
    
    if (answer === correctAnswer) {
      return '#155724';
    }
    
    if (answer === userAnswer && userAnswer !== correctAnswer) {
      return '#721c24';
    }
    
    return '#6c757d';
  };

  const getFeedbackIcon = (answer: boolean) => {
    if (!isAnswered) return null;
    
    if (answer === correctAnswer) {
      return <Ionicons name="checkmark-circle" size={20} color="#155724" />;
    }
    
    if (answer === userAnswer && userAnswer !== correctAnswer) {
      return <Ionicons name="close-circle" size={20} color="#721c24" />;
    }
    
    return null;
  };

  const handlePress = (answer: boolean) => {
    if (!isAnswered) {
      onAnswer(answer);
      
      // Show toast based on correctness
      if (answer === correctAnswer) {
        Toast.show({
          type: 'success',
          text1: 'Correct! 🎉',
          text2: explanation || 'Well done!',
          position: 'top',
          visibilityTime: 3000,
          autoHide: true,
          topOffset: 60,
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Not quite... 🤔',
          text2: explanation || 'Try again next time!',
          position: 'top',
          visibilityTime: 3000,
          autoHide: true,
          topOffset: 60,
        });
      }
    }
  };

  return (
    <View style={styles.answersContainer}>
      <TouchableOpacity
        style={getButtonStyle(true)}
        onPress={() => handlePress(true)}
        disabled={isAnswered}
        accessibilityLabel="True"
        accessibilityHint="Select true as your answer"
      >
        <View style={styles.buttonContent}>
          <Ionicons 
            name="checkmark-outline" 
            size={24} 
            color={getIconColor(true)} 
          />
          <Text style={getButtonTextStyle(true)}>True</Text>
          {getFeedbackIcon(true)}
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={getButtonStyle(false)}
        onPress={() => handlePress(false)}
        disabled={isAnswered}
        accessibilityLabel="False"
        accessibilityHint="Select false as your answer"
      >
        <View style={styles.buttonContent}>
          <Ionicons 
            name="close-outline" 
            size={24} 
            color={getIconColor(false)} 
          />
          <Text style={getButtonTextStyle(false)}>False</Text>
          {getFeedbackIcon(false)}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  correctAnswer: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  incorrectAnswer: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },
  disabledButton: {
    opacity: 0.6,
    backgroundColor: '#f8f9fa',
    borderColor: '#dee2e6',
  },
  answerText: {
    ...typography.cardTitle,
    color: colors.textPrimary,
  },
  correctText: {
    color: '#155724',
    fontWeight: 'bold',
  },
  incorrectText: {
    color: '#721c24',
    fontWeight: 'bold',
  },
  disabledText: {
    color: '#6c757d',
  },
});