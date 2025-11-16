// lib/questions.ts
export type QuizQuestion = {
  id: string;
  category: "technology" | "sociology" | "history" | "international-politics";
  question: string;
  options: string[]; // length = 4
  answerIndex: number;
  createdAt: number; // used to sort oldest → newest
  hints: string[];   // up to 2 hints
};

export const questions: QuizQuestion[] = [
  {
    id: "tech-1",
    category: "technology",
    question: "What does HTTP stand for?",
    options: [
      "HyperText Transfer Protocol",
      "HighText Transfer Process",
      "Hyperlink Text Transport Program",
      "Home Transfer Text Protocol",
    ],
    answerIndex: 0,
    createdAt: 1,
    hints: [
      "It’s the foundation of data communication for the World Wide Web.",
      "The first word is 'HyperText'.",
    ],
  },
  {
    id: "tech-2",
    category: "technology",
    question: "Which company developed the Android operating system?",
    options: ["Apple", "Microsoft", "Google", "IBM"],
    answerIndex: 2,
    createdAt: 2,
    hints: [
      "It’s also behind the Chrome browser.",
      "Their parent company is Alphabet.",
    ],
  },
  // Add sociology, history, international-politics questions the same way…
];

export function getQuestionsByCategory(category: QuizQuestion["category"]) {
  return questions
    .filter((q) => q.category === category)
    .sort((a, b) => a.createdAt - b.createdAt); // oldest → newest
}
