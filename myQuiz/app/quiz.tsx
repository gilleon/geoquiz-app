import React, { useState } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { QuizNavigation } from '../components/QuizNavigation';
import { AnswerButtons } from '../components/AnswerButtons';
import { QuestionDisplay } from '../components/QuestionDisplay';
import { SAMPLE_QUESTIONS, Question } from '../data/questions';
import { quizStyles } from '../styles/quizStyles';

export default function QuizScreen() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(boolean | null)[]>(
    new Array(SAMPLE_QUESTIONS.length).fill(null)
  );
  const [score, setScore] = useState(0);
  
  const totalQuestions = SAMPLE_QUESTIONS.length;
  const currentQuestion = SAMPLE_QUESTIONS[currentQuestionIndex];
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
          <Text style={quizStyles.score}>Score: {score}/{totalQuestions}</Text>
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
        />

        {/* Explanation */}
        {isAnswered && currentQuestion.explanation && (
          <View style={quizStyles.explanationContainer}>
            <Text style={quizStyles.explanationTitle}>
              {userAnswer === currentQuestion.correctAnswer ? "Correct! 🎉" : "Not quite... 🤔"}
            </Text>
            <Text style={quizStyles.explanationText}>{currentQuestion.explanation}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}