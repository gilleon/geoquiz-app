export interface QuizBank {
  id: string;
  title: string;
  description: string;
  emoji: string;
  href: string;
}

export const QUIZ_BANKS: QuizBank[] = [
  {
    id: "general-knowledge",
    title: "General Knowledge Quiz",
    description: "Test your knowledge with true/false questions!",
    emoji: "🧠",
    href: "/quiz",
  },
];