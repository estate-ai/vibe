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
  CheckCircle2,
  Lock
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
    return localStorage.getItem("g15_temp_chat") || "";
  });
  const [isSaved, setIsSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const handleSaveReport = () => {
    const existingRaw = localStorage.getItem("g15_saved_reports");
    const reports: SavedReport[] = existingRaw ? JSON.parse(existingRaw) : [];

    const isAlreadySaved = reports.some((report) => report.id === district.id);
    if (isAlreadySaved) {
      setSaveMessage("이미 마이페이지 보관함에 있습니다.");
      setTimeout(() => setSaveMessage(""), 2000);
      return;
    }

    const newReport = {
      id: district.id,
      title: `${district.nameKo} 창업 분석 보고서`,
      date: new Date().toISOString().split("T")[0],
      avgSales: district.avgSales,
      survivalRate: district.survivalRate3Year,
      desc: district.desc
    };

    reports.push(newReport);
    localStorage.setItem("g15_saved_reports", JSON.stringify(reports));
    setIsSaved(true);
    setSaveMessage("성공적으로 보관되었습니다!");
    setTimeout(() => setSaveMessage(""), 2000);
  };

  const COLORS = ["#2563eb", "#bfdbfe"];

  return (
    <div className="flex-1 bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        
        {/* Navigation & Controls */}
        <div className="flex items-center justify-between mb-8 text-xs font-semibold">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-zinc-550 hover:text-zinc-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> 지도 탐색으로
          </button>
          
          <div className="flex items-center gap-2 relative">
            {saveMessage && (
              <span className="absolute right-0 -top-8 bg-zinc-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap">
                {saveMessage}
              </span>
            )}
            
            <Button
              variant="outline"
              onClick={handleSaveReport}
              className="flex items-center gap-1.5 py-2 px-3.5 text-xs rounded-lg"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? "fill-blue-600 text-blue-600" : ""}`} />
              <span>리포트 저장</span>
            </Button>
            
            <Button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 py-2 px-3.5 text-xs rounded-lg"
            >
              <Download className="w-4 h-4" />
              <span>PDF 출력 / 인쇄</span>
            </Button>
          </div>
        </div>

        {/* PRINTABLE SHEET CARD */}
        <div className="bg-white border border-zinc-200/80 shadow-md rounded-2xl p-10 sm:p-14 text-zinc-900 printable-sheet">
          {/* Header */}
          <div className="border-b-2 border-zinc-900 pb-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <div className="inline-block text-[10px] font-bold text-blue-700 bg-blue-50 rounded-full px-3 py-1 mb-2.5">
                종합 상권 보고서
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
                {district.nameKo} 상권 분석 결과서
              </h1>
            </div>
            <div className="text-right text-xs text-zinc-400 font-medium leading-relaxed">
              <div className="flex items-center gap-1 justify-end font-mono">
                <Calendar className="w-3.5 h-3.5" /> <span>2026-06-16</span>
              </div>
              <div className="font-mono">NO: G15-R-{district.id.toUpperCase()}</div>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <section className="mb-10">
            <h2 className="text-xs font-bold text-zinc-450 uppercase tracking-wider border-b border-zinc-150 pb-1.5 mb-3.5">
              1. 상권 기본 정보 (Executive Summary)
            </h2>
            <div className="bg-zinc-50/50 border border-zinc-200 rounded-xl p-5">
              <p className="text-sm leading-relaxed text-zinc-600">
                본 정밀 분석 결과서는 서울특별시 주요 상업 지구인 <strong>{district.nameKo}</strong>를 대상으로 집계되었습니다. 
                {district.desc}
                이 지역의 평균 카드 결제 매출액 규모는 <strong>{district.avgSales.toLocaleString()}만원</strong>이며, 
                전년 동기 대비 <strong>{district.yoySalesChange}%</strong> 수준으로 건강한 성장율을 지속하고 있습니다.
              </p>
            </div>
          </section>

          {/* Section 2: KPIs */}
          <section className="mb-10">
            <h2 className="text-xs font-bold text-zinc-450 uppercase tracking-wider border-b border-zinc-150 pb-1.5 mb-3.5">
              2. 상권 재무 안전지표 (Financial Indicators)
            </h2>
            <div className="grid sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="border border-zinc-200 rounded-xl p-4.5 bg-white">
                <div className="flex items-center gap-1.5 text-zinc-450 mb-1">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span className="font-bold">성장 추세</span>
                </div>
                <div className="text-lg font-bold text-zinc-900">
                  {district.yoySalesChange > 0 ? "성장형 (Positive)" : "정체형 (Stable)"}
                </div>
                <p className="text-[10px] text-zinc-400 mt-1 leading-normal font-medium">
                  평균 매출 증가치 {district.yoySalesChange}% 기록
                </p>
              </div>

              <div className="border border-zinc-200 rounded-xl p-4.5 bg-white">
                <div className="flex items-center gap-1.5 text-zinc-450 mb-1">
                  <Coins className="w-4 h-4 text-blue-600" />
                  <span className="font-bold">매출 규모 등급</span>
                </div>
                <div className="text-lg font-bold text-zinc-900">
                  {district.avgSales > 3500 ? "A 등급 (High Volume)" : "B 등급 (Medium Volume)"}
                </div>
                <p className="text-[10px] text-zinc-400 mt-1 leading-normal font-medium">
                  월평균 {district.avgSales.toLocaleString()}만원 수준
                </p>
              </div>

              <div className="border border-zinc-200 rounded-xl p-4.5 bg-white">
                <div className="flex items-center gap-1.5 text-zinc-450 mb-1">
                  <Lock className="w-4 h-4 text-blue-600" />
                  <span className="font-bold">F&B 3년 생존율</span>
                </div>
                <div className="text-lg font-bold text-zinc-900">
                  {district.survivalRate3Year}%
                </div>
                <p className="text-[10px] text-zinc-400 mt-1 leading-normal font-medium">
                  일반 요식업 가맹점 기준
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Demographic Charts */}
          <section className="mb-10">
            <h2 className="text-xs font-bold text-zinc-450 uppercase tracking-wider border-b border-zinc-150 pb-1.5 mb-3.5">
              3. 인구 통계 및 세대 비중 (Demographics)
            </h2>
            <div className="grid sm:grid-cols-2 gap-8 items-center border border-zinc-200 rounded-2xl p-6">
              <div className="flex flex-col items-center">
                <h3 className="text-xs font-bold text-zinc-700 mb-2">성별 유동 비율</h3>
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
                <div className="flex gap-4 text-xs font-mono font-bold mt-2">
                  {district.footTrafficGender.map((g, idx) => (
                    <div key={idx} className="flex items-center gap-1">
                      <span
                        className="w-2.5 h-2.5 inline-block rounded"
                        style={{ backgroundColor: COLORS[idx] }}
                      ></span>
                      <span>
                        {g.name}: {g.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h3 className="text-xs font-bold text-zinc-700 mb-2">세대별 분포 비중</h3>
                <div className="w-full h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={district.footTrafficAge} margin={{ bottom: 5 }}>
                      <XAxis dataKey="ageGroup" tickLine={false} axisLine={false} tick={{ fill: '#666', fontSize: 10 }} />
                      <YAxis hide />
                      <Tooltip />
                      <Bar dataKey="percentage" fill="#2563eb" radius={4} name="비중 (%)">
                        {district.footTrafficAge.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.percentage > 35 ? "#2563eb" : "#e4e4e7"}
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
            <h2 className="text-xs font-bold text-zinc-450 uppercase tracking-wider border-b border-zinc-150 pb-1.5 mb-3.5">
              4. 추천 입점 가맹사 시뮬레이션 (Franchises)
            </h2>
            <div className="border border-zinc-200 rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-550 font-bold">
                  <tr>
                    <th className="p-3.5">가맹 브랜드명</th>
                    <th className="p-3.5">업종 대분류</th>
                    <th className="p-3.5">개설 자금 (만원)</th>
                    <th className="p-3.5">상권 평점</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-700">
                  {district.recommendedFranchises.map((brand, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/40">
                      <td className="p-3.5 font-bold text-zinc-900">{brand.name}</td>
                      <td className="p-3.5">{brand.sector}</td>
                      <td className="p-3.5 font-mono">{(brand.minCapital).toLocaleString()}만원</td>
                      <td className="p-3.5 text-blue-600 font-bold font-mono">★ {brand.rating} / 5.0</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: AI Notes & RAG legal warnings */}
          <section className="mb-4">
            <h2 className="text-xs font-bold text-zinc-450 uppercase tracking-wider border-b border-zinc-150 pb-1.5 mb-3.5">
              5. AI 정밀 피드백 및 법률 특이사항 (AI & Legal Checklist)
            </h2>
            <div className="flex flex-col gap-4">
              {chatNotes && (
                <div className="border border-zinc-200 rounded-xl p-4.5 bg-zinc-50/30">
                  <h4 className="text-xs font-bold text-zinc-800 mb-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    컨설턴트 질의 요약 (Recent Chats)
                  </h4>
                  <pre className="text-xs text-zinc-650 font-sans whitespace-pre-line leading-relaxed">
                    {chatNotes}
                  </pre>
                </div>
              )}

              <div className="border border-blue-100 rounded-xl p-4.5 bg-blue-50/10 text-xs">
                <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-blue-600" />
                  RAG 상가건물 임대차 계약 요율 안전선
                </h4>
                <ul className="space-y-2 text-zinc-600 list-disc list-inside">
                  <li>
                    <strong>환산보증금 9억원 한도제한</strong>: 본 구역은 서울시에 소속되어 환산보증금 상한 한도액 9억원의 적용을 받습니다. 임대차 보증금 비율을 산정할 때 반드시 초과 여부를 계산하시어 계약 갱신 보호 권리에 차질이 없도록 조율하시기 바랍니다.
                  </li>
                  <li>
                    <strong>권리금 보호장치</strong>: 계약 완료 6개월 전부터 신규 임차인 주선을 방해받지 않는 권리금 조회가 유효합니다.
                  </li>
                  <li>
                    <strong>정책자금 융자 지원</strong>: 중소기업벤처부 소상공인진흥공단의 분기별 저금리 융자 자금은 신규 매장 개설 3개월 내 사업자등록 완료 시 승인율이 우수합니다.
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
