"use client";

import React, { useState } from "react";
import Link from "next/link";

interface SavedReport {
  id: string;
  districtId: string;
  districtName: string;
  focusArea: string;
  customNotes: string;
  createdAt: string;
}

interface ChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  dueDate: string;
}

export default function MyPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "calendar" | "tools">("profile");
  const [userProfile] = useState<{
    persona: { badge: string; title: string; desc: string; budgetLevel: string };
    timestamp: string;
  } | null>(() => {
    if (typeof window === "undefined") return null;
    const profile = localStorage.getItem("user_onboarding_result");
    return profile ? JSON.parse(profile) : null;
  });
  const [savedReports, setSavedReports] = useState<SavedReport[]>(() => {
    if (typeof window === "undefined") return [];
    const reports = localStorage.getItem("saved_ai_reports");
    return reports ? JSON.parse(reports) : [];
  });
  
  // Checklist State
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: "c1", task: "상가 임대차 계약서 공정성 검토 완료", completed: true, dueDate: "2026-06-20" },
    { id: "c2", task: "일반음식점 위생 교육 이수 및 수료증 수령", completed: false, dueDate: "2026-06-25" },
    { id: "c3", task: "관할 세무서 사업자등록 신청", completed: false, dueDate: "2026-07-02" },
    { id: "c4", task: "매장 간판 허가 신청 및 인테리어 시공 관리", completed: false, dueDate: "2026-07-10" },
    { id: "c5", task: "상가 화재 및 영업배상 책임보험 설계 및 가입", completed: false, dueDate: "2026-07-15" }
  ]);
  const [newItemText, setNewItemText] = useState("");

  // Loan Calculator States
  const [creditScore, setCreditScore] = useState("등급 1-2등급 (우량)");
  const [monthlySalesEst, setMonthlySalesEst] = useState(3000);
  const [calculatedLoan, setCalculatedLoan] = useState<number | null>(null);

  // Insurance Calculator States
  const [sectorType, setSectorType] = useState("일반음식점");
  const [storeSize, setStoreSize] = useState(66); // m2
  const [calculatedPremium, setCalculatedPremium] = useState<number | null>(null);

  // Handle Checklist Toggles
  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const handleAddCheckItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    const newItem: ChecklistItem = {
      id: `task_${Date.now()}`,
      task: newItemText,
      completed: false,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
    };
    setChecklist(prev => [...prev, newItem]);
    setNewItemText("");
  };

  // Delete Saved Report
  const handleDeleteReport = (id: string) => {
    const updated = savedReports.filter(r => r.id !== id);
    setSavedReports(updated);
    localStorage.setItem("saved_ai_reports", JSON.stringify(updated));
  };

  // Loan calculator submit
  const handleCalculateLoan = (e: React.FormEvent) => {
    e.preventDefault();
    let base = 3000; // base loan in ten thousand KRW
    if (creditScore.includes("1-2")) base = 8000;
    else if (creditScore.includes("3-4")) base = 5000;
    
    // Add portion based on sales forecast
    const extra = Math.round(monthlySalesEst * 1.5);
    setCalculatedLoan(base + extra);
  };

  // Insurance calculator submit
  const handleCalculatePremium = (e: React.FormEvent) => {
    e.preventDefault();
    let multiplier = 120; // KRW per m2
    if (sectorType === "치킨/호프" || sectorType === "요리주점") multiplier = 180; // higher fire risk
    else if (sectorType === "무인사진관") multiplier = 90;

    const baseCost = storeSize * multiplier;
    setCalculatedPremium(Math.round(baseCost + 8000)); // base insurance cost
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto px-4 py-8 sm:py-12 w-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 pb-5 mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-950">내 창업 워크스페이스</h1>
          <p className="text-xs text-zinc-400 mt-1">저장한 상권 분석 자료와 창업 단계별 일정을 체계적으로 보관합니다.</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/gemini-1/onboarding"
            className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl transition-colors shadow-sm"
          >
            성향 분석 다시하기 🧭
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-100 text-xs font-bold mb-6">
        <button
          onClick={() => setActiveTab("profile")}
          className={`pb-3 pr-6 text-left border-b-2 transition-all ${
            activeTab === "profile" ? "border-blue-600 text-blue-600 font-extrabold" : "border-transparent text-zinc-400 hover:text-zinc-600"
          }`}
        >
          📂 저장한 리포트 & 프로필
        </button>
        <button
          onClick={() => setActiveTab("calendar")}
          className={`pb-3 px-6 text-left border-b-2 transition-all ${
            activeTab === "calendar" ? "border-blue-600 text-blue-600 font-extrabold" : "border-transparent text-zinc-400 hover:text-zinc-600"
          }`}
        >
          📅 창업 준비 캘린더
        </button>
        <button
          onClick={() => setActiveTab("tools")}
          className={`pb-3 pl-6 text-left border-b-2 transition-all ${
            activeTab === "tools" ? "border-blue-600 text-blue-600 font-extrabold" : "border-transparent text-zinc-400 hover:text-zinc-600"
          }`}
        >
          💰 대출 한도 & 화재 보험
        </button>
      </div>

      {/* TAB 1: PROFILE & SAVED REPORTS */}
      {activeTab === "profile" && (
        <div className="space-y-8">
          {/* User Persona Tower Block */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-6 shadow-xs">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">현재 나의 창업 성향 타워</h3>
            {userProfile ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                    {userProfile.persona.badge}
                  </span>
                  <h4 className="text-lg font-bold text-zinc-950 mt-2">{userProfile.persona.title}</h4>
                  <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed max-w-xl">{userProfile.persona.desc}</p>
                </div>
                <div className="bg-zinc-50 p-4 rounded-xl text-xs space-y-1.5 min-w-[180px]">
                  <div>
                    <span className="text-zinc-400 font-medium">검토 자본금:</span>
                    <span className="font-bold text-zinc-800 ml-1.5">{userProfile.persona.budgetLevel}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 font-medium">진단 일시:</span>
                    <span className="font-bold text-zinc-800 ml-1.5">{new Date(userProfile.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-xs text-zinc-400 mb-4">아직 진단 완료된 성향 정보가 없습니다. 온보딩 질문을 완료해 보세요!</p>
                <Link
                  href="/gemini-1/onboarding"
                  className="inline-flex text-xs font-semibold bg-zinc-900 text-white px-4 py-2 rounded-lg hover:bg-zinc-800 transition-colors"
                >
                  온보딩 시작하기 🧭
                </Link>
              </div>
            )}
          </div>

          {/* Saved Reports Grid */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">보관된 상권 분석 보고서</h3>
            {savedReports.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {savedReports.map((report) => (
                  <div
                    key={report.id}
                    className="bg-white border border-zinc-100 rounded-xl p-5 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                          {report.focusArea === "standard" ? "기본" :
                           report.focusArea === "survival" ? "생존안전" :
                           report.focusArea === "sales" ? "매출성장" : "SWOT전략"}
                        </span>
                        <button
                          onClick={() => handleDeleteReport(report.id)}
                          className="text-zinc-300 hover:text-red-500 transition-colors text-xs font-bold"
                        >
                          삭제 ✕
                        </button>
                      </div>
                      <h4 className="mt-3 font-bold text-zinc-900 text-sm">[{report.districtName}] 창업 타당성 AI 종합 보고서</h4>
                      <p className="text-[11px] text-zinc-400 mt-1">저장 일시: {report.createdAt}</p>
                      {report.customNotes && (
                        <p className="text-xs text-zinc-500 mt-3 bg-zinc-50 p-2 rounded border border-zinc-100 italic line-clamp-2">
                          &ldquo;{report.customNotes}&rdquo;
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/gemini-1/report?district=${report.districtId}`}
                      className="mt-5 text-center text-xs font-bold border border-zinc-200 text-zinc-700 hover:border-blue-500 hover:text-blue-600 py-2 rounded-lg transition-colors bg-white block"
                    >
                      보고서 열어보기 📝
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-zinc-150 border-dashed rounded-xl p-8 text-center text-xs text-zinc-400">
                아직 보관된 AI 리포트가 없습니다. 상권 지도 대시보드에서 분석 결과 리포트를 작성 및 저장할 수 있습니다.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STARTUP CALENDAR & CHECKLIST */}
      {activeTab === "calendar" && (
        <div className="space-y-6">
          <div className="bg-white border border-zinc-100 rounded-2xl p-6 shadow-xs">
            <h3 className="text-sm font-bold text-zinc-800 mb-2">창업 오픈 카운트다운 일정표</h3>
            <p className="text-xs text-zinc-400 mb-6">임대차 계약부터 정식 사업자 발급, 오픈 직전 점검까지 한눈에 체크리스트로 관리합니다.</p>

            {/* Checklist items */}
            <div className="space-y-3">
              {checklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`flex items-center justify-between p-3.5 border rounded-xl cursor-pointer transition-all ${
                    item.completed
                      ? "bg-zinc-50 border-zinc-100 opacity-60 line-through text-zinc-400"
                      : "bg-white border-zinc-200 text-zinc-800 hover:border-blue-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] font-bold ${
                      item.completed ? "bg-blue-600 border-blue-600 text-white" : "border-zinc-300"
                    }`}>
                      {item.completed ? "✓" : ""}
                    </span>
                    <span className="text-xs font-semibold">{item.task}</span>
                  </div>
                  <span className="text-[10px] bg-zinc-100 text-zinc-500 px-2 py-0.5 rounded-full font-mono">
                    기한: {item.dueDate}
                  </span>
                </div>
              ))}
            </div>

            {/* Add task form */}
            <form onSubmit={handleAddCheckItem} className="mt-6 flex gap-2 pt-5 border-t border-zinc-100">
              <input
                type="text"
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                placeholder="일정에 추가할 준비 항목을 입력해 주세요."
                className="flex-1 text-xs border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
              >
                일정 추가
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: FINANCIAL & INSURANCE TOOLS */}
      {activeTab === "tools" && (
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Tool 1: Loan Limit Calculator */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-2">
                🏦 창업 정책 및 신용 대출 한도 예측
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                현재 신용 등급과 예상 매출 규모에 따른 최대 금융 연계 대출 한도를 약식 모의계산해 봅니다.
              </p>

              <form onSubmit={handleCalculateLoan} className="space-y-4 mt-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 block uppercase">내 신용등급 수준</label>
                  <select
                    value={creditScore}
                    onChange={(e) => setCreditScore(e.target.value)}
                    className="w-full text-xs p-2.5 border border-zinc-200 rounded-lg outline-none bg-white font-medium"
                  >
                    <option value="등급 1-2등급 (우량)">우량 (1~2등급)</option>
                    <option value="등급 3-4등급 (보통)">보통 (3~4등급)</option>
                    <option value="등급 5등급 이하 (취약)">일반 (5등급 이하)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 block uppercase">예상 매장 월 매출액 (만원)</label>
                  <input
                    type="number"
                    value={monthlySalesEst}
                    onChange={(e) => setMonthlySalesEst(Number(e.target.value))}
                    className="w-full text-xs p-2.5 border border-zinc-200 rounded-lg outline-none focus:border-blue-500 font-semibold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 rounded-lg transition-colors"
                >
                  대출 가능 예상 한도 산출
                </button>
              </form>
            </div>

            {calculatedLoan !== null && (
              <div className="mt-6 pt-4 border-t border-zinc-100 bg-blue-50/20 p-3 rounded-lg text-center">
                <span className="text-[10px] text-zinc-400 font-semibold block">예상 최대 소상공인 대출 한도</span>
                <span className="text-base font-black text-blue-600 mt-1 block">
                  {calculatedLoan.toLocaleString()} 만원
                </span>
                <p className="text-[9px] text-zinc-400 mt-1 leading-normal">
                  * 실제 한도는 금융 기관 신용평가 및 보증재단 심사 승인 요건에 따라 다릅니다.
                </p>
              </div>
            )}
          </div>

          {/* Tool 2: Fire Insurance Calculator */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-2">
                🔥 상가 화재 및 영업배상 책임보험 설계
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                업종 화재 리스크와 매장 크기에 따른 필수 의무 화재보험료 월 납입 한도를 미리 예측해 봅니다.
              </p>

              <form onSubmit={handleCalculatePremium} className="space-y-4 mt-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 block uppercase">희망 창업 업종 분류</label>
                  <select
                    value={sectorType}
                    onChange={(e) => setSectorType(e.target.value)}
                    className="w-full text-xs p-2.5 border border-zinc-200 rounded-lg outline-none bg-white font-medium"
                  >
                    <option value="일반음식점">일반 음식점 (한식/일식/양식)</option>
                    <option value="치킨/호프">치킨/호프/주점 (화재 위험 높음)</option>
                    <option value="카페/디저트">카페/디저트</option>
                    <option value="무인사진관">무인 사진관 (리테일)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 block uppercase">전용 임대 매장 면적 (㎡)</label>
                  <input
                    type="number"
                    value={storeSize}
                    onChange={(e) => setStoreSize(Number(e.target.value))}
                    className="w-full text-xs p-2.5 border border-zinc-200 rounded-lg outline-none focus:border-blue-500 font-semibold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 rounded-lg transition-colors"
                >
                  월 예상 화재 보험료 산출
                </button>
              </form>
            </div>

            {calculatedPremium !== null && (
              <div className="mt-6 pt-4 border-t border-zinc-100 bg-red-50/20 p-3 rounded-lg text-center">
                <span className="text-[10px] text-zinc-400 font-semibold block">월 예상 납부 보험료</span>
                <span className="text-base font-black text-red-600 mt-1 block">
                  약 {calculatedPremium.toLocaleString()} 원
                </span>
                <p className="text-[9px] text-zinc-400 mt-1 leading-normal">
                  * 대인/대물 배상한도 1억원 기준 산출 금액이며 약관에 따라 세부 조정 가능합니다.
                </p>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
