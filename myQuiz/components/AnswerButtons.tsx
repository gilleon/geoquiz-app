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
  
  const getAnswerStyles = (answer: boolean) => {
    if (!isAnswered) {
      return { style: styles.answerButton, textStyle: styles.answerText, iconColor: colors.primary, icon: null };
    }

    const isCorrect = answer === correctAnswer;
    const isUserWrong = answer === userAnswer && userAnswer !== correctAnswer;
    
    if (isCorrect) {
      return {
        style: [styles.answerButton, styles.correctAnswer],
        textStyle: [styles.answerText, styles.correctText],
        iconColor: '#155724',
        icon: <Ionicons name="checkmark-circle" size={20} color="#155724" />
      };
    }
    
    if (isUserWrong) {
      return {
        style: [styles.answerButton, styles.incorrectAnswer],
        textStyle: [styles.answerText, styles.incorrectText],
        iconColor: '#721c24',
        icon: <Ionicons name="close-circle" size={20} color="#721c24" />
      };
    }
    
    return {
      style: [styles.answerButton, styles.disabledButton],
      textStyle: [styles.answerText, styles.disabledText],
      iconColor: '#6c757d',
      icon: null
    };
  };

  const showToast = (answer: boolean) => {
    const isCorrect = answer === correctAnswer;
    Toast.show({
      type: isCorrect ? "success" : "error",
      text1: isCorrect ? "Correct! 🎉" : "Not quite... 🤔",
      text2: explanation || (isCorrect ? "Well done!" : "Try again next time!"),
      position: "top",
      visibilityTime: 3000,
      autoHide: true,
      topOffset: 60,
    });
  };

  const handlePress = (answer: boolean) => {
    if (!isAnswered) {
      onAnswer(answer);
      showToast(answer);
    }
  };

  const renderButton = (answer: boolean, label: string, iconName: string) => {
    const { style, textStyle, iconColor, icon } = getAnswerStyles(answer);
    
    return (
      <TouchableOpacity
        style={style}
        onPress={() => handlePress(answer)}
        disabled={isAnswered}
        accessibilityLabel={label}
        accessibilityHint={`Select ${label.toLowerCase()} as your answer`}
      >
        <View style={styles.buttonContent}>
          <Ionicons name={iconName as any} size={24} color={iconColor} />
          <Text style={textStyle}>{label}</Text>
          {icon}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.answersContainer}>
      {renderButton(true, 'True', 'checkmark-outline')}
      {renderButton(false, 'False', 'close-outline')}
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