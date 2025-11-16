// components/layout/ScreenHeader.tsx
import type { ReactNode } from "react";

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode; // e.g. profile avatar, settings icon
};

export function ScreenHeader({ title, subtitle, rightSlot }: ScreenHeaderProps) {
  return (
    <header className="mb-4 mt-2 flex items-center justify-between">
      <div>
        <h1
          className="text-2xl momo-trust-display-bold"
          style={{ fontFamily: "Fredoka, system-ui, sans-serif" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-xs momo-trust-display-regular text-neutral-600">{subtitle}</p>
        )}
      </div>

      {rightSlot && (
        <div className="flex items-center gap-2">
          {rightSlot}
        </div>
      )}
    </header>
  );
}
