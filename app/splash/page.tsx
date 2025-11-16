// app/splash/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => {
      const onboarded = localStorage.getItem("quizico_onboarded");
      router.push(onboarded ? "/home" : "/onboarding");
    }, 1200);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-quizicoBg">
      <h1 className="text-5xl momo-trust-display-bold font-extrabold animate-fadeIn" style={{ fontFamily: "Fredoka, system-ui, sans-serif" }}>
        Quizico 🏆
      </h1>
      <p className="mt-3 text-sm text-neutral-700 animate-pulse">
        Loading questions…
      </p>
    </div>
  );
}
