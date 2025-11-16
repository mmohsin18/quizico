// components/topics/TopicCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

export type TopicCardProps = {
  /** Route to go to, e.g. /quiz/technology */
  href: string;
  /** Big title inside the card (Technology, Sociology, History, etc.) */
  name: string;
  /** Small pill label at the top (Tech, Social, History…) */
  tag?: string;
  /** Short one-liner under the title */
  description?: string;
  /** Background color of the card (#FF4B40 style) */
  color: string;
  /** Collage / photo image */
  imageUrl: string;
};

export function TopicCard({
  href,
  name,
  tag,
  description,
  color,
  imageUrl,
}: TopicCardProps) {
  return (
    <Link href={href} className="block active:scale-[0.99] transition">
      <article
        className="relative h-68 w-56 overflow-hidden rounded-[28px] p-4 shadow-md"
        style={{ backgroundColor: color }}
      >
        {/* Top row: tag pill + heart */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-white">
            {tag ?? "Quiz"}
          </span>

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[15px] shadow-sm"
          >
            ❤️
          </button>
        </div>

        {/* Text content */}
        <div className="mt-4 max-w-[65%] text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">
          <h2 className="text-xl font-extrabold leading-snug">{name}</h2>
          {description && (
            <p className="mt-2 text-[11px] leading-snug text-white/90">
              {description}
            </p>
          )}
        </div>

        {/* Decorative gradient blob on the right */}
        <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

        {/* Collage image bottom-left, overlapping like the inspiration */}
        <div className="pointer-events-none absolute -bottom-4 -left-2 h-32 w-32 rotate-[-4deg] overflow-hidden rounded-3xl">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
      </article>
    </Link>
  );
}
