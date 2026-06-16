import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "gpt-5-4-mini-7",
  description: "Startup district discovery and report workflow",
};

const navItems = [
  { href: "/gpt-5-4-mini-7", label: "Overview" },
  { href: "/gpt-5-4-mini-7/main", label: "Main" },
  { href: "/gpt-5-4-mini-7/onboarding", label: "Onboarding" },
  { href: "/gpt-5-4-mini-7/map", label: "Map" },
  { href: "/gpt-5-4-mini-7/report", label: "Report" },
  { href: "/gpt-5-4-mini-7/mypage", label: "My Page" },
];

export default function GptMiniLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#f6f1e8] text-zinc-950">
      <div className="border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
              gpt-5-4-mini-7
            </p>
            <p className="text-sm text-zinc-600">
              상권 탐색, 온보딩, 리포트 생성을 하나의 흐름으로 묶은 데모
            </p>
          </div>
          <nav className="flex flex-wrap justify-end gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      {children}
    </div>
  );
}
