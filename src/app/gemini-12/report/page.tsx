"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  Printer, Download, ShieldCheck, 
  MapPin, TrendingUp, AlertTriangle, FileText, ChevronLeft
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { DISTRICTS } from "../_components/fixture/fixture";

export default function Gemini12ReportPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white text-zinc-900 flex items-center justify-center font-mono">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-8 h-8 border-t-2 border-blue-600 animate-spin"></div>
          <span>GENERATING DETAILED COMMERCIAL REPORT...</span>
        </div>
      </div>
    }>
      <ReportContent />
    </Suspense>
  );
}

function ReportContent() {
  const searchParams = useSearchParams();
  const districtParam = searchParams.get("district") || "seongsu";
  const sectorParam = searchParams.get("sector") || "카페";
  const budgetParam = searchParams.get("budget") || "9500";

  const district = DISTRICTS.find((d) => d.id === districtParam) || DISTRICTS[0];
  const reportNumber = "G12-RP-482913";
  const budget = parseInt(budgetParam);

  // Profit simulations
  const monthlyRevenue = district.revenue; // e.g. 4200 (in 10,000 KRW)
  const averageRent = district.rent * 15; // Assuming 15 pyung. Rent e.g. 28 * 15 = 420
  const laborCost = Math.round(monthlyRevenue * 0.25); // 25% labor
  const rawMaterialCost = Math.round(monthlyRevenue * 0.35); // 35% materials
  const royaltyAndOther = Math.round(monthlyRevenue * 0.1); // 10% royalty/misc
  const operatingProfit = monthlyRevenue - (averageRent + laborCost + rawMaterialCost + royaltyAndOther);

  // Month-by-month projection data
  const projectionData = [
    { month: "1월", revenue: monthlyRevenue, profit: operatingProfit },
    { month: "2월", revenue: Math.round(monthlyRevenue * 1.02), profit: Math.round(operatingProfit * 1.03) },
    { month: "3월", revenue: Math.round(monthlyRevenue * 0.98), profit: Math.round(operatingProfit * 0.96) },
    { month: "4월", revenue: Math.round(monthlyRevenue * 1.05), profit: Math.round(operatingProfit * 1.07) },
    { month: "5월", revenue: Math.round(monthlyRevenue * 1.10), profit: Math.round(operatingProfit * 1.15) },
    { month: "6월", revenue: Math.round(monthlyRevenue * 1.08), profit: Math.round(operatingProfit * 1.12) }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans print:bg-white print:text-black pb-20">
      {/* Header controls */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-zinc-200 h-16 z-30 print:hidden">
        <div className="max-w-5xl mx-auto px-6 h-full flex items-center justify-between">
          <Link 
            href="/gemini-12/map" 
            className="text-xs font-mono font-bold text-zinc-500 hover:text-zinc-950 inline-flex items-center space-x-1"
          >
            <ChevronLeft size={14} />
            <span>지도 화면으로 복귀</span>
          </Link>
          <div className="flex space-x-3">
            <button 
              onClick={() => window.print()}
              className="border border-zinc-300 text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 text-xs font-mono font-bold px-3 py-2 transition-colors rounded-none inline-flex items-center space-x-1.5"
            >
              <Printer size={13} />
              <span>보고서 인쇄</span>
            </button>
            <button 
              onClick={() => alert("PDF 파일 다운로드가 준비되었습니다.")}
              className="bg-blue-600 text-white font-mono text-xs font-bold px-3 py-2 hover:bg-zinc-950 transition-colors rounded-none inline-flex items-center space-x-1.5"
            >
              <Download size={13} />
              <span>PDF 다운로드</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Report Page Layout */}
      <main className="max-w-4xl mx-auto px-6 py-12 bg-white border border-zinc-200 print:border-none shadow-sm mt-8 print:mt-0 rounded-none space-y-12">
        
        {/* Report Identification Title */}
        <div className="border-b-4 border-zinc-900 pb-6 space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-blue-600 border border-blue-600 px-2 py-0.5 rounded-none uppercase">
                AI Commercial Feasibility Report
              </span>
              <h1 className="text-3xl font-black font-mono text-zinc-950 uppercase">
                {district.name} {sectorParam} 창업 타당성 정밀 리포트
              </h1>
            </div>
            <div className="text-right font-mono text-xs text-zinc-500">
              <div>문서번호: {reportNumber}</div>
              <div>작성일자: 2026.06.16</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-100 text-xs font-mono">
            <div className="bg-zinc-50 p-3 border border-zinc-200">
              <span className="text-zinc-500 block">대상 상권</span>
              <span className="font-bold text-zinc-900">{district.name} ({district.engName})</span>
            </div>
            <div className="bg-zinc-50 p-3 border border-zinc-200">
              <span className="text-zinc-500 block">추천 업종</span>
              <span className="font-bold text-zinc-900">{sectorParam}</span>
            </div>
            <div className="bg-zinc-50 p-3 border border-zinc-200">
              <span className="text-zinc-500 block">총 예산 규모</span>
              <span className="font-bold text-zinc-900">{budget.toLocaleString()} 만원</span>
            </div>
            <div className="bg-zinc-50 p-3 border border-zinc-200">
              <span className="text-zinc-500 block">적합도 스코어</span>
              <span className="font-bold text-blue-600 text-sm">88 / 100</span>
            </div>
          </div>
        </div>

        {/* Section 1: Executive Summary */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest flex items-center space-x-1.5 border-b border-zinc-200 pb-2">
            <FileText size={12} />
            <span>1. 에이전트 종합 진단 (Executive Summary)</span>
          </h2>
          <p className="text-sm text-zinc-700 leading-relaxed">
            본 보고서는 {district.name}의 실시간 유동인구 ({district.footTraffic.toLocaleString()}명/일) 및 임대 현황 분석 데이터에 기반해 작성되었습니다.
            {district.name}은 유동인구 규모가 크고 {district.mainDemographic} 성향이 뚜렷하여 집객 가능성이 양호한 상권입니다. 
            다만, 평균 평당 임대료가 월 {district.rent}만 원 수준으로 타 상권 대비 임대 관리 리스크가 높은 수준에 속해 있으므로 매달 발생하는 고정비 관리가 매우 핵심적입니다.
          </p>
        </div>

        {/* Section 2: Revenue Simulation & Charts */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest flex items-center space-x-1.5 border-b border-zinc-200 pb-2">
            <TrendingUp size={12} />
            <span>2. 향후 6개월 예상 매출 & 순수익 시뮬레이션 (Profit & Loss Simulation)</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 h-64 border border-zinc-200 bg-zinc-50 p-3">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectionData}>
                  <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} />
                  <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 11 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="revenue" name="예상 매출액" fill="#2563eb" />
                  <Bar dataKey="profit" name="예상 순이익" fill="#18181b" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="border border-zinc-950 p-4 space-y-4 bg-zinc-50">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">지출 고정비 명세 (월 기준)</h3>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-zinc-200 pb-1">
                  <span>원자재비 (35%)</span>
                  <span>{rawMaterialCost.toLocaleString()} 만원</span>
                </div>
                <div className="flex justify-between border-b border-zinc-200 pb-1">
                  <span>인건비 (25%)</span>
                  <span>{laborCost.toLocaleString()} 만원</span>
                </div>
                <div className="flex justify-between border-b border-zinc-200 pb-1">
                  <span>임대료 (15평 기준)</span>
                  <span>{averageRent.toLocaleString()} 만원</span>
                </div>
                <div className="flex justify-between border-b border-zinc-200 pb-1">
                  <span>로열티 및 기타 (10%)</span>
                  <span>{royaltyAndOther.toLocaleString()} 만원</span>
                </div>
                <div className="flex justify-between pt-1 font-bold text-zinc-950">
                  <span>예상 월 영업 이익</span>
                  <span className="text-blue-600">{operatingProfit.toLocaleString()} 만원</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Sector Saturation & Recommendations */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest flex items-center space-x-1.5 border-b border-zinc-200 pb-2">
            <MapPin size={12} />
            <span>3. 상권 포화도 및 경쟁 업체 추천 브랜드</span>
          </h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-sm">
              <span className={`px-2.5 py-0.5 text-xs font-mono font-bold text-white uppercase ${
                district.saturationIndex === 'High' ? 'bg-red-600' : 'bg-green-600'
              }`}>
                상권 혼잡도: {district.saturationIndex}
              </span>
              <span className="text-zinc-500 font-mono text-xs">
                경쟁 지수: {district.competitionLevel} / 5.0 (상당히 높음)
              </span>
            </div>
            <p className="text-sm text-zinc-700 leading-relaxed">
              성수동과 강남역 상권은 현재 해당 업계 포화 수준이 매우 높습니다. 
              이를 타개하기 위해서는 기존 메이저 브랜드의 단순 모방 점포 대신 다음과 같은 틈새 프랜차이즈나 테이크아웃 효율을 다변화할 수 있는 모델 도입을 추천합니다.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-zinc-200 p-4">
                <div className="text-xs font-bold text-zinc-900 uppercase">메가MGC커피 창업안</div>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  초기 시설 비용이 상대적으로 저렴하고(약 7,500만 원), 모바일 결제 및 픽업 활성화로 극단적인 점포 평수에서도 운영이 가능해 초기 보증금과 월 임대료 부담을 대폭 경감합니다.
                </p>
              </div>
              <div className="border border-zinc-200 p-4">
                <div className="text-xs font-bold text-zinc-900 uppercase">빽다방 창업안</div>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  백종원 브랜드의 검증된 물류 유통 네트워크망을 통해 원자재비 인플레이션 리스크를 효과적으로 헤지하고 사계절 시즌성 메뉴 안정성을 확보합니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Legal & Compliance Checklist */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest flex items-center space-x-1.5 border-b border-zinc-200 pb-2">
            <ShieldCheck size={12} />
            <span>4. 상가임대차보호법 및 행정 절차 가이드 (Legal & Compliance)</span>
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="border border-zinc-200 p-4 space-y-2">
              <div className="text-xs font-bold text-zinc-900 font-mono flex items-center space-x-1">
                <span>01. 계약 갱신 요구권</span>
              </div>
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                임차인은 계약 만료 6개월 전부터 1개월 전까지 계약 갱신을 요구할 수 있으며, 최초 임대차 기간을 포함하여 최장 10년간 계약 보장이 가능합니다.
              </p>
            </div>
            
            <div className="border border-zinc-200 p-4 space-y-2">
              <div className="text-xs font-bold text-zinc-900 font-mono flex items-center space-x-1">
                <span>02. 차임 증액 상한 제한</span>
              </div>
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                법정 대통령령에 따라 임대료 증액 청구는 기존 월차임의 연 5% 이내로 엄격히 제한됩니다. 환산보증금 기준 범위 확인이 필수적입니다.
              </p>
            </div>

            <div className="border border-zinc-200 p-4 space-y-2">
              <div className="text-xs font-bold text-zinc-900 font-mono flex items-center space-x-1">
                <span>03. 인허가/영업신고</span>
              </div>
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                휴게음식점 혹은 일반음식점 등록 시 위생교육필증 취득 및 보건증 발급, 소방안전시설안전관리증명서 구비 후 지자체 위생과 접수가 선행되어야 합니다.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Risk Warning Box */}
        <div className="border border-red-200 bg-red-50/20 p-4 flex items-start space-x-3 rounded-none">
          <AlertTriangle className="text-red-600 flex-shrink-0" size={16} />
          <div className="space-y-1">
            <h4 className="text-xs font-mono font-bold text-red-700 uppercase">창업 위험 경고 (Risk Disclaimer)</h4>
            <p className="text-[11px] text-red-900 leading-relaxed">
              본 보고서상의 예측 지표는 행정구역 상권 통계에 기반한 시뮬레이션이며, 실제 점포 입지 요건(코너 여부, 가시성, 배후 가구 수 등)에 따라 영업 실적이 크게 달라질 수 있으므로 반드시 보수적인 사업계획 수립과 금융 건전성을 확인하시기 바랍니다.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}
