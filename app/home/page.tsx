// app/home/page.tsx
import Link from "next/link";

const topics = [
  { slug: "technology", label: "Technology" },
  { slug: "sociology", label: "Sociology" },
  { slug: "history", label: "History" },
  { slug: "international-politics", label: "International Politics" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-quizicoBg p-6">
      <h1 className="text-3xl font-extrabold mb-4" style={{ fontFamily: "Fredoka, system-ui, sans-serif" }}>
        Choose a topic
      </h1>

      <div className="space-y-3">
        {topics.map((t, i) => (
          <Link key={t.slug} href={`/quiz/${t.slug}`}>
            <div className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3 shadow-sm">
              <span className="font-semibold">{t.label}</span>
              <span className="text-xs text-neutral-500">Start →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
