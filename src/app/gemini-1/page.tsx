"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ARTICLES, DISTRICTS } from "./_components/fixture/data";

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof DISTRICTS>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const query = searchQuery.toLowerCase();
    const filtered = DISTRICTS.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.district.toLowerCase().includes(query) ||
        d.tags.some((tag) => tag.toLowerCase().includes(query)) ||
        d.recommendedSectors.some((s) => s.toLowerCase().includes(query))
    );
    setSearchResults(filtered);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="bg-white border-b border-zinc-100 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            AI 기반 데이터 기반 상권 분석
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-tight">
            내 창업 성향과 자본에 딱 맞는 <br className="hidden sm:inline" />
            <span className="text-blue-600">최적의 상권</span>을 찾아보세요.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-zinc-500 max-w-2xl mx-auto leading-relaxed">
            모호한 감 대신 공공 데이터와 AI 기반 정밀 상권 매칭 시스템을 통해 실패 없는 창업 로드맵을 그려나갑니다.
          </p>

          {/* Simple Search bar */}
          <form onSubmit={handleSearch} className="mt-8 max-w-md mx-auto relative">
            <div className="flex gap-2 p-1.5 border border-zinc-200 rounded-xl bg-white shadow-sm focus-within:border-blue-500 transition-colors">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="행정동, 구, 업종, 키워드 검색 (예: 성수, 카페)"
                className="flex-1 px-3 py-2 text-sm outline-none bg-transparent"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
              >
                검색
              </button>
            </div>

            {/* Live Search Results drop down */}
            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white border border-zinc-100 rounded-xl shadow-lg z-20 text-left p-3 max-h-60 overflow-y-auto space-y-2">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-2">검색된 상권 ({searchResults.length})</p>
                {searchResults.map((d) => (
                  <Link
                    key={d.id}
                    href={`/gemini-1/map?select=${d.id}`}
                    className="flex justify-between items-center p-2 hover:bg-zinc-50 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="text-xs font-bold text-zinc-800">{d.city} {d.district} {d.name}</p>
                      <div className="flex gap-1 mt-1">
                        {d.tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="text-[9px] bg-zinc-100 text-zinc-500 px-1.5 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] text-blue-600 font-semibold bg-blue-50 px-2 py-1 rounded">지도로 보기 →</span>
                  </Link>
                ))}
              </div>
            )}
            {searchQuery && searchResults.length === 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white border border-zinc-100 rounded-xl shadow-lg z-20 text-left p-4">
                <p className="text-xs text-zinc-500">일치하는 상권 정보가 없습니다. 지도를 방문하거나 키워드를 바꾼 후 검색해주세요.</p>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Main Entry Points Grid */}
      <section className="max-w-5xl mx-auto px-4 py-12 sm:py-16 w-full flex-1">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1: Onboarding */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div>
              <span className="text-2xl">🧭</span>
              <h3 className="mt-4 text-xl font-bold text-zinc-950">성향 분석 온보딩</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                창업 시 기피하고 싶은 상황, 자본 조건, 원하는 라이프스타일에 근거한 질문들을 통해 나만을 위한 AI 창업 타워 페르소나를 진단하고 적합한 입지와 업종을 추천받습니다.
              </p>
            </div>
            <Link
              href="/gemini-1/onboarding"
              className="mt-6 w-full inline-flex justify-center items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-xl transition-all shadow-sm"
            >
              내 창업 성향 분석하기 →
            </Link>
          </div>

          {/* Card 2: Interactive Map */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div>
              <span className="text-2xl">🗺️</span>
              <h3 className="mt-4 text-xl font-bold text-zinc-950">디테일한 지도식 상권 분석</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                예산 조건 및 타겟 연령대 필터링, 그리고 AI 에이전트 인터랙티브 챗봇을 한데 엮은 프리미엄 지도 대시보드입니다. 원하는 프랜차이즈 후보의 적합도를 행정동별로 시뮬레이션 하세요.
              </p>
            </div>
            <Link
              href="/gemini-1/map"
              className="mt-6 w-full inline-flex justify-center items-center gap-1.5 border border-zinc-200 text-zinc-700 hover:bg-zinc-50 font-semibold text-sm py-3 rounded-xl transition-all bg-white shadow-xs"
            >
              인터랙티브 상권 지도 열기 →
            </Link>
          </div>
        </div>

        {/* Curated Articles Section */}
        <div className="mt-16 sm:mt-20">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-2xl font-bold text-zinc-950">전문 상권 리포트 및 지식 큐레이션</h2>
              <p className="text-xs text-zinc-400 mt-1">성공적인 매장 오픈을 위해 엄선한 트렌드와 데이터 분석글</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-zinc-100 rounded-xl p-5 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                    {article.category}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-zinc-800 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-500 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-zinc-50 flex items-center justify-between text-[10px] text-zinc-400">
                  <span>{article.author}</span>
                  <div className="flex items-center gap-2">
                    <span>⏱️ {article.readTime}</span>
                    <span>❤️ {article.likes}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
