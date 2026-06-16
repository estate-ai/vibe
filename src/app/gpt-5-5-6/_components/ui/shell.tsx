"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FileText, Home, Map, Sparkles, UserRound } from "lucide-react";
import type { ReactNode } from "react";

const navItems = [
  { href: "/gpt-5-5-6", label: "홈", icon: Home },
  { href: "/gpt-5-5-6/onboarding", label: "온보딩", icon: Sparkles },
  { href: "/gpt-5-5-6/map", label: "지도", icon: Map },
  { href: "/gpt-5-5-6/report", label: "리포트", icon: FileText },
  { href: "/gpt-5-5-6/mypage", label: "마이", icon: UserRound },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f6f7f3] text-zinc-950">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link className="flex items-center gap-3" href="/gpt-5-5-6">
            <span className="grid size-9 place-items-center rounded-md bg-zinc-950 text-sm font-bold text-white">
              V
            </span>
            <span>
              <span className="block text-sm font-bold leading-4">Vibe District</span>
              <span className="block text-xs text-zinc-500">상권 추천 워크스페이스</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/gpt-5-5-6"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  className={[
                    "inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors",
                    active
                      ? "bg-zinc-950 text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950",
                  ].join(" ")}
                  href={item.href}
                  key={item.href}
                >
                  <Icon aria-hidden="true" size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            className="inline-flex h-10 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
            href="/gpt-5-5-6/map"
          >
            <BarChart3 aria-hidden="true" size={17} />
            분석 시작
          </Link>
        </div>
      </header>
      {children}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-zinc-200 bg-white md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/gpt-5-5-6" ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              className={[
                "flex h-14 flex-col items-center justify-center gap-1 text-[11px] font-medium",
                active ? "text-zinc-950" : "text-zinc-500",
              ].join(" ")}
              href={item.href}
              key={item.href}
            >
              <Icon aria-hidden="true" size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
