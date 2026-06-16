"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, FileText, User, HelpCircle, LayoutGrid } from "lucide-react";

export default function Gemini14Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    {
      label: "홈",
      href: "/gemini-14",
      icon: LayoutGrid,
      active: pathname === "/gemini-14",
    },
    {
      label: "성향분석",
      href: "/gemini-14/onboarding",
      icon: HelpCircle,
      active: pathname === "/gemini-14/onboarding",
    },
    {
      label: "상권지도",
      href: "/gemini-14/map",
      icon: Compass,
      active: pathname === "/gemini-14/map",
    },
    {
      label: "AI 리포트",
      href: "/gemini-14/report",
      icon: FileText,
      active: pathname.startsWith("/gemini-14/report"),
    },
    {
      label: "개인화",
      href: "/gemini-14/mypage",
      icon: User,
      active: pathname === "/gemini-14/mypage",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Link href="/gemini-14" className="flex items-center gap-2">
                <span className="font-mono text-lg font-bold tracking-widest text-zinc-950">
                  GEMINI<span className="text-indigo-600 font-extrabold">-14</span>
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-medium font-mono uppercase bg-zinc-100 text-zinc-600 tracking-wider">
                  Minimalism
                </span>
              </Link>
            </div>

            {/* Navigation links */}
            <nav className="flex space-x-1 md:space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-wider uppercase transition-colors rounded-none ${
                      item.active
                        ? "text-indigo-600 font-bold border-b-2 border-indigo-600"
                        : "text-zinc-600 hover:text-zinc-950 border-b-2 border-transparent"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Simple User Badge */}
            <div className="flex items-center gap-3">
              <Link
                href="/gemini-14/mypage"
                className="flex items-center gap-2 border border-zinc-200 px-3 py-1.5 hover:bg-zinc-50 cursor-pointer"
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[11px] font-mono font-bold tracking-wider text-zinc-600">
                  USER_TOWER_V14
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Minimal Footer */}
      <footer className="w-full border-t border-zinc-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-mono text-zinc-400">
            © 2026 GEMINI-14 CO. LABS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/gemini-14/onboarding"
              className="text-[11px] font-mono text-zinc-500 hover:text-indigo-600"
            >
              성향테스트 다시하기
            </Link>
            <span className="text-zinc-300">|</span>
            <Link
              href="/gemini-14/map"
              className="text-[11px] font-mono text-zinc-500 hover:text-indigo-600"
            >
              몰입형 지도 탐색
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
