"use client";

import React, { useState } from "react";
import Link from "next/link";
import { feedData, FeedItem } from "../_components/fixture/feed";
import { SparklesIcon, ChevronRightIcon, InfoIcon } from "../_components/ui/icons";

export default function FeedMainPage() {
  const [selectedArticle, setSelectedArticle] = useState<FeedItem | null>(null);

  return (
    <div className="flex flex-col gap-8">
      {/* 히어로 배너 */}
      <section className="bg-white border border-zinc-200 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
        <div className="flex flex-col items-start gap-4 max-w-lg">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-100">
            <SparklesIcon size={12} className="text-blue-700 animate-pulse" />
            AI 기반 상권 길찾기 개시
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-zinc-950 tracking-tight leading-tight">
            내 창업 성향에 딱 맞는<br />서울 상권을 3분 만에 찾아보세요.
          </h1>
          <p className="text-sm text-zinc-500 leading-relaxed font-medium">
            예산, 성향, 피하고 싶은 고객 유형 설문을 통해 유저 타워를 생성합니다. 
            AI 엔진이 상권 타워 데이터와 실시간 벡터 매칭하여 최적의 추천 입지를 제공합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-2 w-full sm:w-auto">
            <Link
              href="/gemini-2/onboarding"
              className="py-3 px-6 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold text-center transition-colors shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <span>나의 창업 성향 분석하기</span>
              <ChevronRightIcon size={14} className="text-white" />
            </Link>
            <Link
              href="/gemini-2/map"
              className="py-3 px-6 bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-xl text-xs font-bold text-center transition-colors cursor-pointer"
            >
              지도로 직접 찾기
            </Link>
          </div>
        </div>
        {/* 데코레이션 패널 */}
        <div className="w-full md:w-80 bg-zinc-50 border border-zinc-200 p-6 rounded-2xl flex flex-col gap-4 shadow-inner">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">상권 핵심 속성 매칭</span>
          <div className="flex flex-col gap-3">
            {[
              { title: "유저 타워 (성향 분석)", desc: "배달전문 소자본가, 힙스터 감성, 주말오픈 등" },
              { title: "상권 타워 (지역 통계)", desc: "시간별 유동인구, 타겟소비, 프랜차이즈 비용 등" },
            ].map((node, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl border border-zinc-200 flex flex-col gap-1">
                <span className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {node.title}
                </span>
                <span className="text-[10px] text-zinc-500 font-medium leading-normal">{node.desc}</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-zinc-400 flex items-center gap-1 font-medium">
            <InfoIcon size={12} className="text-zinc-400" />
            <span>두 데이터를 결합해 맞춤 리랭킹 추천</span>
          </div>
        </div>
      </section>

      {/* 큐레이션 기사 피드 */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-extrabold text-zinc-950 tracking-tight">트렌드 브리핑 & 큐레이션 피드</h2>
          <p className="text-xs text-zinc-400 font-medium">상권 분석 전, 창업가들이 가장 많이 읽은 지표 리포트</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {feedData.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="bg-white border border-zinc-200 rounded-2xl p-5 hover:border-zinc-950 cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                    {article.category}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-bold">{article.date}</span>
                </div>
                <h3 className="font-extrabold text-zinc-900 text-sm md:text-base leading-snug hover:text-zinc-950 transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 font-medium">
                  {article.summary}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-[10px] text-zinc-400 font-bold">
                <span>{article.author}</span>
                <div className="flex items-center gap-3">
                  <span>읽기 {article.readTime}</span>
                  <span>조회 {article.views}</span>
                  <span>추천 {article.likes}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 기사 모달 팝업 */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white max-w-lg w-full rounded-2xl border border-zinc-200 shadow-2xl p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-md">
                {selectedArticle.category}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="text-zinc-400 hover:text-zinc-700 font-bold text-lg cursor-pointer p-1"
              >
                ✕
              </button>
            </div>
            <h2 className="font-black text-zinc-900 text-base md:text-lg leading-snug">
              {selectedArticle.title}
            </h2>
            <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-bold">
              <span>{selectedArticle.author}</span>
              <span>•</span>
              <span>작성일 {selectedArticle.date}</span>
              <span>•</span>
              <span>조회 {selectedArticle.views}</span>
            </div>
            <hr className="border-zinc-100" />
            <div className="text-xs text-zinc-700 leading-relaxed font-medium flex flex-col gap-3">
              <p>
                본 리포트는 2026년 상반기 서울시 행정동 상권 결제 빅데이터와 유동인구 추이 보고서를 기초로 작성되었습니다.
              </p>
              <p className="bg-zinc-50 border border-zinc-200 p-3 rounded-xl">
                <strong>[주요 발췌]</strong> {selectedArticle.summary}
              </p>
              <p>
                해당 칼럼 전문은 프리미엄 분석 파트너십을 맺은 회원을 대상으로 제공됩니다. 지도로 이동하여 각 행정동 상권을 클릭하시면 인구분포 및 매출에 대한 실시간 AI 예측 리포트를 무료로 열람 및 인쇄하실 수 있습니다.
              </p>
            </div>
            <div className="flex gap-2.5 mt-2.5">
              <Link
                href="/gemini-2/map"
                onClick={() => setSelectedArticle(null)}
                className="flex-1 py-3 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold text-center transition-all shadow-md cursor-pointer"
              >
                지도로 이동하여 상권 상세 분석하기
              </Link>
              <button
                onClick={() => setSelectedArticle(null)}
                className="py-3 px-5 border border-zinc-200 hover:bg-zinc-50 text-zinc-600 rounded-xl text-xs font-bold cursor-pointer"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
