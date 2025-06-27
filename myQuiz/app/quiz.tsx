import React, { useState, useEffect } from 'react';
import { View, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { QuizHeader } from '../components/QuizHeader';
import { QuizNavigation } from '../components/QuizNavigation';
import { AnswerButtons } from '../components/AnswerButtons';
import { QuestionDisplay } from '../components/QuestionDisplay';
import { QuizExplanation } from '../components/QuizExplanation';
import { SAMPLE_QUESTIONS, Question, getRandomQuestions } from '../data/questions';
import { quizStyles } from '../styles/quizStyles';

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

        {/* Explanation Component */}
        <QuizExplanation
          explanation={currentQuestion.explanation || ""}
          isCorrect={userAnswer === currentQuestion.correctAnswer}
          isVisible={isAnswered && !!currentQuestion.explanation}
        />
      </View>

      {/* Toast Component */}
      <Toast />
    </SafeAreaView>
  );
}