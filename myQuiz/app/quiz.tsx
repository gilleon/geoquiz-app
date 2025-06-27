import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import { QuizNavigation } from '../components/QuizNavigation';
import { SAMPLE_QUESTIONS, Question } from '../data/questions';
import { quizStyles } from '../styles/quizStyles';

export default function QuizScreen() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  const totalQuestions = SAMPLE_QUESTIONS.length;
  const currentQuestion = SAMPLE_QUESTIONS[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;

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

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <SafeAreaView style={quizStyles.container}>
      <View style={quizStyles.content}>
        {/* Header Section */}
        <View style={quizStyles.header}>
          <Text style={quizStyles.questionCounter}>
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </Text>
          <Text style={quizStyles.score}>Score: 0/{totalQuestions}</Text>
        </View>

        {/* Progress Bar */}
        <View style={quizStyles.progressBar}>
          <View style={[quizStyles.progressFill, { width: `${progressPercentage}%` }]} />
        </View>

        {/* Category Badge */}
        {currentQuestion.category && (
          <View style={quizStyles.categoryContainer}>
            <Text style={quizStyles.categoryText}>{currentQuestion.category}</Text>
          </View>
        )}

        {/* Navigation Component */}
        <QuizNavigation
          onPrevious={goToPrevious}
          onNext={goToNext}
          isFirstQuestion={isFirstQuestion}
          isLastQuestion={isLastQuestion}
        />

        {/* Question Section */}
        <View style={quizStyles.questionContainer}>
          <Text style={quizStyles.questionText}>
            {currentQuestion.question}
          </Text>
        </View>

        {/* Answer Buttons */}
        <View style={quizStyles.answersContainer}>
          <TouchableOpacity style={quizStyles.answerButton}>
            <Text style={quizStyles.answerText}>✓ True</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={quizStyles.answerButton}>
            <Text style={quizStyles.answerText}>✗ False</Text>
          </TouchableOpacity>
        </View>

        {/* Explanation Placeholder */}
        {currentQuestion.explanation && (
          <View style={quizStyles.explanationContainer}>
            <Text style={quizStyles.explanationTitle}>Did you know?</Text>
            <Text style={quizStyles.explanationText}>{currentQuestion.explanation}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}