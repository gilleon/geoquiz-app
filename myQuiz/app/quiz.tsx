import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';
import { QuizHeader } from '../components/QuizHeader';
import { QuizNavigation } from '../components/QuizNavigation';
import { AnswerButtons } from '../components/AnswerButtons';
import { QuestionDisplay } from '../components/QuestionDisplay';
import { SAMPLE_QUESTIONS, Question, getRandomQuestions } from '../data/questions';
import { quizStyles } from '../styles/quizStyles';
import { colors, spacing } from '../styles/theme';

export default function QuizScreen() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(boolean | null)[]>([]);
  const [score, setScore] = useState(0);
  
  // Initialize randomized questions on component mount
  useEffect(() => {
    const randomizedQuestions = getRandomQuestions(SAMPLE_QUESTIONS.length);
    setQuestions(randomizedQuestions);
    setUserAnswers(new Array(randomizedQuestions.length).fill(null));
  }, []);

  // Check if quiz is completed and navigate to completion screen
  useEffect(() => {
    if (questions.length > 0) {
      const answeredCount = userAnswers.filter(answer => answer !== null).length;
      if (answeredCount === questions.length) {
        // Navigate to completion screen with score data
        router.push({
          pathname: '/quiz-complete',
          params: {
            score: score.toString(),
            totalQuestions: questions.length.toString()
          }
        });
      }
    }
  }, [userAnswers, questions.length, score]);

  // Don't render until questions are loaded
  if (questions.length === 0) {
    return null; // or a loading spinner
  }

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const userAnswer = userAnswers[currentQuestionIndex];
  const isAnswered = userAnswer !== null;

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);

    // Calculate score
    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleCheat = () => {
    router.push({
      pathname: '/cheat',
      params: {
        correctAnswer: currentQuestion.correctAnswer.toString(),
        question: currentQuestion.question,
        currentQuestionIndex: currentQuestionIndex.toString()
      }
    });
  };

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <SafeAreaView style={quizStyles.container}>
      <View style={quizStyles.content}>
        {/* Quiz Header Component */}
        <QuizHeader
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          score={score}
          progressPercentage={progressPercentage}
          category={currentQuestion.category}
        />

        {/* Question Display Component */}
        <QuestionDisplay
          question={currentQuestion}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          userAnswer={userAnswer}
          isAnswered={isAnswered}
        />

        {/* Answer Buttons Component */}
        <AnswerButtons
          onAnswer={handleAnswer}
          userAnswer={userAnswer}
          correctAnswer={currentQuestion.correctAnswer}
          isAnswered={isAnswered}
          explanation={currentQuestion.explanation}
        />

        {/* Navigation Component */}
        <QuizNavigation
          onPrevious={goToPrevious}
          onNext={goToNext}
          isFirstQuestion={isFirstQuestion}
          isLastQuestion={isLastQuestion}
        />

        {/* Cheat Button - Only show if question not answered */}
        {!isAnswered && (
          <View style={styles.cheatContainer}>
            <TouchableOpacity 
              style={styles.cheatButton} 
              onPress={handleCheat}
            >
              <Ionicons name="eye-outline" size={16} color="#ff6b35" />
              <Text style={styles.cheatButtonText}>Cheat</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Toast Component */}
      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cheatContainer: {
    alignItems: 'flex-end',
    marginBottom: spacing.sm,
  },
  cheatButton: {
    backgroundColor: colors.cardBackground,
    padding: spacing.sm,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ff6b35',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    flexDirection: 'row',
    alignItems: 'center',
  },
  cheatButtonText: {
    color: '#ff6b35',
    marginLeft: 6,
    fontWeight: 'bold',
    fontSize: 16,
  },
});