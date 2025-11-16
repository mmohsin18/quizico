// lib/quizEngine.ts
import { useEffect, useState } from "react";
import { getQuestionsByCategory, QuizQuestion } from "./questions";

const ATTEMPTS_PER_DAY = 3;
const ATTEMPT_WINDOW_MS = 24 * 60 * 60 * 1000;

type Category = QuizQuestion["category"];

type AttemptsMap = {
  [questionId: string]: {
    attemptsLeft: number;
    lastAttemptAt: number; // timestamp
  };
};

type HintsMap = {
  [questionId: string]: number; // hints used
};

function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJSON<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function useQuiz(category: Category) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState<AttemptsMap>({});
  const [hints, setHints] = useState<HintsMap>({});
  const [loading, setLoading] = useState(true);

  // load questions + state
  useEffect(() => {
    const qs = getQuestionsByCategory(category);
    setQuestions(qs);

    const progressKey = `quizico_progress_${category}`;
    const attemptsKey = `quizico_attempts_${category}`;
    const hintsKey = `quizico_hints_${category}`;

    const savedIndex = loadJSON<number | null>(progressKey, null);
    const savedAttempts = loadJSON<AttemptsMap>(attemptsKey, {});
    const savedHints = loadJSON<HintsMap>(hintsKey, {});

    setIndex(savedIndex !== null ? savedIndex : 0);
    setAttempts(savedAttempts);
    setHints(savedHints);
    setLoading(false);
  }, [category]);

  const currentQuestion = questions[index];

  const attemptsKey = `quizico_attempts_${category}`;
  const hintsKey = `quizico_hints_${category}`;
  const progressKey = `quizico_progress_${category}`;

  // check / refresh attempts for current question
  function getAttemptsForCurrent() {
    if (!currentQuestion)
      return { attemptsLeft: ATTEMPTS_PER_DAY, isLocked: false };

    const existing = attempts[currentQuestion.id];
    const now = Date.now();

    if (!existing) {
      return { attemptsLeft: ATTEMPTS_PER_DAY, isLocked: false };
    }

    const diff = now - existing.lastAttemptAt;
    if (diff > ATTEMPT_WINDOW_MS) {
      // reset attempts after 24h
      const updated: AttemptsMap = {
        ...attempts,
        [currentQuestion.id]: {
          attemptsLeft: ATTEMPTS_PER_DAY,
          lastAttemptAt: now,
        },
      };
      setAttempts(updated);
      saveJSON(attemptsKey, updated);
      return { attemptsLeft: ATTEMPTS_PER_DAY, isLocked: false };
    }

    return {
      attemptsLeft: existing.attemptsLeft,
      isLocked: existing.attemptsLeft <= 0,
    };
  }

  const { attemptsLeft, isLocked } = getAttemptsForCurrent();

  function handleSelectOption(optionIndex: number) {
    if (isLocked || !currentQuestion) return;
    setSelectedOption(optionIndex);
  }

  function submitAnswer() {
    if (selectedOption === null || !currentQuestion) return;
    if (isLocked) return;

    const correct = selectedOption === currentQuestion.answerIndex;
    const now = Date.now();

    if (correct) {
      setIsCorrect(true);

      // update progress (advance)
      const nextIndex = Math.min(index + 1, questions.length - 1);
      setIndex(nextIndex);
      saveJSON(progressKey, nextIndex);

      // You could update leaderboard here (later via Convex)

      // reset selection for next question
      setSelectedOption(null);
      setTimeout(() => setIsCorrect(null), 500);
    } else {
      // wrong answer
      const prev = attempts[currentQuestion.id] || {
        attemptsLeft: ATTEMPTS_PER_DAY,
        lastAttemptAt: now,
      };

      const updated: AttemptsMap = {
        ...attempts,
        [currentQuestion.id]: {
          attemptsLeft: Math.max(prev.attemptsLeft - 1, 0),
          lastAttemptAt: now,
        },
      };

      setAttempts(updated);
      saveJSON(attemptsKey, updated);
      setIsCorrect(false);
    }
  }

  function goPrevious() {
    if (index === 0) return;
    setIndex((prev) => prev - 1);
    saveJSON(progressKey, index - 1);
    setSelectedOption(null);
    setIsCorrect(null);
  }

  function useHint() {
    if (!currentQuestion) return;

    const totalHintsForQuestion = Math.min(
      currentQuestion.hints?.length ?? 0,
      2 // global cap: 2 hints per question
    );

    if (totalHintsForQuestion === 0) return;

    const used = hints[currentQuestion.id] || 0;
    if (used >= totalHintsForQuestion) return;

    const updated: HintsMap = {
      ...hints,
      [currentQuestion.id]: used + 1,
    };
    setHints(updated);
    saveJSON(hintsKey, updated);
  }

  const hintsUsed = currentQuestion ? hints[currentQuestion.id] || 0 : 0;
  const maxHintsForQuestion = currentQuestion
    ? Math.min(currentQuestion.hints?.length ?? 0, 2)
    : 0;

  const availableHints = Math.max(maxHintsForQuestion - hintsUsed, 0);

  return {
    loading,
    questions,
    index,
    currentQuestion,
    selectedOption,
    isCorrect,
    attemptsLeft,
    isLocked,
    hintsUsed,
    availableHints,
    handleSelectOption,
    submitAnswer,
    goPrevious,
    useHint,
  };
}
