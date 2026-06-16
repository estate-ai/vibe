"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  
  FileText,
  Calendar,
  CheckSquare,
  Calculator,
  Flame,
  FileCode,
  Trash2,
  ExternalLink,
  ChevronRight,
  
  Coins
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../_components/ui/card";
import { Button } from "../_components/ui/button";
import { personaResults } from "../_components/fixture/data";

interface SavedReport {
  id: string;
  title: string;
  date: string;
  avgSales: number;
  survivalRate: number;
  desc: string;
}

export default function MyPage() {
  const [userPersona, setUserPersona] = useState<string | null>(null);
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  
  // Checklist states
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    step1: true,
    step2: false,
    step3: false,
    step4: false,
    step5: false,
    step6: false
  });

  // Calculators states
  const [creditScore, setCreditScore] = useState<number>(750);
  const [desiredLoan, setDesiredLoan] = useState<number>(5000); // in Ten Thousand KRW (만 원)
  const [shopArea, setShopArea] = useState<number>(15); // in 평
  const [sectorType, setSectorType] = useState<string>("cafe");

  useEffect(() => {
    // Load persona
    const savedPersona = localStorage.getItem("g14_persona");
    if (savedPersona && personaResults[savedPersona]) {
      setUserPersona(savedPersona);
    }

    // Load saved reports
    const existingRaw = localStorage.getItem("g14_saved_reports");
    if (existingRaw) {
      setSavedReports(JSON.parse(existingRaw));
    }
  }, []);

  // Delete saved report
  const handleDeleteReport = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = savedReports.filter((r) => r.id !== id);
    setSavedReports(updated);
    localStorage.setItem("g14_saved_reports", JSON.stringify(updated));
  };

  // Toggle checklist item
  const handleToggleChecklist = (key: string) => {
    setChecklist((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Calculate Loan Limit Estimation
  const calcLoanLimit = () => {
    // Simple mock logic: credit score * factor
    let factor = 10; // 만원
    if (creditScore > 900) factor = 18;
    else if (creditScore > 800) factor = 14;
    else if (creditScore > 700) factor = 10;
    else factor = 5;

    const limit = creditScore * factor;
    const rate = Math.max(3.2, 8.5 - (creditScore - 500) * 0.01).toFixed(2);
    
    return {
      limit: Math.min(desiredLoan, Math.round(limit)),
      rate
    };
  };

  // Calculate Fire Insurance Premium Estimation
  const calcInsurance = () => {
    // Area * base rate depending on sector
    let baseRate = 1200; // KRW per 평
    if (sectorType === "pub") baseRate = 2200;
    else if (sectorType === "restaurant") baseRate = 1800;
    
    const monthlyPremium = Math.round(shopArea * baseRate);
    const liabilityCoverage = 15000; // 1억 5천만원 한도 고정

    return {
      premium: monthlyPremium.toLocaleString(),
      coverage: liabilityCoverage.toLocaleString()
    };
  };

  const personaInfo = userPersona ? personaResults[userPersona] : null;
  const loanResult = calcLoanLimit();
  const insuranceResult = calcInsurance();

  return (
    <div className="flex-1 bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Page title */}
        <div className="border-b border-zinc-200 pb-5 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-black text-zinc-950 tracking-tight">개인 창업 대시보드</h1>
            <p className="text-xs text-zinc-500 mt-1">
              내 성향 타워, 보관 중인 AI 상권 리포트, 그리고 창업 준비 단계를 종합 관리합니다.
            </p>
          </div>
          <span className="text-[10px] font-mono bg-zinc-200 text-zinc-700 px-2 py-0.5 border border-zinc-300 font-bold uppercase tracking-wider">
            STATION_V14_PRO
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT & CENTER COLUMNS */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            
            {/* 1. Saved Reports Browser (File Browser Style) */}
            <Card className="border border-zinc-200 shadow-sm">
              <CardHeader className="bg-zinc-50">
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  <CardTitle className="text-sm font-bold text-zinc-950">보관된 상권 리포트 보관함</CardTitle>
                </div>
                <CardDescription className="text-xs text-zinc-400">
                  내가 수집한 서울 주요 행정동의 AI 분석 결과입니다. 클릭하여 정밀 검토 및 인쇄할 수 있습니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-5">
                {savedReports.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-zinc-200/80 bg-zinc-50/50">
                    <FileCode className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-zinc-500">아직 저장된 상권 리포트가 없습니다.</p>
                    <Link href="/gemini-14/map" className="inline-block mt-4">
                      <Button className="text-xs font-bold py-2 px-3">
                        지도에서 상권 분석하기
                      </Button>
                    </Link>
                  </div>
                ) : (
                  /* File Browser Grid */
                  <div className="grid sm:grid-cols-2 gap-4">
                    {savedReports.map((report) => (
                      <Link
                        key={report.id}
                        href={`/gemini-14/report?district=${report.id}`}
                        className="group relative block p-4 border border-zinc-250 hover:border-indigo-600 bg-white shadow-sm transition-all duration-200"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-indigo-50 border border-indigo-100 text-indigo-600 flex-shrink-0">
                            <FileText className="w-6 h-6" />
                          </div>
                          
                          <div className="flex-1 min-w-0 pr-6">
                            <span className="block text-xs font-bold text-zinc-950 group-hover:text-indigo-600 transition-colors truncate">
                              {report.title}
                            </span>
                            <span className="block text-[10px] font-mono text-zinc-400 mt-0.5">
                              저장일: {report.date}
                            </span>
                            
                            <div className="flex items-center gap-4 mt-3 pt-2 border-t border-zinc-100 text-[10px] font-mono">
                              <div>
                                <span className="text-zinc-400 block text-[8px]">월 매출</span>
                                <span className="font-bold text-zinc-800">
                                  {report.avgSales.toLocaleString()}만원
                                </span>
                              </div>
                              <div>
                                <span className="text-zinc-400 block text-[8px]">F&B 생존율</span>
                                <span className="font-bold text-emerald-600">
                                  {report.survivalRate}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Delete trigger */}
                        <button
                          onClick={(e) => handleDeleteReport(report.id, e)}
                          className="absolute top-3 right-3 text-zinc-400 hover:text-red-600 hover:bg-red-50 p-1 border border-transparent hover:border-red-100 cursor-pointer transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 2. Startup Checklist & Milestone Calendar */}
            <div className="grid sm:grid-cols-2 gap-6">
              
              {/* Checklist */}
              <Card className="border border-zinc-200">
                <CardHeader className="p-5 border-b border-zinc-100 bg-zinc-50">
                  <div className="flex items-center gap-1.5">
                    <CheckSquare className="w-4 h-4 text-indigo-600" />
                    <CardTitle className="text-sm font-bold text-zinc-950">창업 실무 준비 체크리스트</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-5 flex flex-col gap-3">
                  {[
                    { key: "step1", text: "상권 타워 및 성향 분석 완료" },
                    { key: "step2", text: "희망 매장 임대차 계약서 조항 검토" },
                    { key: "step3", text: "중기부 소상공인 정책자금 상담" },
                    { key: "step4", text: "사업자 등록증 발급 및 전용 계좌 개설" },
                    { key: "step5", text: "가게 화재 보험 요율 비교 및 가입" },
                    { key: "step6", text: "위생 교육 이수 및 영업 신고증 수령" }
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-start gap-2.5 p-2 hover:bg-zinc-50 cursor-pointer border border-zinc-100"
                    >
                      <input
                        type="checkbox"
                        checked={checklist[item.key]}
                        onChange={() => handleToggleChecklist(item.key)}
                        className="rounded-none border-zinc-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 mt-0.5"
                      />
                      <span
                        className={`text-xs font-semibold ${
                          checklist[item.key] ? "line-through text-zinc-400" : "text-zinc-700"
                        }`}
                      >
                        {item.text}
                      </span>
                    </label>
                  ))}
                </CardContent>
              </Card>

              {/* Milestone Calendar */}
              <Card className="border border-zinc-200">
                <CardHeader className="p-5 border-b border-zinc-100 bg-zinc-50">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-indigo-600" />
                    <CardTitle className="text-sm font-bold text-zinc-950">창업 일정 캘린더 (Milestones)</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-5 flex flex-col gap-3 font-mono text-[11px] leading-relaxed">
                  <div className="border-l-2 border-indigo-600 pl-3 py-0.5">
                    <span className="font-bold text-zinc-400 block text-[9px]">D-30: 예산 및 대출</span>
                    <p className="font-bold text-zinc-800">예산 한도 산정 및 보증서 발급 상담</p>
                  </div>
                  <div className="border-l-2 border-indigo-600 pl-3 py-0.5">
                    <span className="font-bold text-zinc-400 block text-[9px]">D-20: 점포 계약</span>
                    <p className="font-bold text-zinc-800">핵심 상권 권리금 협상 및 계약 날인</p>
                  </div>
                  <div className="border-l-2 border-zinc-300 pl-3 py-0.5">
                    <span className="font-bold text-zinc-400 block text-[9px]">D-15: 매장 실측</span>
                    <p className="font-bold text-zinc-600">인테리어 소방 시설물 규격 도면 실사</p>
                  </div>
                  <div className="border-l-2 border-zinc-300 pl-3 py-0.5">
                    <span className="font-bold text-zinc-400 block text-[9px]">D-5: 원자재 입고</span>
                    <p className="font-bold text-zinc-600">초도 원부자재 가맹사 발주 및 입고</p>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>

          {/* RIGHT SIDEBAR: Persona Profile & Calculators */}
          <div className="flex flex-col gap-8">
            
            {/* 1. Onboarding Result Card */}
            <Card className="border border-zinc-200 shadow-sm">
              <CardHeader className="bg-indigo-600 text-white p-5">
                <span className="text-[9px] font-mono font-bold tracking-widest text-indigo-100 uppercase">
                  USER TOWER PROFILE
                </span>
                <CardTitle className="text-base font-black mt-1">
                  {personaInfo ? personaInfo.title : "성향 정보 미등록"}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="p-5 text-xs text-zinc-600 leading-relaxed">
                {personaInfo ? (
                  <>
                    <p className="mb-4 bg-zinc-50 border border-zinc-200 p-3">
                      {personaInfo.desc}
                    </p>
                    
                    <h4 className="font-bold text-zinc-900 mb-1">추천 업종분류</h4>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {personaInfo.recommendedSectors.map((s, idx) => (
                        <span key={idx} className="bg-zinc-100 border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-800 font-bold">
                          {s}
                        </span>
                      ))}
                    </div>
                    
                    <Link href="/gemini-14/onboarding" className="block text-center mt-2">
                      <Button variant="outline" className="w-full text-xs font-semibold py-2">
                        성향분석 다시하기
                      </Button>
                    </Link>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-zinc-500 mb-4 leading-normal">
                      간단한 성향 분석 테스트를 받으시면 최적의 프랜차이즈 후보 브랜드 목록이 도출됩니다.
                    </p>
                    <Link href="/gemini-14/onboarding" className="block">
                      <Button className="w-full text-xs font-bold py-2">
                        테스트 시작하기
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 2. Micro Calculators */}
            <Card className="border border-zinc-200 shadow-sm">
              <CardHeader className="bg-zinc-50">
                <div className="flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-indigo-600" />
                  <CardTitle className="text-sm font-bold text-zinc-950">간이 금융 시뮬레이터</CardTitle>
                </div>
              </CardHeader>
              
              <CardContent className="p-5 flex flex-col gap-6 text-xs">
                
                {/* Loan Calculator */}
                <div className="border-b border-zinc-100 pb-5">
                  <h4 className="font-bold text-zinc-900 mb-3 flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-indigo-600" />
                    1. 정책 대출 한도 조회
                  </h4>
                  
                  <div className="flex flex-col gap-3 font-mono">
                    <div>
                      <label className="block text-[9px] text-zinc-400 mb-1">
                        희망 대출액: {(desiredLoan).toLocaleString()}만 원
                      </label>
                      <input
                        type="range"
                        min="1000"
                        max="20000"
                        step="1000"
                        value={desiredLoan}
                        onChange={(e) => setDesiredLoan(Number(e.target.value))}
                        className="w-full accent-indigo-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] text-zinc-400 mb-1">
                        신용평점 점수: {creditScore}점
                      </label>
                      <input
                        type="range"
                        min="400"
                        max="1000"
                        step="10"
                        value={creditScore}
                        onChange={(e) => setCreditScore(Number(e.target.value))}
                        className="w-full accent-indigo-600"
                      />
                    </div>

                    <div className="bg-zinc-50 border border-zinc-200 p-2.5 mt-2 flex justify-between items-center text-[10px]">
                      <div>
                        <span className="text-zinc-400 block text-[8px]">예상 한도</span>
                        <span className="font-bold text-zinc-900">
                          {loanResult.limit.toLocaleString()}만 원
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-zinc-400 block text-[8px]">예상 금리</span>
                        <span className="font-bold text-indigo-600">
                          연 {loanResult.rate}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fire Insurance Calculator */}
                <div>
                  <h4 className="font-bold text-zinc-900 mb-3 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-red-500" />
                    2. 화재 안심 보험료 조회
                  </h4>
                  
                  <div className="flex flex-col gap-3 font-mono">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] text-zinc-400 mb-1">
                          전용 면적 (평)
                        </label>
                        <input
                          type="number"
                          value={shopArea}
                          onChange={(e) => setShopArea(Math.max(1, Number(e.target.value)))}
                          className="w-full p-2 bg-white border border-zinc-200 text-xs text-zinc-800 focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] text-zinc-400 mb-1">
                          점포 세부 업종
                        </label>
                        <select
                          value={sectorType}
                          onChange={(e) => setSectorType(e.target.value)}
                          className="w-full p-2 bg-white border border-zinc-200 text-xs text-zinc-800 focus:outline-none focus:border-indigo-600"
                        >
                          <option value="cafe">일반 카페 / 제과점</option>
                          <option value="restaurant">일반 요식업 (가스사용)</option>
                          <option value="pub">요리 주점 / 펍</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-zinc-50 border border-zinc-200 p-2.5 mt-2 flex justify-between items-center text-[10px]">
                      <div>
                        <span className="text-zinc-400 block text-[8px]">예상 보험료</span>
                        <span className="font-bold text-zinc-900">
                          월 {insuranceResult.premium} 원
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-zinc-400 block text-[8px]">대인/대물 한도</span>
                        <span className="font-bold text-emerald-600">
                          최대 {insuranceResult.coverage}만 원
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              </CardContent>
            </Card>

          </div>

        </div>

      </div>
    </div>
  );
}
