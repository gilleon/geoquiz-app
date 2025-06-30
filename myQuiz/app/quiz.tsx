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

  if (isLandscape) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.leftColumn}>
            <QuizHeader
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={questions.length}
              score={score}
              progressPercentage={progressPercentage}
              category={currentQuestion.category}
            />

            <QuestionDisplay
              question={currentQuestion}
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={questions.length}
              userAnswer={userAnswer}
              isAnswered={isAnswered}
            />
          </View>

          <View style={styles.rightColumn}>
            <AnswerButtons
              onAnswer={handleAnswer}
              userAnswer={userAnswer}
              correctAnswer={currentQuestion.correctAnswer}
              isAnswered={isAnswered}
              explanation={currentQuestion.explanation}
            />

            <QuizNavigation
              onPrevious={() => navigate('prev')}
              onNext={() => navigate('next')}
              isFirstQuestion={currentQuestionIndex === 0}
              isLastQuestion={currentQuestionIndex === questions.length - 1}
            />

            <CheatButton 
              onCheat={handleCheat}
              isVisible={!isAnswered}
            />
          </View>
        </View>
        <Toast />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <QuizHeader
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          score={score}
          progressPercentage={progressPercentage}
          category={currentQuestion.category}
        />

        <QuestionDisplay
          question={currentQuestion}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          userAnswer={userAnswer}
          isAnswered={isAnswered}
        />

        <AnswerButtons
          onAnswer={handleAnswer}
          userAnswer={userAnswer}
          correctAnswer={currentQuestion.correctAnswer}
          isAnswered={isAnswered}
          explanation={currentQuestion.explanation}
        />

        <QuizNavigation
          onPrevious={() => navigate('prev')}
          onNext={() => navigate('next')}
          isFirstQuestion={currentQuestionIndex === 0}
          isLastQuestion={currentQuestionIndex === questions.length - 1}
        />

        <CheatButton 
          onCheat={handleCheat}
          isVisible={!isAnswered}
        />
      </View>
      <Toast />
    </SafeAreaView>
  );
}
