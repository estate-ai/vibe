"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Map, FileText, User, HelpCircle } from "lucide-react";
import { cn } from "../ui/card";

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "트렌드 & 가이드", href: "/gemini-8/main", icon: Compass },
    { name: "창업 성향 테스트", href: "/gemini-8/onboarding", icon: HelpCircle },
    { name: "상권 매칭 지도", href: "/gemini-8/map", icon: Map },
    { name: "AI 분석 리포트", href: "/gemini-8/report", icon: FileText },
    { name: "마이 오피스", href: "/gemini-8/mypage", icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link href="/gemini-8/main" className="flex items-center gap-2">
            <span className="bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-black px-2 py-1 rounded">G8</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Vibe-Commercial</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
          >
            ← 메인 포털
          </Link>
        </div>
      </div>
    </header>
  );
}
