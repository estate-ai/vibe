'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Map, ChevronLeft, ChevronRight, BookOpen, Target, DollarSign } from 'lucide-react';
import { ARTICLES } from './_components/fixture/mockData';
import { Button } from './_components/ui/Button';

export default function Gemini13LandingPage() {
  const [activeArticleIndex, setActiveArticleIndex] = useState(0);

  const nextArticle = () => {
    setActiveArticleIndex((prev) => (prev + 1) % ARTICLES.length);
  };

  const prevArticle = () => {
    setActiveArticleIndex((prev) => (prev - 1 + ARTICLES.length) % ARTICLES.length);
  };

  return (
    <div className="flex-1 flex flex-col py-12 px-6 max-w-7xl mx-auto w-full gap-16">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-12 py-8">
        <div className="flex-1 flex flex-col gap-6 items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI 기반 행정동 매칭 플랫폼</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
            어떤 상권이 내게 맞을까?<br />
            <span className="text-indigo-600">성향 분석</span>과 <span className="text-indigo-600">지도</span>로 정답을 찾다.
          </h1>
          <p className="text-base text-zinc-500 max-w-xl leading-relaxed">
            무모한 창업은 그만. 당신의 투자 예산, 선호하는 타겟, 피하고 싶은 최악의 시나리오를 종합하여 나만의 AI 페르소나를 구축하고 성수, 한남, 여의도 등 서울 핵심 상권의 지형도를 매핑합니다.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/gemini-13/onboarding">
              <Button size="lg" className="flex items-center gap-2">
                내 창업 성향 분석하기
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/gemini-13/map">
              <Button variant="outline" size="lg" className="flex items-center gap-2">
                <Map className="w-4 h-4" />
                지도로 바로 탐색하기
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="flex-1 w-full bg-white border border-zinc-200/80 rounded-xl p-6 relative flex flex-col gap-5 min-h-[320px] justify-between">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-4">
            <span className="text-xs font-bold tracking-wide text-zinc-400 uppercase">Interactive Persona</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4 bg-zinc-50 p-4 rounded-lg border border-zinc-100">
              <div className="w-10 h-10 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                P
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-zinc-950">성향 분석 타워 : &quot;실속형 배달 사장님&quot;</h3>
                <p className="text-xs text-zinc-500 mt-1">예산: 5천만 원 | 비축률: 25% | 타겟: 대학생 & 1인 가구</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs px-2">
              <span className="text-zinc-500">최적 추천 상권:</span>
              <span className="font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-sm">신림동 (일치도 94.2%)</span>
            </div>
            <div className="flex items-center justify-between text-xs px-2">
              <span className="text-zinc-500">유망 업종 카테고리:</span>
              <span className="font-semibold text-zinc-800">분식/배달 전문 스낵</span>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="flex-1 h-1 bg-zinc-200 rounded-full overflow-hidden">
              <div className="w-4/5 h-full bg-indigo-600"></div>
            </div>
            <div className="flex-1 h-1 bg-zinc-200 rounded-full overflow-hidden">
              <div className="w-1/3 h-full bg-indigo-600"></div>
            </div>
            <div className="flex-1 h-1 bg-zinc-200 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-indigo-600"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Main Paths */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white border border-zinc-200/80 rounded-xl p-6 flex flex-col gap-4">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-900">1. 유저 타워 온보딩</h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            단 4가지의 엄선된 비즈니스 성향 질문을 통해 나만의 창업 성격유형을 진단하고, 맞춤형 행정동을 처방받습니다.
          </p>
          <Link href="/gemini-13/onboarding" className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 mt-auto hover:underline">
            성향 분석하러 가기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-xl p-6 flex flex-col gap-4">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
            <Map className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-900">2. 몰입형 지도 매칭</h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            전체화면 지도를 띄워두고, 예산 조건 입력 및 AI 에이전트 대화를 병행하여 실시간으로 후보 상권들을 비교 분석하세요.
          </p>
          <Link href="/gemini-13/map" className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 mt-auto hover:underline">
            상권 지도 실행하기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-white border border-zinc-200/80 rounded-xl p-6 flex flex-col gap-4">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-900">3. 맞춤 업종 리포트</h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            상권 클릭 한 번으로 매출, 업종 밀집도, 생존율 추이를 시각화 그래프로 정리하고 AI 심층 리포트를 다운로드하세요.
          </p>
          <Link href="/gemini-13/report" className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 mt-auto hover:underline">
            리포트 예시 보기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Curated Reports Carousel */}
      <section className="bg-zinc-50 rounded-xl p-8 border border-zinc-200/60">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-zinc-900">인사이트 큐레이팅</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={prevArticle}
              className="p-1.5 rounded-md border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextArticle}
              className="p-1.5 rounded-md border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden min-h-[160px] bg-white border border-zinc-200/80 rounded-lg p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeArticleIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between h-full gap-4"
            >
              <div>
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-sm">
                  {ARTICLES[activeArticleIndex].category}
                </span>
                <h3 className="text-base font-bold text-zinc-950 mt-3">
                  {ARTICLES[activeArticleIndex].title}
                </h3>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  {ARTICLES[activeArticleIndex].summary}
                </p>
              </div>

              <div className="flex justify-between items-center text-xs text-zinc-400 mt-2 border-t border-zinc-100 pt-3">
                <span className="font-medium">{ARTICLES[activeArticleIndex].author} | {ARTICLES[activeArticleIndex].date}</span>
                <span>읽는 시간: {ARTICLES[activeArticleIndex].readTime}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
