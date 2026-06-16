"use client";

import * as React from "react";
import Link from "next/link";
import {
  Folder,
  
  CheckSquare,
  BadgePercent,
  Flame,
  FileText,
  Trash2,
  RefreshCw,
  TrendingUp,
  Coins,
  ChevronRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "../_components/ui/card";
import { Button } from "../_components/ui/button";
import { mockChecklists } from "../_components/fixture/reports";

export default function MyPage() {
  const [reports, setReports] = React.useState<unknown[]>([]);
  const [checklist, setChecklist] = React.useState(mockChecklists);

  // Loan Explorer Simulator State
  const [creditScore, setCreditScore] = React.useState("first"); // first, second, third
  const [annualIncome, setAnnualIncome] = React.useState("5000"); // in ten thousand won
  const [loanEstimate, setLoanEstimate] = React.useState({ limit: "12,000만원", rate: "2.9%" });

  // Fire Insurance Calculator State
  const [storeSize, setStoreSize] = React.useState("15"); // in pyeong
  const [businessType, setBusinessType] = React.useState("cafe"); // cafe, restaurant, bakery, retail
  const [insuranceCost, setInsuranceCost] = React.useState("19,500원");

  // Load saved reports from localstorage
  React.useEffect(() => {
    const saved = localStorage.getItem("g8_saved_reports");
    if (saved) {
      setReports(JSON.parse(saved));
    } else {
      // Seed default mockup report
      const defaults = [
        {
          id: "rep-default-1",
          title: "[창업 리포트] 강남역 서초대로 상권 기반 메가MGC커피 성공 전략",
          district: "강남역 서초대로",
          franchise: "메가MGC커피",
          date: "2026. 06. 15",
        },
        {
          id: "rep-default-2",
          title: "[창업 리포트] 성수동 카페거리 상권 기반 써브웨이 분석 보고서",
          district: "성수동 카페거리",
          franchise: "써브웨이",
          date: "2026. 06. 10",
        }
      ];
      setReports(defaults);
      localStorage.setItem("g8_saved_reports", JSON.stringify(defaults));
    }
  }, []);

  const handleDeleteReport = (id: string) => {
    const updated = reports.filter((r) => r.id !== id);
    setReports(updated);
    localStorage.setItem("g8_saved_reports", JSON.stringify(updated));
  };

  const toggleChecklistItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  // Calculate Loan Limit Estimate
  React.useEffect(() => {
    const income = parseInt(annualIncome) || 3000;
    let rateVal = "3.2%";
    let limitVal = "8,500만원";

    if (creditScore === "first") {
      rateVal = "2.8%";
      limitVal = `${Math.round(income * 2.2)}만원`;
    } else if (creditScore === "second") {
      rateVal = "3.4%";
      limitVal = `${Math.round(income * 1.6)}만원`;
    } else {
      rateVal = "4.5%";
      limitVal = `${Math.round(income * 0.9)}만원`;
    }

    setLoanEstimate({ limit: limitVal, rate: rateVal });
  }, [creditScore, annualIncome]);

  // Calculate Fire Insurance Estimate
  React.useEffect(() => {
    const size = parseInt(storeSize) || 10;
    let baseRate = 1200; // won per pyeong

    if (businessType === "restaurant") {
      baseRate = 1800; // fire risk higher
    } else if (businessType === "bakery") {
      baseRate = 1600;
    } else if (businessType === "cafe") {
      baseRate = 1100;
    } else {
      baseRate = 900;
    }

    const total = size * baseRate + 5000; // base fee added
    setInsuranceCost(`${total.toLocaleString("ko-KR")}원`);
  }, [storeSize, businessType]);

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-zinc-150 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            마이 오피스 (My Office)
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            저장한 리포트를 열람하고 대출 한도 조회, 화재 보험 견적 비교 및 창업 캘린더 관리를 할 수 있는 워크스페이스입니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Saved reports & onboarding (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="p-5">
            <CardHeader className="p-0 pb-3 mb-4 border-b border-zinc-100 dark:border-zinc-800 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                <Folder className="h-4 w-4 text-zinc-600" />
                보관 중인 분석 리포트
              </CardTitle>
              <span className="text-[10px] bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 font-bold px-2 py-0.5 rounded">
                총 {reports.length}개
              </span>
            </CardHeader>

            {reports.length === 0 ? (
              <div className="text-center py-8 text-xs text-zinc-400">
                보관된 리포트가 없습니다. 지도 탭에서 AI 리포트를 생성해 보세요!
              </div>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="p-3.5 rounded-xl border border-zinc-100 hover:border-zinc-200 dark:border-zinc-800 dark:hover:border-zinc-700 flex items-center justify-between gap-4 transition-colors bg-slate-50/50 dark:bg-zinc-900/40"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <FileText className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
                      <div className="min-w-0 space-y-0.5">
                        <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate leading-snug">
                          {report.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                          <span>{report.date}</span>
                          <span>•</span>
                          <span>{report.district}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteReport(report.id)}
                      className="h-8 w-8 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-4 flex justify-between items-center text-xs">
              <span className="text-zinc-400 text-[10px]">새로운 상권 매칭이 필요하신가요?</span>
              <Link href="/gemini-8/onboarding">
                <Button size="sm" variant="outline" className="font-semibold flex items-center gap-1.5 text-xs">
                  <RefreshCw className="h-3.5 w-3.5" />
                  성향 재진단
                </Button>
              </Link>
            </div>
          </Card>

          {/* Checklist: Startup Preparation */}
          <Card className="p-5">
            <CardHeader className="p-0 pb-3 mb-4 border-b border-zinc-100 dark:border-zinc-800">
              <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                <CheckSquare className="h-4 w-4 text-zinc-600" />
                창업 준비 단계 체크리스트
              </CardTitle>
            </CardHeader>
            <div className="space-y-2.5 text-xs">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleChecklistItem(item.id)}
                  className="w-full flex items-center gap-3 text-left p-2.5 rounded-lg border border-zinc-100/50 hover:bg-zinc-50 transition-colors cursor-pointer dark:border-zinc-850 dark:hover:bg-zinc-900"
                >
                  <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                    item.checked
                      ? "bg-zinc-900 border-zinc-900 text-white dark:bg-zinc-50 dark:border-zinc-50 dark:text-zinc-950"
                      : "border-zinc-300 dark:border-zinc-700"
                  }`}>
                    {item.checked && <CheckCircle2 className="h-3 w-3" />}
                  </div>
                  <span className={`leading-relaxed ${item.checked ? "line-through text-zinc-400" : "text-zinc-700 dark:text-zinc-300"}`}>
                    {item.task}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column: Fin & Insurance Simulator (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Loan Explorer */}
          <Card className="p-6">
            <CardHeader className="p-0 pb-4 border-b border-zinc-100 dark:border-zinc-800 mb-4 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                  <Coins className="h-4.5 w-4.5 text-zinc-700 dark:text-zinc-300" />
                  소상공인 정책 대출 한도 모의조회
                </CardTitle>
                <CardDescription className="text-xs mt-0.5">
                  신용 등급 및 부부 합산 소득 기준에 따른 금융 혜택 한도를 즉각 산출합니다.
                </CardDescription>
              </div>
            </CardHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-zinc-500">개인 신용 등급 기준</label>
                  <select
                    value={creditScore}
                    onChange={(e) => setCreditScore(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-800 focus:outline-hidden"
                  >
                    <option value="first">우수 등급 (1등급 - 3등급)</option>
                    <option value="second">일반 등급 (4등급 - 6등급)</option>
                    <option value="third">조정 대상 등급 (7등급 이하)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-zinc-500">연간 종합 소득금액</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={annualIncome}
                      onChange={(e) => setAnnualIncome(e.target.value)}
                      className="flex-1 p-2 border rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-800 focus:outline-hidden"
                    />
                    <span className="font-bold">만원</span>
                  </div>
                </div>
              </div>

              {/* Estimate Output */}
              <div className="bg-slate-50 dark:bg-zinc-950 p-5 rounded-xl border border-zinc-100 dark:border-zinc-800 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] tracking-wider uppercase font-black text-zinc-400">Estimated Loan Limit</span>
                  <div className="space-y-0.5">
                    <span className="text-xs text-zinc-500">예상 대출 금리:</span>
                    <strong className="block text-xl font-black text-emerald-600 dark:text-emerald-400">{loanEstimate.rate}</strong>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs text-zinc-500">최대 가능 대출 한도:</span>
                    <strong className="block text-2xl font-black text-zinc-900 dark:text-zinc-50">{loanEstimate.limit}</strong>
                  </div>
                </div>
                <div className="text-[9px] text-zinc-400 mt-4 leading-relaxed">
                  * 본 계산은 정부 소상공인 정책 대출 기초 한도를 기준으로 산정되었으며, 실제 은행 심사 시 상가 담보력 및 보증 재단 등급에 따라 변동될 수 있습니다.
                </div>
              </div>
            </div>
          </Card>

          {/* Fire Insurance Calculator */}
          <Card className="p-6">
            <CardHeader className="p-0 pb-4 border-b border-zinc-150 dark:border-zinc-800 mb-4">
              <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                <ShieldCheck className="h-4.5 w-4.5 text-zinc-700 dark:text-zinc-300" />
                다중이용업소 의무 화재 보험 간이 계산기
              </CardTitle>
              <CardDescription className="text-xs mt-0.5">
                점포 실평수 및 조리 기기 사용 여부에 따른 의무 보장 한도 보험료를 매칭합니다.
              </CardDescription>
            </CardHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-zinc-500">점포 전용 면적</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={storeSize}
                      onChange={(e) => setStoreSize(e.target.value)}
                      className="flex-1 p-2 border rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-800 focus:outline-hidden"
                    />
                    <span className="font-bold">평 (py)</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-zinc-500">업종 화기 취급 등급</label>
                  <select
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-800 focus:outline-hidden"
                  >
                    <option value="cafe">테이크아웃 커피전문점 (비화기)</option>
                    <option value="restaurant">한식/중식 요식업소 (화기 취급)</option>
                    <option value="bakery">제과점/베이커리 (오븐 기기)</option>
                    <option value="retail">무인 편의점/일반 도소매 (일반)</option>
                  </select>
                </div>
              </div>

              {/* Estimate Output */}
              <div className="bg-slate-50 dark:bg-zinc-950 p-5 rounded-xl border border-zinc-100 dark:border-zinc-800 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] tracking-wider uppercase font-black text-zinc-400">Estimated Insurance Premium</span>
                  <div className="space-y-0.5">
                    <span className="text-xs text-zinc-500">예상 월 납입 보험료:</span>
                    <strong className="block text-2xl font-black text-zinc-900 dark:text-zinc-50">{insuranceCost}</strong>
                  </div>
                  <div className="space-y-0.5 text-[10px] text-zinc-500">
                    대인 배상책임: <strong>1.5억원 한도</strong><br />
                    대물 배상책임: <strong>최대 10억원 한도</strong>
                  </div>
                </div>
                <div className="text-[9px] text-zinc-400 mt-4 leading-relaxed">
                  * 2026 다중이용업소 안전관리에 관한 특별법에 따른 의무 가입 규격이며 특약(화재 복구비, 공실 특별 약관) 추가 시 요금이 변동될 수 있습니다.
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
