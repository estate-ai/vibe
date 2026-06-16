"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Printer, Save, MessageSquare, ChevronLeft, FileText, CheckCircle2, TrendingUp } from "lucide-react";
import { Button, Badge } from "../_components/ui";
import { districts } from "../_components/fixture/data";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip } from "recharts";

function ReportContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const distId = searchParams.get("district") || "gangnam-daero";
  const persona = searchParams.get("persona") || "STANDARD_USER";

  const district = districts.find((d) => d.id === distId) || districts[0];

  const [isSaved, setIsSaved] = useState(false);

  // Mock Sales Trend Data for Recharts
  const salesTrendData = [
    { month: "12월", sales: district.avgRevenue * 0.92 },
    { month: "1월", sales: district.avgRevenue * 0.88 },
    { month: "2월", sales: district.avgRevenue * 0.95 },
    { month: "3월", sales: district.avgRevenue * 1.02 },
    { month: "4월", sales: district.avgRevenue * 1.08 },
    { month: "5월", sales: district.avgRevenue * 1.15 },
    { month: "6월", sales: district.avgRevenue },
  ];

  const handlePrint = () => {
    window.print();
  };

  const handleSaveReport = () => {
    setIsSaved(true);
    // Add simple localStorage simulation to save report for MyPage
    const saved = JSON.parse(localStorage.getItem("g11_saved_reports") || "[]");
    if (!saved.some((r: { id: string }) => r.id === district.id)) {
      saved.push({
        id: district.id,
        name: district.name,
        date: new Date().toLocaleDateString("ko-KR"),
        persona: persona,
        avgRevenue: district.avgRevenue,
      });
      localStorage.setItem("g11_saved_reports", JSON.stringify(saved));
    }
  };

  return (
    <div className="flex-1 bg-neutral-50 p-6 md:p-12 print:bg-white print:p-0">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        
        {/* Navigation / Action bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-black pb-4 print:hidden">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 font-mono text-xs font-bold hover:underline cursor-pointer"
          >
            <ChevronLeft size={16} /> 이전 화면으로 돌아가기
          </button>
          
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Button
              variant="secondary"
              size="sm"
              className="flex items-center gap-1.5"
              onClick={handleSaveReport}
              disabled={isSaved}
            >
              <Save size={14} /> {isSaved ? "보관함 저장 완료" : "내 보관함에 저장"}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="flex items-center gap-1.5"
              onClick={handlePrint}
            >
              <Printer size={14} /> 인쇄하기
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="flex items-center gap-1.5"
              onClick={() => router.push(`/gemini-11/map?persona=${persona}`)}
            >
              <MessageSquare size={14} /> 1:1 추가 상담
            </Button>
          </div>
        </div>

        {/* Report Document Body */}
        <article className="bg-white border-4 border-black p-8 md:p-12 flex flex-col gap-8 shadow-sm print:border-0 print:shadow-none">
          
          {/* Report Metadata Block */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-4 border-black pb-6 gap-4">
            <div>
              <div className="font-mono text-xs font-bold text-neutral-400 mb-1 flex items-center gap-1.5">
                <FileText size={12} /> REPORT_SERIAL: G11-R-{district.id.toUpperCase()}
              </div>
              <h1 className="text-3xl font-extrabold font-mono uppercase text-neutral-900 tracking-tight leading-tight">
                {district.name} 종합 입지 보고서
              </h1>
              <p className="text-xs text-neutral-500 font-mono mt-2">
                지능형 매핑 서버 기반 AI 권고서
              </p>
            </div>
            
            <div className="text-left md:text-right font-mono text-xs">
              <div>발행일자: {new Date().toLocaleDateString("ko-KR")}</div>
              <div>작성대상: {persona}</div>
              <div className="mt-2">
                <Badge variant="orange">보안등급: 일반자료</Badge>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="border border-black p-3 bg-neutral-50">
              <div className="font-mono text-[10px] text-neutral-500">종합 입지 등급</div>
              <div className="font-mono text-xl font-bold text-blue-600 mt-1">1등급 (최우수)</div>
            </div>
            <div className="border border-black p-3 bg-neutral-50">
              <div className="font-mono text-[10px] text-neutral-500">예상 월 매출액</div>
              <div className="font-mono text-xl font-bold text-neutral-900 mt-1">~{district.avgRevenue}만 원</div>
            </div>
            <div className="border border-black p-3 bg-neutral-50">
              <div className="font-mono text-[10px] text-neutral-500">3년차 상권생존율</div>
              <div className="font-mono text-xl font-bold text-green-600 mt-1">{district.survivalRate}%</div>
            </div>
            <div className="border border-black p-3 bg-neutral-50">
              <div className="font-mono text-[10px] text-neutral-500">최대 유동인구 연령</div>
              <div className="font-mono text-xl font-bold text-orange-500 mt-1">20대 (54.3%)</div>
            </div>
          </div>

          {/* Main Evaluation Section */}
          <section className="flex flex-col gap-3">
            <h2 className="font-mono font-bold text-sm border-b border-black pb-1.5 uppercase text-neutral-800">
              [01] 창업 성향 적합성 분석
            </h2>
            <div className="text-sm text-neutral-700 leading-relaxed font-sans flex flex-col gap-2">
              <p>
                본 {district.name}은(는) 귀하의 성향인 <strong>{persona}</strong>에 비추어 볼 때 매우 우수한 적합도를 나타냅니다.
                특히 해당 상권의 평균 권리금과 보증금 진입 장벽이 초기 기획하신 예산 바운더리 내에서 해결이 가능합니다.
              </p>
              <div className="bg-blue-50 border border-blue-200 p-4 font-mono text-xs text-blue-900 mt-2">
                <div className="font-bold mb-1 flex items-center gap-1">
                  <CheckCircle2 size={14} /> AI 입지 어드바이저 결론
                </div>
                귀하가 기피하는 위험 요인(예: 지나치게 빠른 젠트리피케이션 혹은 단일 연령층 집중)을 분산할 수 있는 안정적인 유입 채널이 확보되어 있는 것으로 관찰됩니다.
              </div>
            </div>
          </section>

          {/* Chart Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Sales Area Chart */}
            <div className="flex flex-col gap-2">
              <h3 className="font-mono font-bold text-xs text-neutral-600 uppercase">
                A. 월별 평균 매출 전망 추이
              </h3>
              <div className="h-48 border border-neutral-200 p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 9, fontFamily: "monospace" }} />
                    <YAxis tick={{ fontSize: 9, fontFamily: "monospace" }} />
                    <ChartTooltip contentStyle={{ fontSize: "10px", fontFamily: "monospace" }} />
                    <Area type="monotone" dataKey="sales" stroke="#0055FF" fill="#0055FF" fillOpacity={0.1} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[10px] text-neutral-500 font-sans leading-normal">
                ※ 지난 6개월간 축적된 포스 데이터 기반 가상 추이이며 계절성에 따른 변동폭이 감안되었습니다.
              </p>
            </div>

            {/* Structured Table */}
            <div className="flex flex-col gap-2">
              <h3 className="font-mono font-bold text-xs text-neutral-600 uppercase">
                B. 상권 생존 지수 및 위험 분석
              </h3>
              <table className="w-full border-collapse border border-black font-mono text-xs">
                <thead>
                  <tr className="bg-neutral-100 border-b border-black">
                    <th className="border-r border-black p-2 text-left">평가 차원</th>
                    <th className="border-r border-black p-2 text-center">점수</th>
                    <th className="p-2 text-left">세부 지표</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-black">
                    <td className="border-r border-black p-2 font-bold">임대료 부담지수</td>
                    <td className="border-r border-black p-2 text-center text-blue-600 font-bold">A</td>
                    <td className="p-2">주변 강남권 대비 평당 월세 안정세 유지</td>
                  </tr>
                  <tr className="border-b border-black">
                    <td className="border-r border-black p-2 font-bold">경쟁 밀집도</td>
                    <td className="border-r border-black p-2 text-center text-orange-500 font-bold">B-</td>
                    <td className="p-2">유사 업종 밀집도가 높은 편이므로 조리 특화 필요</td>
                  </tr>
                  <tr>
                    <td className="border-r border-black p-2 font-bold">재방문 고객율</td>
                    <td className="border-r border-black p-2 text-center text-blue-600 font-bold">A+</td>
                    <td className="p-2">주거 배후 고객 및 오피스 단지 고정 고객 중심</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </section>

          {/* AI Advisor final thoughts */}
          <section className="flex flex-col gap-3">
            <h2 className="font-mono font-bold text-sm border-b border-black pb-1.5 uppercase text-neutral-800">
              [03] 예비 창업자 행동 가이드라인
            </h2>
            <div className="font-sans text-sm text-neutral-700 leading-relaxed flex flex-col gap-3">
              <p>
                <strong>1. 영업 핵심 타겟 타겟팅:</strong> 주 타겟 연령대는 20~30대 젊은 유동인구이므로, 
                인스타그램 및 네이버 플레이스 마케팅에 초기 예산의 10% 이상을 배정하여 모바일 도달율을 극대화하십시오.
              </p>
              <p>
                <strong>2. 요일별 마케팅 집중:</strong> 시간대별 유동인구 데이터를 감안했을 때, 금요일 및 토요일 
                17시~21시 사이에 매출의 약 45%가 발생하는 것으로 예측되므로 주말 아르바이트 고용 계획 수립 시 
                이 점을 참고하여 서비스 품질을 유지해야 합니다.
              </p>
            </div>
          </section>

          {/* Footer signature */}
          <div className="mt-8 border-t-2 border-black pt-6 flex flex-col items-center gap-2 font-mono text-xs">
            <div>GEMINI-11 COGNITIVE SYSTEM AGENT VERIFICATION APPROVED</div>
            <div className="flex items-center gap-1.5 text-neutral-400">
              <TrendingUp size={12} /> STABILITY SCORE: HIGH CONFIDENCE // 98.4%
            </div>
          </div>

        </article>

      </div>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="p-8 font-mono text-xs">리포트 데이터를 분석 중...</div>}>
      <ReportContent />
    </Suspense>
  );
}
