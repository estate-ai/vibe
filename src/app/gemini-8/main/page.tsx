"use client";

import Link from "next/link";
import { ArrowRight, Map, Newspaper, Eye, Flame, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../_components/ui/card";
import { Button } from "../_components/ui/button";
import { mockPosts } from "../_components/fixture/reports";

export default function MainPage() {
  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xs">
        <div className="space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            <Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500" />
            AI 기반 실시간 서울 상권 매칭 서비스
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
            내 예산과 성향에 딱 맞는<br />
            최적의 창업 상권을 찾아보세요
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
            무작정 발품 파는 시대는 끝났습니다. 성향 진단 테스트로 나만의 &apos;유저 타워&apos;를 구축하고, 상권 빅데이터 분석과 AI의 실시간 가이드를 통해 최적의 매장을 선정하세요.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/gemini-8/onboarding">
              <Button className="font-bold flex items-center gap-1.5 group">
                성향 테스트 시작하기
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/gemini-8/map">
              <Button variant="outline" className="font-semibold flex items-center gap-1.5">
                <Map className="h-4 w-4" />
                지도로 바로 탐색
              </Button>
            </Link>
          </div>
        </div>
        <div className="w-full md:w-80 grid grid-cols-2 gap-4">
          <div className="bg-slate-50 dark:bg-zinc-950 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 flex flex-col justify-between h-28">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">등록된 상권</span>
            <span className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">1,248개</span>
          </div>
          <div className="bg-slate-50 dark:bg-zinc-950 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 flex flex-col justify-between h-28">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">매칭 프랜차이즈</span>
            <span className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">210개</span>
          </div>
          <div className="bg-slate-50 dark:bg-zinc-950 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 col-span-2 flex items-center gap-3">
            <span className="p-2 rounded-lg bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400">
              <AlertCircle className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">성수동 상권 급상승</span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400">지난달 대비 매출 평균 8.4% 상승</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid: Articles vs Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Curated Insights (2/3 width on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
              큐레이션 리포트 & 실전 노하우
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">매주 업데이트</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockPosts.map((post) => (
              <Card key={post.id} hoverEffect className="flex flex-col justify-between h-full">
                <CardHeader>
                  <div className="flex justify-between items-center mb-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      post.category === "trend" ? "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400" :
                      post.category === "guide" ? "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400" :
                      post.category === "success" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400" :
                      "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}>
                      {post.category === "trend" ? "트렌드" :
                       post.category === "guide" ? "가이드" :
                       post.category === "success" ? "성공사례" : "정책금융"}
                    </span>
                    <span className="text-[10px] text-zinc-400">{post.date}</span>
                  </div>
                  <CardTitle className="text-base font-bold line-clamp-2 leading-snug">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-xs line-clamp-3 leading-relaxed mt-2">
                    {post.summary}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-between items-center text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{post.author}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {post.readTime}</span>
                    <span className="flex items-center gap-0.5">👍 {post.likes}</span>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Tools Panel (1/3 width on desktop) */}
        <div className="space-y-6">
          <div className="border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              상권 추천 가이드라인
            </h2>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-50 border-none dark:bg-zinc-900">
              <CardHeader className="pb-2">
                <div className="p-2 w-8 h-8 rounded-lg bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">1</span>
                </div>
                <CardTitle className="text-sm font-bold">성향 진단 및 분석</CardTitle>
                <CardDescription className="text-xs">
                  4가지 가벼운 질문에 대답하여 자신의 예산 상황, 매장 성향(배달형 vs 대형 홀), 회피하고 싶은 스트레스 요인 등을 정의합니다.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-50 border-none dark:bg-zinc-900">
              <CardHeader className="pb-2">
                <div className="p-2 w-8 h-8 rounded-lg bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">2</span>
                </div>
                <CardTitle className="text-sm font-bold">정밀 분석 및 시뮬레이션</CardTitle>
                <CardDescription className="text-xs">
                  지도 탭에서 상세 조건(예산, 타겟층)을 입력하고 성수, 강남 등 실시간 인구분포 및 경쟁 프랜차이즈 점수를 즉각 파악합니다.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-50 border-none dark:bg-zinc-900">
              <CardHeader className="pb-2">
                <div className="p-2 w-8 h-8 rounded-lg bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">3</span>
                </div>
                <CardTitle className="text-sm font-bold">AI 협업 리포트 생성</CardTitle>
                <CardDescription className="text-xs">
                  지도의 우측 AI 어시스턴트와 의사소통(HITL)하며 조건들을 조율하고 나만의 사업 계획서 리포트를 문서화하여 출력합니다.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
