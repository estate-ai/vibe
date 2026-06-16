"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, MapPinIcon, FileTextIcon, UserIcon, SparklesIcon } from "./_components/ui/icons";

export default function GeminiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { href: "/gemini-2/main", label: "피드 & 트렌드", icon: HomeIcon },
    { href: "/gemini-2/onboarding", label: "창업성향 분석", icon: SparklesIcon },
    { href: "/gemini-2/map", label: "상권 찾기 지도", icon: MapPinIcon },
    { href: "/gemini-2/report", label: "분석 리포트", icon: FileTextIcon },
    { href: "/gemini-2/mypage", label: "마이페이지", icon: UserIcon },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans antialiased text-zinc-900">
      {/* 글로벌 네비게이션 바 (GNB) */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/gemini-2/main"
              className="flex items-center gap-2 text-base font-extrabold tracking-tight text-zinc-950"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-md">
                <SparklesIcon size={16} />
              </div>
              <span className="font-extrabold">VibeCommercial</span>
              <span className="text-[10px] font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-md">gemini-2</span>
            </Link>
          </div>

          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                  }`}
                >
                  <Icon size={14} className={isActive ? "text-white" : "text-zinc-500"} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* 메인 콘텐츠 영역 */}
      <main className="flex-1 flex flex-col mx-auto w-full max-w-7xl px-6 py-8">
        {children}
      </main>

      {/* 서비스 푸터 */}
      <footer className="border-t border-zinc-200 bg-white py-6 mt-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 font-medium">
          <div>
            <span>© 2026 VibeCommercial (gemini-2). All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-zinc-600">
              루트 페이지로 돌아가기
            </Link>
            <span className="text-zinc-300">|</span>
            <span className="text-zinc-400">Powered by Next.js & Recharts</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
