// app/onboarding/page.tsx
"use client";

import { useRouter } from "next/navigation";

export default function Onboarding() {
  const router = useRouter();

  const handleStart = () => {
    localStorage.setItem("quizico_onboarded", "true");
    router.push("/home");
  };

  return (
    <div className="flex h-screen flex-col justify-between bg-quizicoBg p-6">
      <div className="mt-8 text-center">
        <h1 className="text-4xl font-extrabold" style={{ fontFamily: "Fredoka, system-ui, sans-serif" }}>
          Quizico 🏆
        </h1>
        <p className="mt-3 text-lg font-semibold">
          Play to gain your knowledge
        </p>
        <p className="mt-2 text-sm text-neutral-700 px-4">
          Small quizzes, infinite learning. Pick a topic, master it question by question.
        </p>

        {/* placeholder collage image */}
        <div className="mt-8 mx-auto h-48 w-full max-w-xs rounded-3xl bg-white/70 shadow-md" />
      </div>

      <button
        onClick={handleStart}
        className="mb-4 w-full rounded-full bg-black py-3 text-lg font-semibold text-white shadow-md active:scale-95"
      >
        Get started
      </button>
    </div>
  );
}
