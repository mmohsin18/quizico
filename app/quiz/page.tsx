import Link from "next/link";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { BottomNav } from "@/components/layout/BottomNav";

const topics = [
  { slug: "technology", label: "Technology" },
  { slug: "sociology", label: "Sociology" },
  { slug: "history", label: "History" },
  { slug: "international-politics", label: "International Politics" },
];

export default function QuizIndexPage() {
  return (
    <div className="min-h-screen bg-quizicoBg p-6 pb-28">
      <ScreenHeader
        title="Quiz"
        subtitle="Pick a topic and continue your streak"
      />

      <div className="space-y-3 mt-2">
        {topics.map((t) => (
          <Link key={t.slug} href={`/quiz/${t.slug}`}>
            <div className="flex items-center justify-between rounded-2xl bg-white/90 px-4 py-3 shadow-sm">
              <div>
                <p className="text-sm font-semibold">{t.label}</p>
                <p className="text-[11px] text-neutral-500">
                  Infinite questions • Oldest to newest
                </p>
              </div>
              <span className="text-[11px] text-neutral-500">
                Continue →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
