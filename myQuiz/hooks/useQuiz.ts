import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { SAMPLE_QUESTIONS, Question, getRandomQuestions } from '../data/questions';

export function useQuiz() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(boolean | null)[]>([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const randomizedQuestions = getRandomQuestions(SAMPLE_QUESTIONS.length);
    setQuestions(randomizedQuestions);
    setUserAnswers(new Array(randomizedQuestions.length).fill(null));
  }, []);

  useEffect(() => {
    const answeredCount = userAnswers.filter(answer => answer !== null).length;
    if (questions.length > 0 && answeredCount === questions.length) {
      setTimeout(() => {
        router.push({
          pathname: "/quiz-complete",
          params: { score: score.toString(), totalQuestions: questions.length.toString() }
        });
      }, 1500);
    }
  }, [userAnswers, questions.length, score]);

  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
  const userAnswer = userAnswers[currentQuestionIndex];
  const isAnswered = userAnswer !== null;

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);

    if (answer === currentQuestion.correctAnswer) setScore(score + 1);
    
    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => setCurrentQuestionIndex(currentQuestionIndex + 1), 2000);
    }
  };

  const navigate = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else if (direction === 'next' && currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleCheat = () => {
    router.push({
      pathname: "/cheat",
      params: {
        correctAnswer: currentQuestion.correctAnswer.toString(),
        question: currentQuestion.question,
        currentQuestionIndex: currentQuestionIndex.toString(),
      },
    });
  };

  return {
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
  };
}