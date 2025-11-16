// components/layout/BottomNav.tsx
"use client";

import { AudioWaveform, ChartColumnBig, House, Shapes } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/home", label: "Home", icon: <House /> },
  { href: "/survey", label: "Survey", icon: <AudioWaveform />},
  { href: "/quiz", label: "Quiz", icon: <Shapes /> },
  { href: "/leaderboard", label: "Leaders", icon: <ChartColumnBig /> },
];

export function BottomNav() {
  const pathname = usePathname();

  const isRouteActive = (href: string) => {
    if (href === "/home")
      return pathname === "/" || pathname.startsWith("/home");
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <nav className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2">
      {/* Outer white pill, like the inspiration UI */}
      <div className="flex items-center gap-2 rounded-full bg-white px-2 py-1 shadow-xl">
        {/* Main nav group */}
        <div className="flex items-center gap-1 rounded-full bg-white px-1 py-1">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);

            // Active tab = long black pill with icon + label
            if (active) {
              return (
                <Link key={item.href} href={item.href} className="flex">
                  <button className="flex items-center gap-1 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white shadow-sm">
                    <span className="text-base leading-none">{item.icon}</span>
                    <span className="leading-none">{item.label}</span>
                  </button>
                </Link>
              );
            }

            // Inactive tab = small circular icon-only button
            return (
              <Link key={item.href} href={item.href} className="flex">
                <button className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-neutral-600 transition hover:bg-neutral-100 active:scale-95">
                  <span className="leading-none">{item.icon}</span>
                </button>
              </Link>
            );
          })}
        </div>

        {/* Avatar / profile bubble, right side of the pill */}
        <Link href="/profile" className=" hidden">
          <button className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 shadow-sm">
            {/* Replace src with user avatar when you have auth */}
            <img
              src="/avatar-placeholder.png"
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </button>
        </Link>
      </div>
    </nav>
  );
}
