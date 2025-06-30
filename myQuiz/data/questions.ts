export interface Question {
  id: string;
  question: string;
  correctAnswer: boolean;
  explanation?: string;
  category?: string;
}

export const SAMPLE_QUESTIONS: Question[] = [
  {
    id: "q1",
    question: "The Great Wall of China is visible from space with the naked eye.",
    correctAnswer: false,
    explanation: "This is a common myth. The Great Wall is not visible from space without aid.",
    category: "Geography"
  },
  {
    id: "q2",
    question: "Lightning never strikes the same place twice.",
    correctAnswer: false,
    explanation: "Lightning can and often does strike the same place multiple times.",
    category: "Science"
  },
  {
    id: "q3",
    question: "A group of flamingos is called a 'flamboyance'.",
    correctAnswer: true,
    explanation: "A group of flamingos is indeed called a flamboyance!",
    category: "Animals"
  },
  {
    id: "q4",
    question: "Bananas are berries, but strawberries are not.",
    correctAnswer: true,
    explanation: "Botanically speaking, bananas are berries while strawberries are not true berries.",
    category: "Science"
  },
  {
    id: "q5",
    question: "The human brain uses about 20% of the body's total energy.",
    correctAnswer: true,
    explanation: "Despite being only 2% of body weight, the brain uses about 20% of our energy.",
    category: "Science"
  }
];

// Helper function to get questions by category
export function getQuestionsByCategory(category: string): Question[] {
  return SAMPLE_QUESTIONS.filter(q => q.category === category);
}

// Enhanced helper function to get random questions with wrapping
export function getRandomQuestions(count: number): Question[] {
  if (count <= 0) return [];
  
  const shuffled = [...SAMPLE_QUESTIONS];
  
  // Fisher-Yates shuffle algorithm for better randomization
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // If we need more questions than available, wrap around
  const result: Question[] = [];
  for (let i = 0; i < count; i++) {
    const question = shuffled[i % shuffled.length];
    // Create a new question object with unique ID to avoid conflicts
    result.push({
      ...question,
      id: `${question.id}_${Math.floor(i / shuffled.length)}`
    });
  }
  
  return result;
}

// Helper function to shuffle existing array of questions
export function shuffleQuestions(questions: Question[]): Question[] {
  const shuffled = [...questions];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

// Helper function to get questions with wrapping for specific category
export function getRandomQuestionsByCategory(category: string, count: number): Question[] {
  const categoryQuestions = getQuestionsByCategory(category);
  
  if (categoryQuestions.length === 0 || count <= 0) return [];
  
  const shuffled = [...categoryQuestions];
  
  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Wrap around if needed
  const result: Question[] = [];
  for (let i = 0; i < count; i++) {
    const question = shuffled[i % shuffled.length];
    result.push({
      ...question,
      id: `${question.id}_${Math.floor(i / shuffled.length)}`
    });
  }
  
  return result;
}