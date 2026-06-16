"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, FileSpreadsheet, User2, MessageCircleQuestion, LayoutDashboard } from "lucide-react";

export default function Gemini15Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    {
      label: "홈",
      href: "/gemini-15",
      icon: LayoutDashboard,
      active: pathname === "/gemini-15",
    },
    {
      label: "성향분석",
      href: "/gemini-15/onboarding",
      icon: MessageCircleQuestion,
      active: pathname === "/gemini-15/onboarding",
    },
    {
      label: "상권지도",
      href: "/gemini-15/map",
      icon: Map,
      active: pathname === "/gemini-15/map",
    },
    {
      label: "AI 리포트",
      href: "/gemini-15/report",
      icon: FileSpreadsheet,
      active: pathname.startsWith("/gemini-15/report"),
    },
    {
      label: "마이페이지",
      href: "/gemini-15/mypage",
      icon: User2,
      active: pathname === "/gemini-15/mypage",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans text-zinc-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Link href="/gemini-15" className="flex items-center gap-1.5 hover:opacity-90">
                <span className="font-bold text-lg text-zinc-900">
                  Gemini <span className="text-blue-600">15</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-medium bg-blue-50 text-blue-700 rounded-full">
                  Minimal
                </span>
              </Link>
            </div>

            {/* Navigation links */}
            <nav className="flex space-x-1 sm:space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium transition-all duration-150 rounded-lg ${
                      item.active
                        ? "bg-blue-50 text-blue-600 font-bold"
                        : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/60"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Active User Tower Badge */}
            <div className="flex items-center">
              <Link
                href="/gemini-15/mypage"
                className="flex items-center gap-2 border border-zinc-200 rounded-full px-3.5 py-1.5 hover:bg-zinc-50 transition-colors text-xs text-zinc-600 font-medium"
              >
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span>User Profile</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Contents */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Modern Simple Footer */}
      <footer className="w-full border-t border-zinc-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 Gemini 15. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/gemini-15/onboarding" className="hover:text-blue-600 transition-colors">
              성향 분석
            </Link>
            <span className="text-zinc-300">|</span>
            <Link href="/gemini-15/map" className="hover:text-blue-600 transition-colors">
              상권 지도
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
