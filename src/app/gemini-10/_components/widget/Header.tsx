"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, FileText, User, Compass, HelpCircle } from "lucide-react";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: "/gemini-10/main", label: "INDEX", icon: Compass },
    { href: "/gemini-10/onboarding", label: "ONBOARDING", icon: HelpCircle },
    { href: "/gemini-10/map", label: "MAP SEARCH", icon: Map },
    { href: "/gemini-10/report", label: "AI REPORT", icon: FileText },
    { href: "/gemini-10/mypage", label: "MY WORKSPACE", icon: User },
  ];

  return (
    <header className="w-full bg-white border-b-2 border-zinc-950 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* LOGO */}
        <Link 
          href="/gemini-10/main" 
          className="flex items-center gap-2 group border border-zinc-950 px-3 py-1 bg-zinc-950 text-white font-mono text-sm tracking-widest hover:bg-blue-600 hover:border-blue-600 transition-colors rounded-none"
        >
          <span>GEMINI</span>
          <span className="bg-white text-zinc-950 font-bold px-1 group-hover:text-blue-600 transition-colors">10</span>
        </Link>

        {/* NAVIGATION */}
        <nav className="flex items-center h-full">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-4 h-16 border-r border-zinc-200 text-xs font-mono tracking-wider transition-colors last:border-r-0 hover:bg-zinc-150 rounded-none ${
                  isActive
                    ? "bg-zinc-950 text-white border-b-2 border-b-blue-600"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-blue-500" : "text-zinc-400"}`} />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
