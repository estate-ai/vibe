"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GeminiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "홈", href: "/gemini-1" },
    { name: "성향 분석 온보딩", href: "/gemini-1/onboarding" },
    { name: "지도 분석", href: "/gemini-1/map" },
    { name: "AI 리포트 빌더", href: "/gemini-1/report" },
    { name: "마이페이지", href: "/gemini-1/mypage" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50/50 font-sans antialiased text-zinc-900">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/gemini-1" className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-blue-600">VIBE</span>
              <span className="text-sm font-semibold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md">상권분석</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-sm px-4 py-2 rounded-lg font-medium transition-all ${
                      isActive
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/70"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/gemini-1/onboarding"
              className="hidden sm:inline-flex text-xs font-semibold bg-zinc-900 text-white px-3.5 py-2 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
            >
              성향 분석 시작
            </Link>
            <Link
              href="/gemini-1/map"
              className="text-xs font-semibold border border-zinc-200 text-zinc-700 px-3.5 py-2 rounded-lg hover:bg-zinc-50 transition-colors bg-white"
            >
              지도 바로가기
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Simple Premium Footer */}
      <footer className="bg-white border-t border-zinc-100 py-8 text-center text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-semibold text-zinc-500 mb-1">VIBE Commercial District Recommendation Platform</p>
          <p>© 2026 VIBE Design Lab. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
