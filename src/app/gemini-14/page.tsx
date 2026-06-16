import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, Compass, BookOpen, Flame, ShieldAlert, Award } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./_components/ui/card";
import { Button } from "./_components/ui/button";
import { curationArticles } from "./_components/fixture/data";

export default function Gemini14MainPage() {
  return (
    <div className="flex-1 bg-zinc-50 pb-16">
      {/* Hero Header */}
      <section className="bg-white border-b border-zinc-200 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
            <span className="flex items-center gap-1 text-[11px] font-bold tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-200/50 px-2 py-0.5 uppercase">
              <Flame className="w-3.5 h-3.5" /> AI 상권 분석 에이전트
            </span>
            <span className="text-zinc-300">|</span>
            <span className="text-[11px] font-medium tracking-wide text-zinc-500">
              Seoul Business District Intelligence
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950 leading-tight max-w-3xl">
            불확실한 창업 시장,<br />
            <span className="text-indigo-600 font-black">데이터</span>로 리스크를 최소화하세요.
          </h1>
          <p className="mt-4 text-base text-zinc-500 max-w-2xl leading-relaxed">
            나의 창업 성향에 맞는 최적의 업종을 찾고, 서울 핵심 행정동의 유동인구, 매출 트렌드, 가맹점 생존율을 분석해 실패 없는 계획을 수립합니다.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Core Entry CTAs */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* CTA Card 1: Onboarding */}
          <Card hoverable className="flex flex-col justify-between border-l-4 border-l-indigo-600">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 mb-2">
                <HelpCircle className="w-5.5 h-5.5" />
              </div>
              <CardTitle className="text-xl">1분 성향 분석 온보딩</CardTitle>
              <CardDescription>
                가벼운 설문으로 리스크 성향 및 타겟 고객군을 매핑하여 맞춤형 유저 타워를 만듭니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2 text-zinc-500">
              <ul className="space-y-2 text-xs mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-600"></span>
                  기피하고 싶은 고객 유형 / 자본금 / 선호 운영 방식 분석
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-600"></span>
                  안정형 프랜차이즈 vs 힙하고 독창적인 F&B 매칭
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-600"></span>
                  성향 분석에 기반한 상권 우선순위 재랭킹 추천
                </li>
              </ul>
              <Link href="/gemini-14/onboarding" className="block">
                <Button className="w-full justify-between group">
                  성향 분석 테스트 시작
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* CTA Card 2: Interactive Map */}
          <Card hoverable className="flex flex-col justify-between border-l-4 border-l-zinc-950">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 bg-zinc-100 text-zinc-950 flex items-center justify-center border border-zinc-200/50 mb-2">
                <Compass className="w-5.5 h-5.5" />
              </div>
              <CardTitle className="text-xl">몰입형 상권 지도 탐색</CardTitle>
              <CardDescription>
                서울의 핵심 행정동을 직접 누르며 매출 정보 및 경쟁률을 비교하는 대화형 지도 대시보드입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2 text-zinc-500">
              <ul className="space-y-2 text-xs mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-zinc-950"></span>
                  예산, 타겟 세대, 행정 구역에 기반한 상세 필터 브라우징
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-zinc-950"></span>
                  매출 동향 및 3년 생존율을 비교 분석해주는 Recharts 차트
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-zinc-950"></span>
                  사이드바 AI 에이전트 대화 및 실시간 보고서 초안 생성
                </li>
              </ul>
              <Link href="/gemini-14/map" className="block">
                <Button variant="secondary" className="w-full justify-between group">
                  상권 지도 바로가기
                  <Compass className="w-4 h-4 transition-transform group-hover:rotate-45" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Curation / Articles Section */}
        <section className="mb-16">
          <div className="flex items-end justify-between border-b border-zinc-200 pb-3 mb-6">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold tracking-tight text-zinc-900">
                추천 트렌드 & 가이드 큐레이션
              </h2>
            </div>
            <span className="text-xs text-zinc-400 font-mono">
              UPDATED DAILY
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {curationArticles.map((article) => (
              <Card key={article.id} hoverable className="flex flex-col justify-between h-full">
                <div className="p-5">
                  {/* Category Tag */}
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border mb-3 ${
                      article.category === "Trend"
                        ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                        : article.category === "Guide"
                        ? "bg-zinc-50 text-zinc-700 border-zinc-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    {article.category === "Trend"
                      ? "트렌드 리포트"
                      : article.category === "Guide"
                      ? "창업 가이드"
                      : "정책 동향"}
                  </span>
                  <h3 className="font-semibold text-sm text-zinc-950 leading-snug hover:text-indigo-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-500 line-clamp-3 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
                
                <div className="px-5 pb-5 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Small Trust Indicators */}
        <section className="grid md:grid-cols-3 gap-6 bg-white border border-zinc-200 p-8">
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-indigo-50 border border-indigo-100 text-indigo-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-900">빅데이터 사각지대 제거</h4>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                서울시 유동인구 5억 건, 카드 가맹점 결제 데이터 2천만 건 분석 결과를 바탕으로 촘촘히 엮어 제공합니다.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-indigo-50 border border-indigo-100 text-indigo-600">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-900">맞춤형 상권 리랭킹 알고리즘</h4>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                단순 유동인구 순위가 아닌 자본금 규모, 선호 업종 밀집도, 성향에 맞춘 코사인 유사성 최적화 추천을 사용합니다.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-indigo-50 border border-indigo-100 text-indigo-600">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-900">RAG 연계 창업 백과사전</h4>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                AI 컨설턴트와의 대화 중 정부 지원 대출, 점포 화재 보험 요율 등 실무 자료를 즉각 인용하여 피드백을 전달합니다.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
