import React from "react";
import { View, SafeAreaView } from "react-native";
import Toast from "react-native-toast-message";
import { QuizHeader } from "../components/QuizHeader";
import { QuizNavigation } from "../components/QuizNavigation";
import { AnswerButtons } from "../components/AnswerButtons";
import { QuestionDisplay } from "../components/QuestionDisplay";
import { CheatButton } from "../components/CheatButton";
import { useQuiz } from "../hooks/useQuiz";
import { useOrientation } from "../hooks/useOrientation";
import { getLandscapeStyles } from "../styles/quizStyles";

export default function QuizScreen() {
  const {
    questions,
    currentQuestionIndex,
    currentQuestion,
    userAnswer,
    isAnswered,
    score,
    progressPercentage,
    handleAnswer,
    navigate,
    handleCheat,
  } = useQuiz();

  const { isLandscape } = useOrientation();
  const styles = getLandscapeStyles(isLandscape);

  if (questions.length === 0) return null;

  const renderHeader = () => (
    <QuizHeader
      currentQuestionIndex={currentQuestionIndex}
      totalQuestions={questions.length}
      score={score}
      progressPercentage={progressPercentage}
      category={currentQuestion.category}
    />
  );

  const renderQuestion = () => (
    <QuestionDisplay
      question={currentQuestion}
      currentQuestionIndex={currentQuestionIndex}
      totalQuestions={questions.length}
      userAnswer={userAnswer}
      isAnswered={isAnswered}
    />
  );

  const renderAnswers = () => (
    <AnswerButtons
      onAnswer={handleAnswer}
      userAnswer={userAnswer}
      correctAnswer={currentQuestion.correctAnswer}
      isAnswered={isAnswered}
      explanation={currentQuestion.explanation}
    />
  );

  const renderNavigation = () => (
    <QuizNavigation
      onPrevious={() => navigate('prev')}
      onNext={() => navigate('next')}
      isFirstQuestion={currentQuestionIndex === 0}
      isLastQuestion={currentQuestionIndex === questions.length - 1}
    />
  );

  const renderCheat = () => (
    <CheatButton 
      onCheat={handleCheat}
      isVisible={!isAnswered}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {isLandscape ? (
          <>
            <View style={styles.leftColumn}>
              {renderHeader()}
              {renderQuestion()}
            </View>
            <View style={styles.rightColumn}>
              {renderAnswers()}
              {renderNavigation()}
              {renderCheat()}
            </View>
          </>
        ) : (
          <>
            {renderHeader()}
            {renderQuestion()}
            {renderAnswers()}
            {renderNavigation()}
            {renderCheat()}
          </>
        )}
      </View>
      <Toast />
    </SafeAreaView>
  );
}
