"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SavedReport } from "../fixture/reports";
import { Printer, ArrowLeft, Calculator, TrendingUp, AlertTriangle, CheckSquare, Sparkles } from "lucide-react";

interface ReportWidgetProps {
  report: SavedReport;
}

export default function ReportWidget({ report }: ReportWidgetProps) {
  const router = useRouter();

  // Financial simulator states
  const [dailyCustomers, setDailyCustomers] = useState(85);
  const [avgTicket, setAvgTicket] = useState(15000); // in KRW
  const [margin, setMargin] = useState(25); // percentage
  const [fixedCost, setFixedCost] = useState(420); // in ten thousand KRW

  // Calculations
  const monthlyRevenue = (dailyCustomers * avgTicket * 30) / 10000; // in ten thousand KRW
  const grossProfit = monthlyRevenue * (margin / 100); // in ten thousand KRW
  const operatingProfit = grossProfit - fixedCost; // in ten thousand KRW

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6">
      
      {/* Header controls (hidden on print) */}
      <div className="flex justify-between items-center print:hidden border-b border-zinc-200 pb-4">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          이전 화면으로
        </button>
        
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-bold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 transition-colors"
          >
            <Printer className="h-4 w-4" />
            PDF / 인쇄하기
          </button>
          <button
            onClick={() => router.push("/gemini-9/mypage")}
            className="inline-flex h-9 items-center justify-center rounded-xl bg-zinc-950 px-4 text-xs font-bold text-white hover:bg-zinc-800 transition-colors"
          >
            마이페이지 이동
          </button>
        </div>
      </div>

      {/* Main A4 Style Document Frame */}
      <div className="bg-white border border-zinc-200 shadow-lg rounded-3xl p-6 sm:p-12 flex flex-col gap-8 print:border-none print:shadow-none print:p-0">
        
        {/* Document Header */}
        <div className="border-b-4 border-zinc-900 pb-5">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-black text-indigo-600 tracking-wider bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
              G9 EXECUTIVE ANALYTICS
            </span>
            <span className="text-xs font-semibold text-zinc-400">REPORT NO: {report.id}</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-black text-zinc-950 tracking-tight leading-tight">
            {report.title}
          </h1>
          <p className="text-xs text-zinc-400 mt-2">
            발행일: {report.date} | 분석 에이전트: Gemini 9 Core | 타겟 프로필: {report.userType}
          </p>
        </div>

        {/* Executive Summary */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-extrabold text-zinc-900 tracking-wider border-l-3 border-indigo-600 pl-2">
            I. 총괄 요약 (Executive Summary)
          </h3>
          <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-5 text-sm text-zinc-700 leading-relaxed">
            {report.summary}
          </div>
        </div>

        {/* Detailed Metrics Table */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-extrabold text-zinc-900 tracking-wider border-l-3 border-indigo-600 pl-2">
            II. 상권 인프라 평정 지표 (Key Indicators)
          </h3>
          <div className="border border-zinc-200 rounded-2xl overflow-hidden text-xs sm:text-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 font-bold">
                  <th className="p-3.5">지표 항목</th>
                  <th className="p-3.5">수치 정보</th>
                  <th className="p-3.5">상태 평가</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-150 text-zinc-700 font-medium">
                <tr>
                  <td className="p-3.5">선택 타겟 지역</td>
                  <td className="p-3.5 font-bold text-zinc-900">{report.districtName}</td>
                  <td className="p-3.5 text-zinc-400">-</td>
                </tr>
                <tr>
                  <td className="p-3.5">희망 창업 업종</td>
                  <td className="p-3.5 font-bold text-zinc-900">{report.sector}</td>
                  <td className="p-3.5 text-zinc-400">-</td>
                </tr>
                <tr>
                  <td className="p-3.5">창업 성향 프로필</td>
                  <td className="p-3.5 font-bold text-zinc-900">{report.userType}</td>
                  <td className="p-3.5 text-zinc-400">-</td>
                </tr>
                <tr>
                  <td className="p-3.5">권장 총 예산</td>
                  <td className="p-3.5 font-bold text-zinc-900">{report.targetBudget}</td>
                  <td className="p-3.5 text-zinc-400">보증금/권리금 포괄 권장</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic Financial Simulator (Interactive Section) */}
        <div className="flex flex-col gap-3 bg-zinc-50/50 border border-zinc-150 rounded-2xl p-5 sm:p-7 print:border-zinc-200">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-3 mb-4">
            <h3 className="text-sm font-extrabold text-zinc-900 tracking-wider flex items-center gap-1.5">
              <Calculator className="h-4.5 w-4.5 text-indigo-600" />
              III. 가상 1:1 손익 시뮬레이터 (Profit Simulator)
            </h3>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md print:hidden">
              INTERACTIVE
            </span>
          </div>

          <p className="text-xs text-zinc-500 mb-5 leading-relaxed">
            객단가와 하루 예상 테이블 고객 수, 고정 임대료를 조절하여 대략적인 월 순이익 분기점을 직접 도출해보세요.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sliders (Left Column) */}
            <div className="flex flex-col gap-4.5 print:hidden">
              {/* Slider 1: Daily Customer */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-600">
                  <span>일 평균 방문 고객 수</span>
                  <span className="text-indigo-600 font-extrabold">{dailyCustomers} 명</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="5"
                  value={dailyCustomers}
                  onChange={(e) => setDailyCustomers(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-1 bg-zinc-200 rounded-lg cursor-pointer"
                />
              </div>

              {/* Slider 2: Average Ticket */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-600">
                  <span>평균 객단가 (1회 결제액)</span>
                  <span className="text-indigo-600 font-extrabold">{avgTicket.toLocaleString()} 원</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="50000"
                  step="1000"
                  value={avgTicket}
                  onChange={(e) => setAvgTicket(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-1 bg-zinc-200 rounded-lg cursor-pointer"
                />
              </div>

              {/* Slider 3: Margin */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-600">
                  <span>예상 재료비/마진율</span>
                  <span className="text-indigo-600 font-extrabold">{margin} % (마진율)</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="45"
                  step="1"
                  value={margin}
                  onChange={(e) => setMargin(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-1 bg-zinc-200 rounded-lg cursor-pointer"
                />
              </div>

              {/* Slider 4: Fixed Cost */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-600">
                  <span>월 고정비 (임대+인건+관리)</span>
                  <span className="text-indigo-600 font-extrabold">{fixedCost} 만원</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="10"
                  value={fixedCost}
                  onChange={(e) => setFixedCost(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-1 bg-zinc-200 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Calculations Result (Right Column) */}
            <div className="border border-zinc-200 bg-white rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <div className="flex flex-col gap-3.5">
                <div className="flex justify-between text-xs font-bold text-zinc-500">
                  <span>예상 월 매출총액</span>
                  <span className="text-zinc-900 font-extrabold">{(monthlyRevenue * 10000).toLocaleString()} 원</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-zinc-500">
                  <span>재료비 제외 마진</span>
                  <span className="text-zinc-950 font-extrabold">{(grossProfit * 10000).toLocaleString()} 원</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-zinc-500">
                  <span>고정 월세/기타 비용</span>
                  <span className="text-zinc-500 font-bold">- {(fixedCost * 10000).toLocaleString()} 원</span>
                </div>
              </div>

              <div className="border-t border-zinc-150 pt-4 mt-4 flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold text-zinc-900">최종 월 예상 순이익</span>
                  <span className={`text-base sm:text-lg font-black ${
                    operatingProfit >= 0 ? "text-emerald-600" : "text-rose-600"
                  }`}>
                    {(operatingProfit * 10000).toLocaleString()} 원
                  </span>
                </div>

                {operatingProfit < 0 && (
                  <div className="mt-3.5 p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2 text-[10px] leading-relaxed text-rose-700 font-semibold print:bg-white print:border-zinc-200 print:text-rose-800">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>순이익이 마이너스입니다. 객단가를 높이거나 배달 위주 세팅으로 월 고정비를 낮춰 영업 손실 리스크를 차단하십시오.</span>
                  </div>
                )}

                {operatingProfit >= 0 && (
                  <div className="mt-3.5 p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-start gap-2 text-[10px] leading-relaxed text-emerald-700 font-semibold print:bg-white print:border-zinc-200 print:text-emerald-800">
                    <TrendingUp className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>안정적인 흑자 궤도입니다. 손익분기를 빠르게 넘기기 위해 충성 단골 확보 프로모션을 설계하세요.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap Action Checklist */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-extrabold text-zinc-900 tracking-wider border-l-3 border-indigo-600 pl-2">
            IV. 창업 에이전트 RAG 제언 로드맵
          </h3>
          <div className="border border-zinc-200 rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5 bg-indigo-50 text-indigo-600 p-0.5 rounded">
                <CheckSquare className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-zinc-900">상권 맞춤형 인테리어 & 레이아웃 설계</h4>
                <p className="text-xs text-zinc-500 leading-relaxed mt-0.5">
                  {report.sector === "카페·디저트" && "인스타 친화적인 미니멀리즘 인테리어를 적용하여 20대 여성들의 사진 공유 목적을 극대화하십시오."}
                  {report.sector === "치킨·피자" && "오토형 주방 설계를 반영하여 1인 주방장 구조로 세팅, 초과 인건비를 100만 원 이상 감소시키는 구조를 택하십시오."}
                  {!["카페·디저트", "치킨·피자"].includes(report.sector) && "오피스 상권의 주말 공백을 고려해, 주중 유입 회전율을 최대로 끌어당길 수 있는 일렬식 바 좌석 배치를 적용하십시오."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 border-t border-zinc-100 pt-3">
              <div className="mt-0.5 bg-indigo-50 text-indigo-600 p-0.5 rounded">
                <CheckSquare className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-zinc-900">인력 관리 및 영업 라이선스 준비</h4>
                <p className="text-xs text-zinc-500 leading-relaxed mt-0.5">
                  보건증 신규 발급, 영업신고증 제출 및 사업자등록 처리를 개점 예정일 최소 15일 전에 마쳐 배달 플랫폼 가입 지연 리스크를 사전에 예방하십시오. (영업일 기준 평균 10일 소요)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Seal */}
        <div className="border-t border-zinc-200 pt-6 flex justify-between items-center text-[10px] text-zinc-400 font-bold">
          <span>G9 COMMERCIAL INTELLIGENCE DIVISION</span>
          <div className="flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-indigo-600" />
            <span>AUTHENTICATED BY GEMINI 9 AI</span>
          </div>
        </div>

      </div>
    </div>
  );
}
