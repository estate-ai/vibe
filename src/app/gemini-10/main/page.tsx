"use client";

import Link from "next/link";
import { ArrowRight, HelpCircle, Map, Newspaper, ExternalLink } from "lucide-react";

export default function MainPage() {
  const articles = [
    {
      id: "art-1",
      title: "2026 서울시 디저트 카페 상권 생존 지침서",
      category: "MARKET RESEARCH",
      summary: "홍대 및 합정, 성수동 일대 1인 객단가 상승 요인과 디저트 특화 브랜드의 롱런 입지 조건 요약.",
      date: "2026.06.10"
    },
    {
      id: "art-2",
      title: "1인 배달전문점의 고정 운영비 극단적 다이어트 공략법",
      category: "OPERATIONS",
      summary: "이면도로 B급 상가 보증금 및 권리금 절충안과 무인 주문 연동을 통한 인력 쉐어링 전략.",
      date: "2026.06.12"
    },
    {
      id: "art-3",
      title: "은퇴 세대 창업가를 위한 주차장 완비 대형 베이커리 입지 설계",
      category: "INFRASTRUCTURE",
      summary: "주중 및 주말 연령대 다변화가 가능한 외곽 배후 상권의 생존 요건과 정책 보증 대부 활용법.",
      date: "2026.06.14"
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12 flex flex-col gap-12">
      
      {/* HERO SECTION */}
      <div className="border-2 border-zinc-950 p-8 bg-white rounded-none relative">
        <div className="absolute top-4 right-4 text-[10px] font-mono border border-zinc-950 px-2 py-0.5 font-bold">
          SYSTEM STATUS: ONLINE
        </div>
        <span className="text-xs font-mono bg-blue-600 text-white px-2 py-0.5 tracking-wider inline-block mb-3">
          NEXT-GEN STARTUP FINDER
        </span>
        <h1 className="text-3xl sm:text-4xl font-mono tracking-tight font-extrabold text-zinc-950 leading-tight">
          DATA-DRIVEN DISTRICT MATCHER
        </h1>
        <p className="text-sm font-mono text-zinc-500 mt-4 max-w-2xl leading-relaxed">
          서울 핵심 상권의 생존율, 임대료 및 유동 데이터를 정밀 매핑합니다. 
          온보딩 설문을 통해 최적의 창업 프로필(User Tower)을 형성하거나, 지도를 통해 상권 상세 리포트를 확인하세요.
        </p>
      </div>

      {/* QUICK ENTRY CALL-TO-ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono">
        {/* Onboarding block */}
        <div className="border-2 border-zinc-950 p-6 bg-white rounded-none flex flex-col justify-between gap-6 hover:border-blue-600 transition-colors">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="h-5 w-5 text-blue-600" />
              <span className="text-[10px] text-zinc-400 font-bold">FLOW 01</span>
            </div>
            <h3 className="text-base font-extrabold text-zinc-950">
              STARTUP PERSONALITY QUIZ (창업 성향 진단)
            </h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              5문항의 가벼운 정성/정량 질문에 답하여 창업 스타일, 예산 규모 및 선호 위험 부담 정도에 맞는 나만의 프로필을 설계합니다.
            </p>
          </div>
          <Link
            href="/gemini-10/onboarding"
            className="inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-blue-600 text-white text-xs font-bold py-3.5 px-4 transition-colors rounded-none group"
          >
            <span>진단 테스트 개시</span>
            <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
          </Link>
        </div>

        {/* Map search block */}
        <div className="border-2 border-zinc-950 p-6 bg-white rounded-none flex flex-col justify-between gap-6 hover:border-blue-600 transition-colors">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Map className="h-5 w-5 text-blue-600" />
              <span className="text-[10px] text-zinc-400 font-bold">FLOW 02</span>
            </div>
            <h3 className="text-base font-extrabold text-zinc-950">
              INTERACTIVE MAP SEARCH (상권 지도 탐색)
            </h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              성향 프로필 없이도 서울 6대 거점 상권의 평당 임대 월세, 유동 인구, 추천 가맹 조건 카테고리를 필터 및 지도 클릭으로 즉시 탐색합니다.
            </p>
          </div>
          <Link
            href="/gemini-10/map"
            className="inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-blue-600 text-white text-xs font-bold py-3.5 px-4 transition-colors rounded-none group"
          >
            <span>상권 분석 맵 열기</span>
            <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
          </Link>
        </div>
      </div>

      {/* CURATED ARTICLES SECTION */}
      <div className="flex flex-col gap-6">
        <h2 className="text-xs font-mono font-extrabold text-zinc-400 flex items-center gap-2">
          <Newspaper className="h-4 w-4 text-blue-600" />
          CURATED PUBLICATIONS & RESEARCH (핵심 인사이트 컬렉션)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <div
              key={art.id}
              className="border border-zinc-950 p-5 bg-white hover:border-blue-600 transition-colors rounded-none flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 mb-2">
                  <span>{art.category}</span>
                  <span>{art.date}</span>
                </div>
                <h4 className="text-xs font-extrabold text-zinc-950 leading-snug line-clamp-2">
                  {art.title}
                </h4>
                <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">
                  {art.summary}
                </p>
              </div>
              <button
                onClick={() => alert("해당 칼럼은 준비 중입니다. AI 에이전트에 물어보세요!")}
                className="text-[10px] font-mono font-bold text-zinc-950 hover:text-blue-600 flex items-center gap-1.5 self-start rounded-none"
              >
                READ ARTICLE
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
