import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { BottomNav } from "@/components/layout/BottomNav";

const mockLeaders = [
  { name: "You", score: 420, me: true },
  { name: "Ayesha", score: 390 },
  { name: "Rahim", score: 365 },
  { name: "Sadia", score: 340 },
];

export default function LeaderboardPage() {
  return (
    <div>
      <ScreenHeader
        title="Leaderboard"
        subtitle="Climb up by answering correctly"
      />

      <section className="mt-2 space-y-2">
        {mockLeaders.map((u, idx) => (
          <div
            key={u.name}
            className={`flex items-center justify-between rounded-2xl bg-white/90 px-4 py-3 text-sm shadow-sm ${
              u.me ? "border border-black" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-neutral-500">
                #{idx + 1}
              </span>
              <span className="font-semibold">
                {u.name} {u.me && <span className="text-[10px] text-neutral-500">(You)</span>}
              </span>
            </div>
            <span className="text-xs font-semibold text-neutral-700">
              {u.score} pts
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
