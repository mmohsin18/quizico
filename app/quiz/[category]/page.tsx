// app/quiz/[category]/page.tsx
import { notFound } from "next/navigation";

const allowed = ["technology", "sociology", "history", "international-politics"];

export default function QuizPage({ params }: { params: { category: string } }) {
  const { category } = params;
  if (!allowed.includes(category)) notFound();

  return (
    <div className="min-h-screen bg-quizicoBg p-6">
      <h1 className="text-2xl font-extrabold mb-4 capitalize" style={{ fontFamily: "Fredoka, system-ui, sans-serif" }}>
        {category.replace("-", " ")}
      </h1>

      {/* Placeholder until we integrate real questions */}
      <div className="rounded-2xl bg-white/80 p-4 shadow-sm">
        <p className="font-semibold">Question 1</p>
        <p className="mt-2 text-sm text-neutral-800">
          This is where your Technology / Sociology / History question will go.
        </p>
      </div>
    </div>
  );
}
