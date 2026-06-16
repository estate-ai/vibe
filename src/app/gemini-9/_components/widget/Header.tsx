"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Compass, User, Award, LayoutDashboard } from "lucide-react";
import { UserTower, userTowers } from "../fixture/onboarding";

export default function Header() {
  const pathname = usePathname();
  const [userTower, setUserTower] = useState<UserTower | null>(null);

  useEffect(() => {
    // Read from localStorage on mount and when storage changes
    const checkUserTower = () => {
      const saved = localStorage.getItem("g9_user_tower");
      if (saved && userTowers[saved]) {
        setUserTower(userTowers[saved]);
      } else {
        setUserTower(null);
      }
    };

    checkUserTower();
    window.addEventListener("storage", checkUserTower);
    // Add custom event listener for internal state updates
    window.addEventListener("g9_user_tower_updated", checkUserTower);

    return () => {
      window.removeEventListener("storage", checkUserTower);
      window.removeEventListener("g9_user_tower_updated", checkUserTower);
    };
  }, []);

  const navItems = [
    { name: "메인 홈", href: "/gemini-9/main", icon: LayoutDashboard },
    { name: "성향 분석", href: "/gemini-9/onboarding", icon: Award },
    { name: "상권 검색 지도", href: "/gemini-9/map", icon: Compass },
    { name: "마이페이지", href: "/gemini-9/mypage", icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/gemini-9/main" className="flex items-center gap-2 font-bold text-zinc-900 text-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-extrabold tracking-tighter">
              G9
            </span>
            <span className="tracking-tight text-zinc-950 font-extrabold">VIBE 상권분석</span>
            <span className="hidden sm:inline-block text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
              Gemini 9
            </span>
          </Link>
        </div>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all ${
                  isActive
                    ? "bg-zinc-100 text-zinc-900 font-semibold"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? "text-indigo-600" : "text-zinc-400"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Status / Badge */}
        <div className="flex items-center gap-3">
          {userTower ? (
            <div className="flex items-center gap-2">
              <span className={`hidden lg:inline-block text-xs font-medium px-2.5 py-1 rounded-full border ${userTower.badgeColor} ${userTower.borderColor}`}>
                {userTower.title}
              </span>
              <Link
                href="/gemini-9/mypage"
                className="flex items-center justify-center h-8 w-8 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600 hover:bg-indigo-100 transition-colors"
                title="마이페이지 이동"
              >
                <User className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <Link
              href="/gemini-9/onboarding"
              className="inline-flex h-9 items-center justify-center rounded-full bg-zinc-900 px-4 text-xs font-semibold text-white shadow hover:bg-zinc-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              성향 분석 시작
            </Link>
          )}

          {/* Mobile navigation fallback menu icon (just simple links representation) */}
          <div className="flex md:hidden items-center gap-1">
            <Link
              href="/gemini-9/map"
              className="p-2 text-zinc-500 hover:text-zinc-900 rounded-lg hover:bg-zinc-100"
              title="지도"
            >
              <Compass className="h-5 w-5" />
            </Link>
            <Link
              href="/gemini-9/mypage"
              className="p-2 text-zinc-500 hover:text-zinc-900 rounded-lg hover:bg-zinc-100"
              title="마이페이지"
            >
              <User className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
