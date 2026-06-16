import Link from "next/link";
import { articles, districts } from "./_components/fixture/data";
import { DistrictCard } from "./_components/widget/DistrictCard";


export default function MainPage() {
  const hotArticles = articles.filter((a) => a.hot);
  const otherArticles = articles.filter((a) => !a.hot);
  const topDistricts = [...districts].sort((a, b) => b.score - a.score).slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-blue-100">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              AI 상권 분석 서비스
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
              창업 전에 먼저
              <br />
              <span className="text-blue-600">상권을 분석하세요</span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              성향 설문 3분이면 AI가 당신에게 맞는 상권을 추천합니다.
              <br />
              임대료 추이, 경쟁 밀도, 생존율 데이터로 합리적인 결정을.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/sonnet-4/onboarding"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                성향 분석 시작하기
              </Link>
              <Link
                href="/sonnet-4/map"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl border border-gray-200 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                지도로 탐색하기
              </Link>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="border-t border-gray-100 bg-gray-50 grid grid-cols-3 divide-x divide-gray-100">
          {[
            { label: "분석 상권 수", value: "6개" },
            { label: "데이터 기반 연도", value: "5년" },
            { label: "평균 추천 정확도", value: "87%" },
          ].map((stat) => (
            <div key={stat.label} className="text-center py-4">
              <p className="text-xl font-bold text-blue-700">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hot articles */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">📌 주목할 상권 리포트</h2>
              <Link
                href="#"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                전체보기 →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hotArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      {article.thumbnail}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                          {article.category}
                        </span>
                        <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                          HOT
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1 group-hover:text-blue-700 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs text-gray-400">{article.readTime}분 읽기</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Other articles */}
          <section>
            <h2 className="font-semibold text-gray-900 mb-4">📰 최신 창업 정보</h2>
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm divide-y divide-gray-50">
              {otherArticles.map((article) => (
                <div
                  key={article.id}
                  className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {article.thumbnail}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">{article.category}</span>
                      <span className="text-xs text-gray-300">·</span>
                      <span className="text-xs text-gray-400">{article.publishedAt}</span>
                    </div>
                    <h3 className="font-medium text-gray-800 text-sm leading-snug group-hover:text-blue-700 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      {article.summary}
                    </p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">
                    {article.readTime}분
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top districts */}
          <section className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">🏆 추천 TOP 상권</h2>
              <Link
                href="/sonnet-4/map"
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                지도보기
              </Link>
            </div>
            <div className="space-y-2">
              {topDistricts.map((d, idx) => (
                <DistrictCard key={d.id} district={d} rank={idx + 1} compact />
              ))}
            </div>
          </section>

          {/* Onboarding CTA */}
          <section className="bg-blue-600 rounded-xl p-5 text-white">
            <div className="mb-3">
              <p className="font-semibold text-lg">나에게 맞는 상권은?</p>
              <p className="text-blue-100 text-sm mt-1">
                5가지 질문으로 AI가 당신의 창업 성향을 분석하고 최적 상권을 추천합니다.
              </p>
            </div>
            <Link
              href="/sonnet-4/onboarding"
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold text-sm px-4 py-2.5 rounded-lg hover:bg-blue-50 transition-colors"
            >
              지금 시작하기 →
            </Link>
          </section>

          {/* Quick links */}
          <section className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <h2 className="font-semibold text-gray-900 mb-3">⚡ 바로가기</h2>
            <div className="space-y-2">
              {[
                { href: "/sonnet-4/map", icon: "🗺️", label: "상권 지도 탐색" },
                { href: "/sonnet-4/mypage", icon: "📁", label: "내 리포트 보기" },
                { href: "/sonnet-4/mypage#calendar", icon: "📅", label: "창업 캘린더" },
                { href: "/sonnet-4/mypage#prep", icon: "✅", label: "창업 준비 체크리스트" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-blue-700 group"
                >
                  <span className="text-base">{link.icon}</span>
                  <span className="font-medium">{link.label}</span>
                  <svg
                    className="w-3.5 h-3.5 ml-auto text-gray-300 group-hover:text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
