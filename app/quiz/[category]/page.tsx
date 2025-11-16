// app/quiz/[category]/page.tsx
"use client";

import { notFound, useParams } from "next/navigation";
import { useQuiz } from "@/lib/quizEngine";

const allowed = [
  "technology",
  "sociology",
  "history",
  "international-politics",
] as const;

type AllowedCategory = (typeof allowed)[number];

export default function QuizPage() {
  const params = useParams<{ category: AllowedCategory }>();
  const category = params.category;

  if (!allowed.includes(category)) notFound();

  const {
    loading,
    currentQuestion,
    index,
    questions,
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
  } = useQuiz(category);

  if (loading) {
    return (
      <div className="min-h-screen bg-quizicoBg p-6 flex items-center justify-center">
        <p className="text-sm text-neutral-700">Loading quiz…</p>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-quizicoBg p-6">
        <h1 className="text-2xl font-extrabold mb-2 capitalize">
          {category.replace("-", " ")}
        </h1>
        <p>No questions yet in this topic.</p>
      </div>
    );
  }

  const total = questions.length;
  const lockedMessage =
    attemptsLeft <= 0
      ? "You’ve used all attempts. Try again after 24 hours."
      : null;

  return (
    <div className="min-h-screen bg-quizicoBg p-6 flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-extrabold capitalize"
            style={{ fontFamily: "Fredoka, system-ui, sans-serif" }}
          >
            {category.replace("-", " ")}
          </h1>
          <p className="text-xs text-neutral-600">
            Question {index + 1} / {total} (infinite feed ready)
          </p>
        </div>
        <div className="rounded-full bg-white/80 px-3 py-1 text-xs shadow-sm">
          Attempts left: <span className="font-semibold">{attemptsLeft}</span>
        </div>
      </header>

      <main className="flex flex-col gap-3 flex-1">
        <div className="rounded-3xl bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold">{currentQuestion.question}</p>
        </div>

        <div className="flex flex-col gap-2">
          {currentQuestion.options.map((opt, i) => {
            const isSelected = selectedOption === i;
            const isAnswer = i === currentQuestion.answerIndex;
            const hasResult = isCorrect !== null;

            let bg = "bg-white/90";
            let border = "border-transparent";
            let extra = "";

            if (!hasResult) {
              // Before submitting: just highlight selection
              if (isSelected) {
                bg = "bg-neutral-900";
                extra = "text-white";
              }
            } else {
              // After submitting:
              // Always show correct answer in green
              if (isAnswer) {
                bg = "bg-green-100";
                border = "border-green-500";
              }

              // If incorrect, also paint the chosen wrong option red
              if (!isCorrect && isSelected && !isAnswer) {
                bg = "bg-red-100";
                border = "border-red-500";
              }
            }

            return (
              <button
                key={i}
                disabled={isLocked || hasResult} // prevent changing after submit
                onClick={() => handleSelectOption(i)}
                className={`w-full text-left rounded-2xl border px-4 py-3 text-sm shadow-sm transition active:scale-[0.99] ${bg} ${border} ${extra} ${
                  isLocked ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {lockedMessage && (
          <div className="rounded-2xl bg-red-50 px-3 py-2 text-xs text-red-700">
            {lockedMessage}
          </div>
        )}

        {isCorrect === false && !isLocked && (
          <div className="rounded-2xl bg-yellow-50 px-3 py-2 text-xs text-yellow-800">
            Incorrect. Try again!
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <button
            onClick={goPrevious}
            disabled={index === 0}
            className="rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-sm disabled:opacity-40"
          >
            ← Previous
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={useHint}
              disabled={availableHints <= 0}
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-sm disabled:opacity-40"
            >
              Hint ({availableHints} left)
            </button>

            <button
              onClick={submitAnswer}
              disabled={selectedOption === null || isLocked}
              className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white shadow-sm disabled:opacity-40"
            >
              Submit
            </button>
          </div>
        </div>

        {hintsUsed > 0 &&
          currentQuestion.hints &&
          currentQuestion.hints.length > 0 && (
            <div className="rounded-2xl bg-blue-50 px-3 py-2 text-xs text-blue-800 mt-2 space-y-1">
              {currentQuestion.hints
                .slice(0, Math.min(hintsUsed, currentQuestion.hints.length, 2))
                .map((hintText, idx) => (
                  <p key={idx}>
                    <span className="font-semibold">Hint {idx + 1}:</span>{" "}
                    {hintText}
                  </p>
                ))}
            </div>
          )}
      </main>
    </div>
  );
}
