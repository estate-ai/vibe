'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Loader2, Download, Share2 } from 'lucide-react';

export function ReportGeneratorWidget({ initialQuery }: { initialQuery?: string }) {
  const [isGenerating, setIsGenerating] = useState(true);

  // Mock generation delay
  React.useEffect(() => {
    const timer = setTimeout(() => setIsGenerating(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full py-20 space-y-4">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-gray-500 font-medium">AI가 {initialQuery ? '요청하신 리포트를' : '데이터를 분석하여 리포트를'} 생성 중입니다...</p>
        <p className="text-sm text-gray-400">유동인구, 매출 지표, 상권 트렌드를 종합하고 있습니다.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AI 상권 분석 리포트</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 size={16} /> 공유
          </Button>
          <Button size="sm" className="gap-2">
            <Download size={16} /> PDF 다운로드
          </Button>
        </div>
      </div>

      <Card className="shadow-lg border-gray-100 overflow-hidden">
        <div className="bg-blue-600 px-8 py-10 text-white">
          <div className="text-sm font-medium opacity-80 mb-2">2026. 06. 16 분석 완료</div>
          <h2 className="text-3xl font-bold mb-4">역삼역 오피스 상권 맞춤 분석</h2>
          <p className="text-blue-100 max-w-2xl leading-relaxed">
            요청하신 &apos;소자본 배달선호 창업가&apos; 페르소나에 맞춘 역삼역 인근의 상권 타당성 분석 결과입니다. 높은 직장인 유동인구와 점심 시간대 집중된 매출 패턴이 특징입니다.
          </p>
        </div>
        <CardContent className="p-8 prose prose-blue max-w-none">
          <h3>1. 상권 핵심 지표</h3>
          <div className="grid grid-cols-3 gap-4 not-prose mb-8">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="text-sm text-gray-500 mb-1">월 평균 예상 매출</div>
              <div className="text-2xl font-bold text-gray-900">8,500<span className="text-base font-normal text-gray-500">만원</span></div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="text-sm text-gray-500 mb-1">일 유동 인구</div>
              <div className="text-2xl font-bold text-gray-900">125,000<span className="text-base font-normal text-gray-500">명</span></div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="text-sm text-gray-500 mb-1">경쟁 강도</div>
              <div className="text-2xl font-bold text-red-500">높음</div>
            </div>
          </div>

          <h3>2. 기회 요인 (Opportunities)</h3>
          <ul>
            <li><strong>안정적인 점심 수요:</strong> 11시 30분 ~ 13시 30분 사이 매출이 전체의 65%를 차지하여, 피크 타임에 집중된 인력 배치가 가능합니다.</li>
            <li><strong>법인 카드 결제 비율:</strong> 객단가가 상대적으로 높은 법인 카드 결제가 많아 프리미엄 메뉴 구성이 유리합니다.</li>
          </ul>

          <h3>3. 위협 요인 (Threats)</h3>
          <ul>
            <li><strong>주말 매출 급감:</strong> 오피스 상권 특성상 주말 매출은 평일 대비 80% 이상 감소하므로, 주말 영업 여부에 대한 전략적 결정이 필요합니다.</li>
            <li><strong>높은 임대료:</strong> A급 입지의 경우 고정비 지출이 크기 때문에, B급 입지에서 배달을 병행하는 전략을 추천합니다.</li>
          </ul>

          <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mt-8">
            <h4 className="text-blue-900 mt-0 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm">AI</span>
              종합 의견 및 추천
            </h4>
            <p className="mb-0 text-blue-800">
              초기 자본이 제한적인 상황이라면, 메인 도로를 벗어난 이면 도로에 위치한 매장을 임대하여 **&apos;테이크아웃 및 근거리 배달 전문점&apos;**으로 포지셔닝하는 것을 추천합니다. 특히 &apos;빠르고 건강한 샐러드/샌드위치랩&apos; 메뉴 구성이 성공 확률이 높습니다.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
