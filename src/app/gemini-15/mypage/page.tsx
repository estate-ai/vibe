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
  
  // Checklist
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    step1: true,
    step2: false,
    step3: false,
    step4: false,
    step5: false,
    step6: false
  });

  // Calculators state
  const [creditScore, setCreditScore] = useState<number>(750);
  const [desiredLoan, setDesiredLoan] = useState<number>(5000); // 만 원
  const [shopArea, setShopArea] = useState<number>(15); // 평
  const [sectorType, setSectorType] = useState<string>("cafe");

  useEffect(() => {
    // Load persona
    const savedPersona = localStorage.getItem("g15_persona");
    if (savedPersona && personaResults[savedPersona]) {
      setUserPersona(savedPersona);
    }

    // Load reports
    const existingRaw = localStorage.getItem("g15_saved_reports");
    if (existingRaw) {
      setSavedReports(JSON.parse(existingRaw));
    }
  }, []);

  const handleDeleteReport = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = savedReports.filter((r) => r.id !== id);
    setSavedReports(updated);
    localStorage.setItem("g15_saved_reports", JSON.stringify(updated));
  };

  const handleToggleChecklist = (key: string) => {
    setChecklist((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const calcLoanLimit = () => {
    let factor = 10;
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

  const calcInsurance = () => {
    let baseRate = 1200;
    if (sectorType === "pub") baseRate = 2200;
    else if (sectorType === "restaurant") baseRate = 1800;
    
    const monthlyPremium = Math.round(shopArea * baseRate);
    const liabilityCoverage = 15000;

    return {
      premium: monthlyPremium.toLocaleString(),
      coverage: liabilityCoverage.toLocaleString()
    };
  };

  const personaInfo = userPersona ? personaResults[userPersona] : null;
  const loanResult = calcLoanLimit();
  const insuranceResult = calcInsurance();

  return (
    <div className="flex-1 bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8 text-zinc-800">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="border-b border-zinc-200 pb-5 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 tracking-tight">마이 대시보드</h1>
            <p className="text-xs text-zinc-500 mt-1">
              수집한 AI 상권 분석 보고서 목록과 개인 창업 단계를 체계적으로 모니터링합니다.
            </p>
          </div>
          <span className="text-[10px] font-bold bg-blue-50 text-blue-700 rounded-full px-3 py-1 border border-blue-100">
            Enterprise Station
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main sections */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            
            {/* Saved Reports */}
            <Card className="border border-zinc-200/80 shadow-sm">
              <CardHeader className="bg-zinc-50/50">
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4.5 h-4.5 text-blue-600" />
                  <CardTitle className="text-sm font-bold text-zinc-950">보관된 AI 보고서 폴더</CardTitle>
                </div>
                <CardDescription className="text-xs text-zinc-400">
                  지도 분석 단계에서 보관한 상세 상권 보고서 목록입니다. 언제든 다시 열람할 수 있습니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {savedReports.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-zinc-200 bg-zinc-50/30 rounded-xl">
                    <FileCode className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-zinc-500">보관된 상권 리포트가 존재하지 않습니다.</p>
                    <Link href="/gemini-15/map" className="inline-block mt-4">
                      <Button className="text-xs font-semibold py-2 px-4 rounded-lg">
                        지도에서 상권 분석하기
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {savedReports.map((report) => (
                      <Link
                        key={report.id}
                        href={`/gemini-15/report?district=${report.id}`}
                        className="group relative block p-5 border border-zinc-200 rounded-xl hover:border-blue-600 bg-white shadow-sm transition-all duration-150"
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl flex-shrink-0">
                            <FileText className="w-6 h-6" />
                          </div>
                          
                          <div className="flex-1 min-w-0 pr-6">
                            <span className="block text-sm font-bold text-zinc-900 group-hover:text-blue-600 transition-colors truncate">
                              {report.title}
                            </span>
                            <span className="block text-[10px] text-zinc-400 font-medium mt-0.5">
                              발행일: {report.date}
                            </span>
                            
                            <div className="flex items-center gap-4 mt-4 pt-2 border-t border-zinc-100 text-[10px] font-mono">
                              <div>
                                <span className="text-zinc-400 block text-[8px] font-sans font-medium">월평균 매출</span>
                                <span className="font-bold text-zinc-800">
                                  {report.avgSales.toLocaleString()}만원
                                </span>
                              </div>
                              <div>
                                <span className="text-zinc-400 block text-[8px] font-sans font-medium">3년 생존율</span>
                                <span className="font-bold text-emerald-600">
                                  {report.survivalRate}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={(e) => handleDeleteReport(report.id, e)}
                          className="absolute top-4.5 right-4.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 p-1 border border-transparent rounded hover:border-red-100 cursor-pointer transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Checklist & Timelines */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Checklist */}
              <Card className="border border-zinc-200/80 shadow-sm">
                <CardHeader className="p-5 border-b border-zinc-100 bg-zinc-50/50">
                  <div className="flex items-center gap-1.5">
                    <CheckSquare className="w-4.5 h-4.5 text-blue-600" />
                    <CardTitle className="text-sm font-bold text-zinc-950">개업 실무 체크리스트</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-5 flex flex-col gap-2.5">
                  {[
                    { key: "step1", text: "상권 빅데이터 비교 및 업종 적합도 결정" },
                    { key: "step2", text: "점포 임대차 환산보증금 요율 보호선 확인" },
                    { key: "step3", text: "서민 소상공인 정책 대출 금리 심사 신청" },
                    { key: "step4", text: "사업자등록 신고 및 점포 전용 통장 발급" },
                    { key: "step5", text: "화재 안전 보험 설계 요율 산출" },
                    { key: "step6", text: "위생 교육 수료증 및 영업 허가증 접수" }
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-zinc-50 cursor-pointer border border-zinc-100/50"
                    >
                      <input
                        type="checkbox"
                        checked={checklist[item.key]}
                        onChange={() => handleToggleChecklist(item.key)}
                        className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500 w-4 h-4 mt-0.5"
                      />
                      <span
                        className={`text-xs font-semibold leading-relaxed ${
                          checklist[item.key] ? "line-through text-zinc-400" : "text-zinc-700"
                        }`}
                      >
                        {item.text}
                      </span>
                    </label>
                  ))}
                </CardContent>
              </Card>

              {/* Schedule Timeline */}
              <Card className="border border-zinc-200/80 shadow-sm">
                <CardHeader className="p-5 border-b border-zinc-100 bg-zinc-50/50">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4.5 h-4.5 text-blue-600" />
                    <CardTitle className="text-sm font-bold text-zinc-950">창업 단계별 마일스톤 일정</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-5 flex flex-col gap-4 text-xs">
                  <div className="border-l-2 border-blue-600 pl-3.5 py-0.5">
                    <span className="text-[10px] text-zinc-400 block font-semibold">D-30: 예산 설계</span>
                    <p className="font-bold text-zinc-800">창업 기금 한도 산정 및 보증서 발급 상담 완료</p>
                  </div>
                  <div className="border-l-2 border-blue-600 pl-3.5 py-0.5">
                    <span className="text-[10px] text-zinc-400 block font-semibold">D-20: 점포 계약</span>
                    <p className="font-bold text-zinc-800">핵심 상권 권리금 보호선 협상 및 부동산 임대 서명</p>
                  </div>
                  <div className="border-l-2 border-zinc-200 pl-3.5 py-0.5">
                    <span className="text-[10px] text-zinc-400 block font-semibold">D-15: 도면 실측</span>
                    <p className="font-bold text-zinc-500">인테리어 소방 시설물 규격 도면 배치 실측</p>
                  </div>
                  <div className="border-l-2 border-zinc-200 pl-3.5 py-0.5">
                    <span className="text-[10px] text-zinc-400 block font-semibold">D-5: 가맹사 발주</span>
                    <p className="font-bold text-zinc-500">가맹사 원자재 발주 및 위생설비 점검 입고</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="flex flex-col gap-8">
            
            {/* User Profile Summary */}
            <Card className="border border-zinc-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-blue-600 text-white p-5">
                <span className="text-[9px] font-bold tracking-wider text-blue-100 uppercase">
                  나의 창업 성향 타워
                </span>
                <CardTitle className="text-base font-extrabold mt-1">
                  {personaInfo ? personaInfo.title : "등록된 성향이 없습니다"}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="p-5 text-xs text-zinc-600 leading-relaxed">
                {personaInfo ? (
                  <>
                    <p className="mb-4 bg-zinc-50 border border-zinc-200/80 rounded-xl p-3.5">
                      {personaInfo.desc}
                    </p>
                    
                    <h4 className="font-bold text-zinc-900 mb-1.5">추천 매칭 업종</h4>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {personaInfo.recommendedSectors.map((s, idx) => (
                        <span key={idx} className="bg-zinc-100 border border-zinc-200 rounded-lg px-2.5 py-1 text-[10px] text-zinc-800 font-bold">
                          {s}
                        </span>
                      ))}
                    </div>
                    
                    <Link href="/gemini-15/onboarding" className="block text-center mt-2">
                      <Button variant="outline" className="w-full text-xs font-bold py-2 rounded-lg">
                        성향 분석 다시하기
                      </Button>
                    </Link>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-zinc-500 mb-4 leading-normal">
                      성향 테스트를 이수하시면 가맹 브랜드 및 상권 후보군 추천이 자동으로 갱신됩니다.
                    </p>
                    <Link href="/gemini-15/onboarding" className="block">
                      <Button className="w-full text-xs font-bold py-2.5 rounded-lg">
                        테스트 시작하기
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Financial Simulator */}
            <Card className="border border-zinc-200 shadow-sm">
              <CardHeader className="bg-zinc-50/50">
                <div className="flex items-center gap-1.5">
                  <Calculator className="w-4.5 h-4.5 text-blue-600" />
                  <CardTitle className="text-sm font-bold text-zinc-950">창업 실무 시뮬레이터</CardTitle>
                </div>
              </CardHeader>
              
              <CardContent className="p-5 flex flex-col gap-6 text-xs">
                {/* Loan Estimator */}
                <div className="border-b border-zinc-100 pb-5 font-medium">
                  <h4 className="font-bold text-zinc-900 mb-3 flex items-center gap-1">
                    <Coins className="w-4 h-4 text-blue-600" />
                    1. 정책 보증 한도 계산
                  </h4>
                  
                  <div className="flex flex-col gap-3 font-mono">
                    <div>
                      <div className="flex justify-between items-center text-[10px] text-zinc-500 mb-1">
                        <span>희망 융자액:</span>
                        <span className="font-bold text-zinc-850">{(desiredLoan).toLocaleString()}만 원</span>
                      </div>
                      <input
                        type="range"
                        min="1000"
                        max="20000"
                        step="1000"
                        value={desiredLoan}
                        onChange={(e) => setDesiredLoan(Number(e.target.value))}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-[10px] text-zinc-500 mb-1">
                        <span>신용점수 평점:</span>
                        <span className="font-bold text-zinc-850">{creditScore}점</span>
                      </div>
                      <input
                        type="range"
                        min="400"
                        max="1000"
                        step="10"
                        value={creditScore}
                        onChange={(e) => setCreditScore(Number(e.target.value))}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                    </div>

                    <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3 mt-2 flex justify-between items-center text-[11px] font-sans">
                      <div>
                        <span className="text-zinc-400 block text-[8px] font-medium">예상 한도</span>
                        <span className="font-extrabold text-zinc-900">
                          {loanResult.limit.toLocaleString()}만 원
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-zinc-400 block text-[8px] font-medium">우대 금리</span>
                        <span className="font-extrabold text-blue-600">
                          연 {loanResult.rate}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Insurance Estimator */}
                <div className="font-medium">
                  <h4 className="font-bold text-zinc-900 mb-3 flex items-center gap-1">
                    <Flame className="w-4 h-4 text-red-500" />
                    2. 화재 안심 공제료 계산
                  </h4>
                  
                  <div className="flex flex-col gap-3 font-mono">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] text-zinc-450 mb-1 font-sans font-bold">
                          실평수 (평)
                        </label>
                        <input
                          type="number"
                          value={shopArea}
                          onChange={(e) => setShopArea(Math.max(1, Number(e.target.value)))}
                          className="w-full p-2 bg-white border border-zinc-200 rounded-lg text-xs text-zinc-800 focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] text-zinc-450 mb-1 font-sans font-bold">
                          점포 세부 업종
                        </label>
                        <select
                          value={sectorType}
                          onChange={(e) => setSectorType(e.target.value)}
                          className="w-full p-2 bg-white border border-zinc-200 rounded-lg text-xs text-zinc-800 focus:outline-none focus:border-blue-600"
                        >
                          <option value="cafe">일반 카페 / 커피숍</option>
                          <option value="restaurant">가스 사용 요식업</option>
                          <option value="pub">주점 / 요리대폿집</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3 mt-2 flex justify-between items-center text-[11px] font-sans">
                      <div>
                        <span className="text-zinc-400 block text-[8px] font-medium">예상 공제료</span>
                        <span className="font-extrabold text-zinc-900">
                          월 {insuranceResult.premium} 원
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-zinc-400 block text-[8px] font-medium">최대 보장액</span>
                        <span className="font-extrabold text-emerald-600">
                          {insuranceResult.coverage}만 원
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
