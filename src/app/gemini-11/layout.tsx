"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, FileText, User, HelpCircle } from "lucide-react";
import clsx from "clsx";

export default function Gemini11Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: "/gemini-11/onboarding", label: "성향분석 온보딩", icon: HelpCircle },
    { href: "/gemini-11/map", label: "상권 매핑 지도", icon: Compass },
    { href: "/gemini-11/report", label: "상권 상세/리포트", icon: FileText },
    { href: "/gemini-11/mypage", label: "창업 준비실", icon: User },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-black font-sans flex flex-col antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Minimalist Header */}
      <header className="sticky top-0 z-50 bg-white border-b-2 border-black h-14 flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link href="/gemini-11" className="font-mono font-black text-lg tracking-tighter flex items-center gap-2">
            <span className="bg-black text-white px-2 py-0.5 text-xs font-bold font-mono">G11</span>
            GEMINI-11 <span className="text-blue-600 text-xs font-mono font-bold font-mono">SYSTEM</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "px-4 py-1.5 font-mono text-xs font-bold uppercase transition-colors rounded-none border border-transparent",
                    isActive
                      ? "bg-black text-white"
                      : "text-neutral-600 hover:text-black hover:border-black"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-mono text-xs font-bold border-2 border-black px-2.5 py-1 bg-neutral-50">
            <div className="w-2.5 h-2.5 bg-blue-600 animate-pulse" />
            <span>SESSION_ACTIVE</span>
          </div>
          <Link
            href="/"
            className="font-mono text-xs font-bold border-2 border-black px-2.5 py-1 hover:bg-black hover:text-white transition-colors"
          >
            EXIT_PORTAL
          </Link>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Bottom Minimalist Status Bar */}
      <footer className="bg-white border-t-2 border-black h-8 flex items-center justify-between px-6 font-mono text-[10px] text-neutral-500 shrink-0">
        <div>SYSTEM STATUS: 200 OK // RECHARTS V3 // NEXTJS APP ROUTER</div>
        <div className="flex items-center gap-4">
          <span>MINIMALIST_THEME: ACTIVE</span>
          <span>GRADIENT_SUPPRESS: TRUE</span>
          <span>SHARP_EDGES: TRUE</span>
        </div>
      </footer>
    </div>
  );
}
