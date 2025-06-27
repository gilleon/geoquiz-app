import React, { useState } from 'react';
import { View, SafeAreaView } from 'react-native';
import { QuizHeader } from '../components/QuizHeader';
import { QuizNavigation } from '../components/QuizNavigation';
import { AnswerButtons } from '../components/AnswerButtons';
import { QuestionDisplay } from '../components/QuestionDisplay';
import { QuizExplanation } from '../components/QuizExplanation';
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
        {/* Quiz Header Component */}
        <QuizHeader
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          score={score}
          progressPercentage={progressPercentage}
          category={currentQuestion.category}
        />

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

        {/* Explanation Component */}
        <QuizExplanation
          explanation={currentQuestion.explanation || ''}
          isCorrect={userAnswer === currentQuestion.correctAnswer}
          isVisible={isAnswered && !!currentQuestion.explanation}
        />
      </View>
    </SafeAreaView>
  );
}