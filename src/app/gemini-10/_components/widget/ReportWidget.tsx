"use client";

import { useSearchParams } from "next/navigation";
import { districtsData, initialSavedReports, userTowers } from "../fixture/data";
import { ArrowLeft, Save, Printer, Share2, Shield, AlertTriangle, Lightbulb, FileWarning } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function ReportWidget() {
  const searchParams = useSearchParams();
  const districtId = searchParams.get("district") || "mapo";
  const sector = searchParams.get("sector") || "카페·디저트";
  const reportId = searchParams.get("id");

  const [saved, setSaved] = useState(false);
  const [userTowerTitle, setUserTowerTitle] = useState("예비 창업가");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTowerId = localStorage.getItem("g10_user_tower");
      if (savedTowerId && userTowers[savedTowerId]) {
        const timer = setTimeout(() => {
          setUserTowerTitle(userTowers[savedTowerId].title);
        }, 0);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  // Find target report if loaded via ID, otherwise generate dynamically
  let title = "";
  let date = "2026-06-16";
  let summary = "";
  let budget = "1억 2천만원";
  let districtName = "";
  let targetDistrict = districtsData.find(d => d.id === districtId) || districtsData[0];

  if (reportId) {
    const matched = initialSavedReports.find(r => r.id === reportId);
    if (matched) {
      title = matched.title;
      date = matched.date;
      summary = matched.summary;
      budget = matched.targetBudget;
      targetDistrict = districtsData.find(d => d.id === matched.districtId) || districtsData[0];
      districtName = matched.districtName;
    }
  }

  if (!title) {
    districtName = targetDistrict.name;
    title = `${targetDistrict.name.split(" ")[0]} 상권 내 [${sector}] 창업 정밀 분석 보고서`;
    summary = `본 분석 보고서는 ${targetDistrict.name} 상권의 유동 인구 분석 및 매출 분석 트렌드를 고려하여 작성되었습니다. 5년 평균 매장 생존율은 ${targetDistrict.survivalRate}%로 ${targetDistrict.survivalRate > 50 ? "안정적인 흐름" : "적극적인 차별화가 요구되는 수준"}입니다. 주 소비 연령인 2030의 결제 성향에 맞춤화된 테마 설정이 필요합니다.`;
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* Back button */}
      <Link
        href="/gemini-10/map"
        className="inline-flex items-center gap-2 text-xs font-mono font-bold text-zinc-500 hover:text-zinc-950 mb-6 rounded-none"
      >
        <ArrowLeft className="h-4 w-4" />
        BACK TO MAP SEARCH
      </Link>

      {/* Main Report Container */}
      <div className="border-2 border-zinc-950 p-8 bg-white rounded-none relative flex flex-col gap-6">
        
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 border-l border-b border-zinc-950 bg-blue-600 text-white font-mono text-[9px] px-3 py-1 font-bold">
          CONFIDENTIAL / AI GENERATED
        </div>

        {/* Report Header */}
        <div className="border-b border-zinc-950 pb-6">
          <div className="flex gap-2 mb-2 font-mono text-[10px] text-zinc-400">
            <span>ISSUED DATE: {date}</span>
            <span>|</span>
            <span>TARGET PROFILE: {userTowerTitle}</span>
          </div>
          <h1 className="text-xl font-extrabold text-zinc-950 tracking-tight leading-snug">
            {title}
          </h1>
        </div>

        {/* EXECUTIVE SUMMARY */}
        <div className="border-b border-zinc-200 pb-6">
          <h3 className="text-xs font-mono font-extrabold text-zinc-950 mb-3 tracking-wider">
            I. EXECUTIVE SUMMARY (요약본)
          </h3>
          <div className="border border-zinc-300 p-4 bg-zinc-50 font-mono text-xs text-zinc-700 leading-relaxed rounded-none">
            {summary}
          </div>
        </div>

        {/* SWOT ANALYSIS */}
        <div className="border-b border-zinc-200 pb-6">
          <h3 className="text-xs font-mono font-extrabold text-zinc-950 mb-4 tracking-wider">
            II. SWOT MATRIX ANALYSIS (상권 환경 분석)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {/* Strength */}
            <div className="border border-zinc-950 p-4 rounded-none bg-white">
              <span className="flex items-center gap-1.5 font-extrabold text-zinc-950 mb-2">
                <Shield className="h-4 w-4 text-blue-600" />
                STRENGTH (강점)
              </span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                주소비 연령 집적율이 높으며 주말 매출 편차가 작아 주 7일 가동이 원활합니다.
              </p>
            </div>

            {/* Weakness */}
            <div className="border border-zinc-950 p-4 rounded-none bg-white">
              <span className="flex items-center gap-1.5 font-extrabold text-zinc-950 mb-2">
                <FileWarning className="h-4 w-4 text-zinc-500" />
                WEAKNESS (약점)
              </span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                최근 평당 월 임대료가 약 {targetDistrict.avgRent}만원선으로 고정 비용 부담이 상당합니다.
              </p>
            </div>

            {/* Opportunity */}
            <div className="border border-zinc-950 p-4 rounded-none bg-white">
              <span className="flex items-center gap-1.5 font-extrabold text-zinc-950 mb-2">
                <Lightbulb className="h-4 w-4 text-blue-600" />
                OPPORTUNITY (기회)
              </span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                IT 직업군 및 힙스터 유동이 복합 유입되어 단일 메뉴의 감성 바이럴을 퍼뜨리기 유리합니다.
              </p>
            </div>

            {/* Threat */}
            <div className="border border-zinc-950 p-4 rounded-none bg-white">
              <span className="flex items-center gap-1.5 font-extrabold text-zinc-950 mb-2">
                <AlertTriangle className="h-4 w-4 text-zinc-500" />
                THREAT (위협)
              </span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                경쟁 강도가 {targetDistrict.competitionScore}/10으로 높아 마케팅비 출혈이 우려됩니다.
              </p>
            </div>
          </div>
        </div>

        {/* STRATEGIC BUDGET */}
        <div className="border-b border-zinc-200 pb-6">
          <h3 className="text-xs font-mono font-extrabold text-zinc-950 mb-3 tracking-wider">
            III. RESOURCE ALLOCATION (자본 분배 가이드라인)
          </h3>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
            <div className="border border-zinc-200 p-3 bg-zinc-50">
              <span className="block text-[10px] text-zinc-400">보증금 임차 예산</span>
              <span className="font-bold text-zinc-950">3,000만원</span>
            </div>
            <div className="border border-zinc-200 p-3 bg-zinc-50">
              <span className="block text-[10px] text-zinc-400">시설 및 인프라 구축</span>
              <span className="font-bold text-blue-600">6,500만원</span>
            </div>
            <div className="border border-zinc-200 p-3 bg-zinc-50">
              <span className="block text-[10px] text-zinc-400">초기 마케팅/여유금</span>
              <span className="font-bold text-zinc-950">2,500만원</span>
            </div>
          </div>
        </div>

        {/* Footer Notes */}
        <div className="text-[10px] font-mono text-zinc-400 leading-relaxed">
          *Disclaimer: 본 분석 보고서는 가상 시뮬레이션 데이터와 LLM 프롬프팅 가이드에 기반하여 제공되므로, 실계약 및 투자 결정 시에는 반드시 상가임대차 법률 전문가와의 검토를 병행하시기 바랍니다.
        </div>
      </div>

      {/* Exporter triggers */}
      <div className="flex flex-wrap gap-3 mt-6">
        <button
          onClick={() => {
            setSaved(true);
            alert("Workspace에 성공적으로 보고서가 보관되었습니다.");
          }}
          disabled={saved}
          className={`flex items-center gap-2 border px-6 py-3.5 font-mono text-xs font-bold transition-all rounded-none ${
            saved
              ? "border-zinc-200 bg-zinc-100 text-zinc-400 cursor-not-allowed"
              : "border-zinc-950 bg-zinc-950 text-white hover:bg-blue-600 hover:border-blue-600"
          }`}
        >
          <Save className="h-4 w-4" />
          {saved ? "REPORT SAVED" : "SAVE TO WORKSPACE"}
        </button>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 border border-zinc-950 px-6 py-3.5 bg-white hover:bg-zinc-50 text-zinc-950 font-mono text-xs font-bold transition-colors rounded-none"
        >
          <Printer className="h-4 w-4" />
          PRINT EXPORT
        </button>

        <button
          onClick={() => alert("공유 링크가 클립보드에 복사되었습니다.")}
          className="flex items-center gap-2 border border-zinc-300 hover:border-zinc-950 px-6 py-3.5 bg-white hover:bg-zinc-50 text-zinc-500 hover:text-zinc-950 font-mono text-xs font-bold transition-colors rounded-none"
        >
          <Share2 className="h-4 w-4" />
          SHARE REPORT
        </button>
      </div>
    </div>
  );
}
