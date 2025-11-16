// app/layout.tsx
import type { Metadata } from "next";
import "../globals.css";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { BottomNav } from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  title: "Quizico",
  description: "Quizico – topic-based daily quizzes.",
  manifest: "/manifest.json",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-quizicoBg p-6 pb-28">
      <ScreenHeader title="Quizico" subtitle="Play to gain your knowledge" />
      <div className="h-0.5 mb-2 bg-black/40"/>
      {children}
      <BottomNav />
    </div>
  );
}
