"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, HelpCircle, ArrowRight } from "lucide-react";
import { Card, Button, Badge } from "./_components/ui";
import { curatedArticles } from "./_components/fixture/data";

export default function Gemini11Home() {
  return (
    <div className="flex-1 bg-neutral-50 flex flex-col p-8 gap-8 max-w-7xl mx-auto w-full">
      {/* Hero Section */}
      <section className="border-4 border-black p-8 bg-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-24 h-24 border-b-4 border-l-4 border-black bg-neutral-100 flex items-center justify-center font-mono font-black text-3xl">
          11
        </div>
        <div className="max-w-2xl">
          <Badge variant="blue" className="mb-4">SYSTEM INTERACTION PORTAL</Badge>
          <h1 className="text-4xl font-extrabold font-mono tracking-tight text-neutral-900 mb-4 uppercase">
            지능형 상권 매핑 & 창업 플래너
          </h1>
          <p className="text-neutral-600 text-sm font-sans mb-6 leading-relaxed">
            GEMINI-11은 데이터 기반 사용자 성향(User Tower)과 행정동별 상권 지형(District Tower)을 결합하여 
            최적의 창업 입지 및 업종 생존 솔루션을 제시합니다. 미니멀리즘 인터페이스와 고대비 데이터 가시화로 
            투명한 창업 의사결정을 보좌합니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/gemini-11/onboarding">
              <Button variant="primary" size="lg" className="flex items-center gap-2">
                온보딩 시작 <HelpCircle size={16} />
              </Button>
            </Link>
            <Link href="/gemini-11/map">
              <Button variant="secondary" size="lg" className="flex items-center gap-2">
                상권 지도 바로가기 <Compass size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2-Column Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Quick Entrance Grid */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h2 className="font-mono font-bold text-lg border-b-2 border-black pb-2 flex items-center gap-2">
            <span>[01]</span> 핵심 탐색 채널
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              pointColor="bg-blue-600"
              header={<span>CHANNEL // ONBOARDING</span>}
              footer={<span>추천 행정동 및 성향 리포트 즉시 발급</span>}
            >
              <h3 className="text-lg font-mono font-bold mb-2 uppercase">사용자 성향 및 예산 분석</h3>
              <p className="text-xs text-neutral-600 mb-4 leading-relaxed">
                창업 예산, 희망 업종, 회피하고 싶은 리스크 유형을 선택하여 나만의 고유한 창업자 성향(User Tower)을 식별합니다.
              </p>
              <Link href="/gemini-11/onboarding" className="inline-block">
                <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
                  진행하기 <ArrowRight size={12} />
                </Button>
              </Link>
            </Card>

            <Card
              pointColor="bg-orange-500"
              header={<span>CHANNEL // INTERACTIVE MAP</span>}
              footer={<span>몰입형 행정동 데이터 시각화</span>}
            >
              <h3 className="text-lg font-mono font-bold mb-2 uppercase">몰입형 상권 매핑</h3>
              <p className="text-xs text-neutral-600 mb-4 leading-relaxed">
                행정동별 평균 매출액, 성장률, 유동인구를 실시간으로 필터링하고 지형별 추천 프랜차이즈의 생존 가능성을 관찰합니다.
              </p>
              <Link href="/gemini-11/map" className="inline-block">
                <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
                  탐색하기 <ArrowRight size={12} />
                </Button>
              </Link>
            </Card>
          </div>

          {/* Additional Quick Action */}
          <div className="border-2 border-black p-4 bg-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-neutral-100 p-2 border border-black font-mono font-bold text-sm">
                WORKSPACE
              </div>
              <div>
                <h4 className="font-mono font-bold text-sm">창업 준비 플래너 & 파일 보관소</h4>
                <p className="text-xs text-neutral-500">이전 생성된 AI 분석 보고서 보관함, 금융 상품 비교 및 준비 캘린더 관리</p>
              </div>
            </div>
            <Link href="/gemini-11/mypage">
              <Button variant="ghost" size="sm" className="border border-black">
                입장
              </Button>
            </Link>
          </div>
        </div>

        {/* Curated articles & resources */}
        <div className="flex flex-col gap-6">
          <h2 className="font-mono font-bold text-lg border-b-2 border-black pb-2 flex items-center gap-2">
            <span>[02]</span> 창업 큐레이션 자료집
          </h2>

          <div className="flex flex-col gap-4">
            {curatedArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white border-2 border-black p-4 hover:bg-neutral-50 transition-colors flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="gray">{article.category}</Badge>
                  <span className="text-[10px] font-mono text-neutral-500">{article.date}</span>
                </div>
                <h3 className="font-mono font-bold text-sm leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="flex justify-between items-center mt-2 border-t border-neutral-100 pt-2 text-[10px] font-mono text-neutral-500">
                  <span>조회 {article.readCount.toLocaleString()}</span>
                  <span className="text-blue-600 font-bold hover:underline cursor-pointer flex items-center gap-0.5">
                    READ_MORE <ArrowUpRight size={10} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
