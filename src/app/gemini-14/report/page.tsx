"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Download,
  Bookmark,
  ArrowLeft,
  Calendar,
  AlertCircle,
  TrendingUp,
  Coins,
  BadgeAlert,
  CheckCircle
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { Button } from "../_components/ui/button";
import { districtsData } from "../_components/fixture/data";

type SavedReport = {
  id: string;
  title: string;
  date: string;
  avgSales: number;
  survivalRate: number;
  desc: string;
};

function ReportContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const districtId = searchParams.get("district") || "gangnam";
  const district = districtsData.find((d) => d.id === districtId) || districtsData[0];
  const [chatNotes] = useState<string>(() => {
    if (typeof window === "undefined") {
      return "";
    }
    return localStorage.getItem("g14_temp_chat") || "";
  });
  const [isSaved, setIsSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  // Handle Save Report
  const handleSaveReport = () => {
    const existingRaw = localStorage.getItem("g14_saved_reports");
    const reports: SavedReport[] = existingRaw ? JSON.parse(existingRaw) : [];

    // Check if already saved
    const isAlreadySaved = reports.some((report) => report.id === district.id);
    if (isAlreadySaved) {
      setSaveMessage("이미 저장된 보고서입니다.");
      setTimeout(() => setSaveMessage(""), 2000);
      return;
    }

    const newReport = {
      id: district.id,
      title: `${district.nameKo} AI 상권 보고서`,
      date: new Date().toISOString().split("T")[0],
      avgSales: district.avgSales,
      survivalRate: district.survivalRate3Year,
      desc: district.desc
    };

    reports.push(newReport);
    localStorage.setItem("g14_saved_reports", JSON.stringify(reports));
    setIsSaved(true);
    setSaveMessage("보고서가 마이페이지에 저장되었습니다!");
    setTimeout(() => setSaveMessage(""), 2500);
  };

  // Demographics Color Palette
  const COLORS = ["#4f46e5", "#c7d2fe"];

  return (
    <div className="flex-1 bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        
        {/* Navigation / Header Actions */}
        <div className="flex items-center justify-between mb-8 text-xs">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-950 font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> 지도 돌아가기
          </button>
          
          <div className="flex items-center gap-2 relative">
            {saveMessage && (
              <span className="absolute right-0 -top-8 bg-zinc-900 text-white text-[10px] font-mono font-bold px-3 py-1 shadow-md animate-fade-in whitespace-nowrap">
                {saveMessage}
              </span>
            )}
            
            <Button
              variant="outline"
              onClick={handleSaveReport}
              className="flex items-center gap-1.5 py-2 px-3 text-xs"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? "fill-indigo-600 text-indigo-600" : ""}`} />
              <span>보고서 저장</span>
            </Button>
            
            <Button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 py-2 px-3 text-xs"
            >
              <Download className="w-4 h-4" />
              <span>PDF 출력 / 인쇄</span>
            </Button>
          </div>
        </div>

        {/* PRINTABLE REPORT SHEET CONTAINER */}
        <div className="bg-white border border-zinc-200/80 shadow-md p-10 sm:p-14 text-zinc-900 printable-sheet">
          {/* Document Title header */}
          <div className="border-b-4 border-zinc-900 pb-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/50 px-2.5 py-0.5 uppercase mb-2 inline-block">
                BIGDATA COMMERCE REPORT
              </span>
              <h1 className="text-3xl font-black tracking-tight text-zinc-950">
                {district.nameKo} AI 정밀 상권 리포트
              </h1>
            </div>
            <div className="text-right text-[11px] font-mono text-zinc-400">
              <div className="flex items-center gap-1 justify-end">
                <Calendar className="w-3.5 h-3.5" /> <span>발행일: 2026-06-16</span>
              </div>
              <div>문서번호: G14-REP-{district.id.toUpperCase()}</div>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <section className="mb-10">
            <h2 className="text-sm font-mono font-bold tracking-wider text-zinc-400 uppercase border-b border-zinc-200 pb-1.5 mb-3">
              1. 종합 개요 (EXECUTIVE SUMMARY)
            </h2>
            <div className="bg-zinc-50 border border-zinc-200 p-5">
              <p className="text-sm leading-relaxed text-zinc-700">
                본 보고서는 서울특별시 행정동 데이터에 기초하여 <strong>{district.nameKo}</strong>를 분석한 결과물입니다. 
                {district.desc} 
                해당 상권의 월평균 카드 매출규모는 <strong>{district.avgSales.toLocaleString()}만원</strong>으로, 
                전년 동기 대비 <strong>{district.yoySalesChange}%</strong>의 성장 추세를 나타내고 있습니다.
              </p>
            </div>
          </section>

          {/* Section 2: Financial Metrics & KPI */}
          <section className="mb-10">
            <h2 className="text-sm font-mono font-bold tracking-wider text-zinc-400 uppercase border-b border-zinc-200 pb-1.5 mb-3">
              2. 상권 재무 안전성 지표 (FINANCIAL KPI)
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="border border-zinc-200 p-4">
                <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                  <TrendingUp className="w-4 h-4 text-indigo-600" />
                  <span className="text-[10px] font-bold tracking-wide">성장동력 지수</span>
                </div>
                <div className="text-xl font-extrabold text-zinc-950">
                  {district.yoySalesChange > 0 ? "우수 (Positive)" : "정체 (Stagnant)"}
                </div>
                <p className="text-[10px] text-zinc-500 mt-1 leading-normal">
                  매출규모 전년비 {district.yoySalesChange}% 증감
                </p>
              </div>

              <div className="border border-zinc-200 p-4">
                <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                  <Coins className="w-4 h-4 text-indigo-600" />
                  <span className="text-[10px] font-bold tracking-wide">투자 매력도</span>
                </div>
                <div className="text-xl font-extrabold text-zinc-950">
                  {district.avgSales > 3500 ? "A등급 (High Yield)" : "B등급 (Standard)"}
                </div>
                <p className="text-[10px] text-zinc-500 mt-1 leading-normal">
                  월평균 {district.avgSales.toLocaleString()}만원 수준
                </p>
              </div>

              <div className="border border-zinc-200 p-4">
                <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                  <BadgeAlert className="w-4 h-4 text-indigo-600" />
                  <span className="text-[10px] font-bold tracking-wide">3개년 생존율</span>
                </div>
                <div className="text-xl font-extrabold text-zinc-950">
                  {district.survivalRate3Year}%
                </div>
                <p className="text-[10px] text-zinc-500 mt-1 leading-normal">
                  F&B 일반음식점 업종 기준
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Visual Demographics Graph */}
          <section className="mb-10">
            <h2 className="text-sm font-mono font-bold tracking-wider text-zinc-400 uppercase border-b border-zinc-200 pb-1.5 mb-3">
              3. 유동인구 세대 및 성별 통계 (DEMOGRAPHICS)
            </h2>
            <div className="grid sm:grid-cols-2 gap-8 items-center border border-zinc-200 p-6">
              {/* Pie chart for gender */}
              <div className="flex flex-col items-center">
                <h3 className="text-xs font-bold text-zinc-700 mb-2">성별 유동인구 비율</h3>
                <div className="w-full h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={district.footTrafficGender}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={65}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {district.footTrafficGender.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex gap-4 text-xs font-mono">
                  {district.footTrafficGender.map((g, idx) => (
                    <div key={idx} className="flex items-center gap-1">
                      <span
                        className="w-2.5 h-2.5 inline-block"
                        style={{ backgroundColor: COLORS[idx] }}
                      ></span>
                      <span>
                        {g.name}: {g.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar chart for Age */}
              <div className="flex flex-col items-center">
                <h3 className="text-xs font-bold text-zinc-700 mb-2">연령대별 비중 (%)</h3>
                <div className="w-full h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={district.footTrafficAge} margin={{ bottom: 5 }}>
                      <XAxis dataKey="ageGroup" tickLine={false} axisLine={false} tick={{ fill: '#666', fontSize: 10 }} />
                      <YAxis hide />
                      <Tooltip />
                      <Bar dataKey="percentage" fill="#4f46e5" radius={0}>
                        {district.footTrafficAge.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.percentage > 35 ? "#4f46e5" : "#e4e4e7"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Recommended Franchises */}
          <section className="mb-10">
            <h2 className="text-sm font-mono font-bold tracking-wider text-zinc-400 uppercase border-b border-zinc-200 pb-1.5 mb-3">
              4. 진입 추천 가맹본부 분석 (RECOMMENDED FRANCHISES)
            </h2>
            <div className="border border-zinc-200 overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 font-mono">
                  <tr>
                    <th className="p-3">가맹 브랜드명</th>
                    <th className="p-3">소속 업종</th>
                    <th className="p-3">최소 개설비용 (만원)</th>
                    <th className="p-3">상권 적합 평점</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {district.recommendedFranchises.map((brand, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/50">
                      <td className="p-3 font-bold text-zinc-900">{brand.name}</td>
                      <td className="p-3">{brand.sector}</td>
                      <td className="p-3 font-mono">{(brand.minCapital).toLocaleString()}만원</td>
                      <td className="p-3 text-indigo-600 font-bold font-mono">★ {brand.rating} / 5.0</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: AI Consultation Summaries & RAG rules */}
          <section className="mb-4">
            <h2 className="text-sm font-mono font-bold tracking-wider text-zinc-400 uppercase border-b border-zinc-200 pb-1.5 mb-3">
              5. AI 정밀 피드백 & 정책 규정 (AI & RAG CONSULTATION)
            </h2>
            <div className="flex flex-col gap-4">
              {chatNotes && (
                <div className="border border-zinc-200 p-4 bg-zinc-50/30">
                  <h4 className="text-xs font-bold text-zinc-800 mb-2 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-600" />
                    컨설턴트 질의 요약 (Recent Sessions)
                  </h4>
                  <pre className="text-xs text-zinc-600 font-sans whitespace-pre-line leading-relaxed">
                    {chatNotes}
                  </pre>
                </div>
              )}

              <div className="border border-indigo-100 p-4 bg-indigo-50/20 text-xs">
                <h4 className="font-bold text-zinc-900 mb-2 flex items-center gap-1.5 text-indigo-700">
                  <AlertCircle className="w-4 h-4 text-indigo-600" />
                  RAG 연계 창업 실무 체크포인트
                </h4>
                <ul className="space-y-2 text-zinc-600 list-disc list-inside">
                  <li>
                    <strong>상가건물 임대차보호법 권리금 회수 보장</strong>: 계약 만료 6개월 전부터 권리금 회수 방해 금지법 적용 대상 상권입니다.
                  </li>
                  <li>
                    <strong>환산보증금 한도액 확인</strong>: 서울시 기준 환산보증금 상한선은 9억 원입니다. 이를 초과할 시 법적 계약갱신요구권 외에 일부 권리가 제한될 수 있으니 임대 계약 체결 전 실평수와 보증 비율을 재산정하십시오.
                  </li>
                  <li>
                    <strong>소상공인 정책자금 지원</strong>: 중소벤처기업부에서 발행하는 저금리 대출은 창업 초기 3개월 이내에 한해 연계 신청이 수월합니다.
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center bg-zinc-50 text-xs font-mono text-zinc-400">
          보고서 작성 중...
        </div>
      }
    >
      <ReportContent />
    </Suspense>
  );
}
