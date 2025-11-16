import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { BottomNav } from "@/components/layout/BottomNav";

export default function SurveyPage() {
  return (
    <div className="">
      <div className="mt-4 rounded-3xl bg-white/90 p-4 text-sm text-neutral-700 shadow-sm">
        This is where your daily or post-quiz surveys will live.
        <br />
        You can add:
        <ul className="mt-2 list-disc pl-4 text-xs">
          <li>“How hard was today’s quiz?”</li>
          <li>“Which topic should we add next?”</li>
          <li>“Rate your experience in Quizico.”</li>
        </ul>
      </div>
    </div>
  );
}
