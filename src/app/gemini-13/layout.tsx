import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Vibe District - AI 상권 분석 솔루션 (Gemini-13)',
  description: 'AI 에이전트와 유저 성향 분석을 통해 입지와 업종 매칭을 최적화하는 미니멀리즘 상권 검색 서비스',
};

export default function Gemini13Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfc] text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 antialiased">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-zinc-200/60 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/gemini-13" className="flex items-center gap-2">
            <span className="w-2.5 h-6 bg-indigo-600 inline-block rounded-xs"></span>
            <span className="font-semibold text-lg tracking-tight text-zinc-900">
              VIBE <span className="font-normal text-zinc-500">DISTRICT</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
            <Link href="/gemini-13" className="hover:text-indigo-600 transition-colors">
              홈
            </Link>
            <Link href="/gemini-13/onboarding" className="hover:text-indigo-600 transition-colors">
              성향분석
            </Link>
            <Link href="/gemini-13/map" className="hover:text-indigo-600 transition-colors">
              상권지도
            </Link>
            <Link href="/gemini-13/report" className="hover:text-indigo-600 transition-colors">
              상세분석
            </Link>
            <Link href="/gemini-13/mypage" className="hover:text-indigo-600 transition-colors">
              개인보관함
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/gemini-13/onboarding"
            className="text-xs bg-indigo-600 text-white font-medium px-3.5 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          >
            시작하기
          </Link>
          <Link
            href="/"
            className="text-xs text-zinc-500 hover:text-zinc-900 border border-zinc-200 px-3.5 py-2 rounded-md hover:bg-zinc-50 transition-colors"
          >
            메인으로
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200/60 py-8 px-6 text-center text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 VIBE DISTRICT. Built with Minimalism & Immersive Map UI by Gemini-13.</p>
          <div className="flex gap-4">
            <Link href="/gemini-13/map" className="hover:text-zinc-600 transition-colors">상권분석지도</Link>
            <Link href="/gemini-13/onboarding" className="hover:text-zinc-600 transition-colors">성향온보딩</Link>
            <Link href="/gemini-13/mypage" className="hover:text-zinc-600 transition-colors">창업캘린더</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
