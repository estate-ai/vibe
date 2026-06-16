import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function Gemini12LandingPage() {
  const curatedArticles = [
    {
      id: 1,
      category: "상권 트렌드",
      title: "2026년 상반기 서울 핫플레이스 평당 임대료 분석",
      summary: "성수동과 서교동의 젠트리피케이션 속도 및 이면도로 임대료 상승 추이를 심층 분석합니다.",
      readTime: "5분",
      date: "2026.06.14"
    },
    {
      id: 2,
      category: "창업 가이드",
      title: "프랜차이즈 카페 vs 개인 로스터리: 수익률 비교 분석",
      summary: "가맹점 수수료와 마진 구조, 원두 단가 및 초기 인테리어 감가상각을 고려한 실질 영업이익 계산법.",
      readTime: "8분",
      date: "2026.06.10"
    },
    {
      id: 3,
      category: "법률/세무",
      title: "상가건물 임대차보호법 핵심 조항 및 분쟁 대비책",
      summary: "계약갱신요구권 10년, 권리금 회수 기회 보호 등 임차 창업가가 반드시 지켜야 할 권리장전.",
      readTime: "6분",
      date: "2026.06.07"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="border-b border-zinc-200 sticky top-0 bg-white/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/gemini-12" className="text-xl font-black tracking-tighter text-zinc-950 font-mono">
              GEMINI <span className="text-blue-600">12</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link href="/gemini-12/onboarding" className="text-zinc-600 hover:text-zinc-950 transition-colors">성향 분석</Link>
              <Link href="/gemini-12/map" className="text-zinc-600 hover:text-zinc-950 transition-colors">상권 지도</Link>
              <Link href="/gemini-12/personal" className="text-zinc-600 hover:text-zinc-950 transition-colors">나의 오피스</Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Link 
              href="/gemini-12/map" 
              className="bg-zinc-950 text-white text-xs font-bold px-4 py-2 hover:bg-blue-600 transition-colors rounded-none uppercase font-mono tracking-wider"
            >
              Start Analysis
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8 space-y-6">
            <div className="inline-flex border border-blue-600 text-blue-600 px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase rounded-none">
              Commercial Area Intelligence Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-950 uppercase font-mono leading-none">
              Analyze Commercial Areas <br />
              <span className="text-blue-600">Without Failures.</span>
            </h1>
            <p className="text-zinc-600 max-w-xl text-base md:text-lg leading-relaxed">
              화려한 그래픽이나 쓸데없는 수식을 배제하고 데이터 본연에 집중합니다. 
              유저 성향 매핑 엔진(User Tower)과 행정동 데이터 허브를 기반으로, 
              당신의 자본과 성향에 완벽히 일치하는 리테일 입지를 도출합니다.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link 
                href="/gemini-12/onboarding" 
                className="bg-blue-600 text-white font-bold text-sm px-6 py-3.5 hover:bg-zinc-950 transition-colors rounded-none inline-flex items-center justify-center space-x-2 font-mono"
              >
                <span>3분 창업 성향 분석하기</span>
                <ArrowRight size={16} />
              </Link>
              <Link 
                href="/gemini-12/map" 
                className="border border-zinc-300 text-zinc-900 font-bold text-sm px-6 py-3.5 hover:border-zinc-950 hover:bg-zinc-50 transition-colors rounded-none inline-flex items-center justify-center space-x-2 font-mono"
              >
                <span>몰입형 상권 지도 탐색</span>
                <Compass size={16} />
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 border-2 border-zinc-950 p-6 space-y-6 bg-zinc-50 rounded-none relative">
            <div className="absolute top-0 right-0 bg-zinc-950 text-white text-[10px] font-mono px-2 py-0.5 uppercase tracking-widest font-bold">
              Status Box
            </div>
            <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider">Live System Metrics</div>
            <div className="space-y-4">
              <div className="border-b border-zinc-200 pb-2">
                <div className="text-2xl font-black font-mono text-zinc-950">21,489</div>
                <div className="text-xs text-zinc-500 font-semibold">누적 추천 창업 분석</div>
              </div>
              <div className="border-b border-zinc-200 pb-2">
                <div className="text-2xl font-black font-mono text-zinc-950">92.4%</div>
                <div className="text-xs text-zinc-500 font-semibold">사용자 추천 매칭 정밀도</div>
              </div>
              <div>
                <div className="text-2xl font-black font-mono text-zinc-950">424개</div>
                <div className="text-xs text-zinc-500 font-semibold">수집 완료된 행정동 상권 정보</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Curated Content */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-200 pb-6">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">Selected Insights</div>
            <h2 className="text-2xl font-black font-mono text-zinc-950 uppercase">큐레이팅 리포트 & 실무 가이드</h2>
          </div>
          <p className="text-sm text-zinc-500 max-w-sm mt-4 md:mt-0 font-mono">
            예비 창업자들이 가장 많이 찾아본 검증된 시장 분석과 법적 지식입니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {curatedArticles.map((article) => (
            <article key={article.id} className="border border-zinc-200 hover:border-zinc-950 p-6 flex flex-col justify-between transition-colors bg-white rounded-none">
              <div className="space-y-4">
                <span className="inline-block text-[11px] font-mono font-bold text-blue-600 border border-blue-600 px-2 py-0.5 rounded-none uppercase">
                  {article.category}
                </span>
                <h3 className="text-lg font-bold text-zinc-950 leading-snug hover:underline cursor-pointer">
                  {article.title}
                </h3>
                <p className="text-sm text-zinc-600 line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>
              </div>
              <div className="pt-6 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500 font-mono">
                <span>{article.date}</span>
                <span>읽는 시간: {article.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quick Onboarding Entry Card Banner */}
      <section className="border-t border-b border-zinc-200 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-3">
            <h3 className="text-xl font-bold font-mono text-zinc-950 uppercase">성향별 알맞은 프랜차이즈 및 상권 매칭</h3>
            <p className="text-sm text-zinc-600 max-w-xl">
              어떤 업종이 나에게 맞는지 모르시겠나요? 창업가 성향 분석을 통해 예산 한도, 선호 워라밸, 회피하고 싶은 위기 상황을 수집하여 딱 맞는 행정동과 예상 프랜차이즈 리스트를 재정렬해 드립니다.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-start md:justify-end">
            <Link 
              href="/gemini-12/onboarding" 
              className="w-full md:w-auto bg-zinc-950 text-white font-bold text-sm px-6 py-4 hover:bg-blue-600 transition-colors text-center rounded-none font-mono"
            >
              성향 분석 즉시 시작하기
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 font-mono space-y-4 md:space-y-0">
          <div>
            &copy; 2026 GEMINI-12 Commercial Intelligence. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-zinc-900 transition-colors">이용약관</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">데이터 출처</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
