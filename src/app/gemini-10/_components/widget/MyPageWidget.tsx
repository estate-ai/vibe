"use client";

import { useState } from "react";
import { initialSavedReports, SavedReport } from "../fixture/data";
import { FileText, Calendar, ShieldCheck, Landmark, CheckSquare, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function MyPageWidget() {
  const [reports] = useState<SavedReport[]>(initialSavedReports);
  const [activeSubTab, setActiveSubTab] = useState<"workspace" | "tools">("workspace");

  // Startup Checklist state
  const [checklist, setChecklist] = useState([
    { id: 1, text: "창업 적성 및 온보딩 분석 완료", done: true },
    { id: 2, text: "희망 상권 월세 및 보증금 시세 검토", done: true },
    { id: 3, text: "경쟁사 현황 지도 필터링 및 RAG 문의", done: false },
    { id: 4, text: "소상공인 대출 한도 심사 및 한도 조회", done: false },
    { id: 5, text: "화재 보험 가입 및 권리관계 계약서 특약 작성", done: false },
  ]);

  // Loan calculator state
  const [loanLimit, setLoanLimit] = useState<number | null>(null);
  const [creditTier, setCreditTier] = useState("1");

  // Fire insurance state
  const [insurancePrem, setInsurancePrem] = useState<number | null>(null);
  const [storeSize, setStoreSize] = useState(15); // pyeong

  const calculateLoan = () => {
    // Mock simulation
    const base = creditTier === "1" ? 12000 : creditTier === "2" ? 8000 : 4000;
    setLoanLimit(base);
  };

  const calculateInsurance = () => {
    // Mock simulation
    setInsurancePrem(storeSize * 2400);
  };

  const toggleCheck = (id: number) => {
    setChecklist(
      checklist.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* HEADER */}
      <div className="border-b-2 border-zinc-950 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono bg-blue-600 text-white px-2 py-0.5 tracking-wider inline-block mb-2">
            ADMIN WORKSPACE
          </span>
          <h1 className="text-2xl font-mono tracking-tight font-extrabold text-zinc-950">
            MY STARTUP CONTROL PANEL
          </h1>
          <p className="text-xs font-mono text-zinc-500 mt-2">
            저장된 분석 리포트 확인, 정책 금융 대출 한도 시뮬레이션, 필수 보험 산출 및 창업 캘린더를 제어합니다.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex border border-zinc-950 rounded-none bg-zinc-50 overflow-hidden font-mono text-xs">
          <button
            onClick={() => setActiveSubTab("workspace")}
            className={`px-4 py-2 font-bold transition-all rounded-none border-r border-zinc-950 ${
              activeSubTab === "workspace" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:text-zinc-950 bg-white"
            }`}
          >
            SAVED REPORTS & TASK
          </button>
          <button
            onClick={() => setActiveSubTab("tools")}
            className={`px-4 py-2 font-bold transition-all rounded-none ${
              activeSubTab === "tools" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:text-zinc-950 bg-white"
            }`}
          >
            FINANCE & INSURANCE
          </button>
        </div>
      </div>

      {activeSubTab === "workspace" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left/Middle: Saved Reports */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h2 className="text-xs font-mono font-extrabold text-zinc-400 flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-600" />
              SAVED AI REPORTS (보관된 상권 분석 보고서)
            </h2>

            {reports.length === 0 ? (
              <div className="border border-zinc-300 p-8 text-center text-xs text-zinc-400 font-mono">
                보관된 보고서가 없습니다. 지도 탭에서 AI 리포트 생성을 진행해보세요.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="border border-zinc-950 p-6 bg-white hover:border-blue-600 transition-colors rounded-none flex flex-col gap-4"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-[9px] font-mono bg-zinc-100 border border-zinc-300 px-1 text-zinc-600 font-bold">
                            {rep.userType}
                          </span>
                          <span className="text-[9px] font-mono text-zinc-400">{rep.date}</span>
                        </div>
                        <h3 className="text-sm font-extrabold text-zinc-950 leading-snug">
                          {rep.title}
                        </h3>
                      </div>
                      <span className="text-xs font-mono font-bold text-blue-600 bg-zinc-50 border border-zinc-200 px-2 py-0.5">
                        {rep.districtName.split(" ")[0]}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500 leading-relaxed font-mono">
                      {rep.summary}
                    </p>

                    <div className="flex justify-between items-center border-t border-zinc-100 pt-4 mt-1">
                      <div className="text-[10px] font-mono text-zinc-400">
                        희망업종: <span className="text-zinc-950 font-bold">{rep.sector}</span> | 예산:{" "}
                        <span className="text-zinc-950 font-bold">{rep.targetBudget}</span>
                      </div>

                      <Link
                        href={`/gemini-10/report?id=${rep.id}`}
                        className="text-xs font-mono font-bold text-zinc-950 hover:text-blue-600 flex items-center gap-1"
                      >
                        READ FULL REPORT
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Checklist & Calendar */}
          <div className="flex flex-col gap-6">
            
            {/* Checklist */}
            <div className="border border-zinc-950 p-5 bg-zinc-50 rounded-none">
              <h3 className="text-xs font-mono font-extrabold text-zinc-950 flex items-center gap-2 mb-4 border-b border-zinc-200 pb-2">
                <CheckSquare className="h-4 w-4 text-blue-600" />
                STARTUP CHECKLIST
              </h3>
              <div className="flex flex-col gap-2.5">
                {checklist.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className="flex items-center gap-3 text-left w-full group rounded-none"
                  >
                    <div
                      className={`h-4 w-4 border border-zinc-950 flex items-center justify-center shrink-0 ${
                        item.done ? "bg-zinc-950" : "bg-white"
                      }`}
                    >
                      {item.done && <span className="text-[9px] text-white font-extrabold font-sans">✓</span>}
                    </div>
                    <span
                      className={`text-xs font-mono transition-colors ${
                        item.done ? "text-zinc-400 line-through" : "text-zinc-950 group-hover:text-blue-600"
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Calendar Mockup */}
            <div className="border border-zinc-950 p-5 bg-white rounded-none">
              <h3 className="text-xs font-mono font-extrabold text-zinc-950 flex items-center gap-2 mb-3 border-b border-zinc-200 pb-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                STARTUP CALENDAR
              </h3>
              <div className="grid grid-cols-7 gap-1 text-center font-mono text-[9px] text-zinc-400 mb-2">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="grid grid-cols-7 gap-1 font-mono text-[10px]">
                {Array.from({ length: 30 }, (_, i) => {
                  const day = i + 1;
                  const isSpecial = day === 14 || day === 28;
                  return (
                    <div
                      key={day}
                      className={`h-7 flex items-center justify-center border ${
                        isSpecial
                          ? "border-blue-600 bg-blue-600 text-white font-extrabold"
                          : "border-zinc-200 text-zinc-800"
                      }`}
                      title={isSpecial ? "정기 컨설팅 일정" : ""}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex gap-2 items-center">
                <span className="h-2 w-2 bg-blue-600 inline-block" />
                <span className="text-[9px] font-mono text-zinc-500 font-bold">14일, 28일 AI 사후 매칭 진단 회의</span>
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* Tools sub tab */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Loan Limit check */}
          <div className="border border-zinc-950 p-6 bg-white rounded-none flex flex-col gap-4">
            <h3 className="text-xs font-mono font-extrabold text-zinc-950 flex items-center gap-2 border-b border-zinc-200 pb-3">
              <Landmark className="h-5 w-5 text-blue-600" />
              GOVERNMENT STARTUP LOAN LIMIT (대출 한도 모의조회)
            </h3>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-zinc-500">개인 신용 평가 등급 선택</label>
              <select
                value={creditTier}
                onChange={(e) => setCreditTier(e.target.value)}
                className="w-full h-10 px-3 border border-zinc-950 bg-white text-xs font-bold text-zinc-950 outline-none rounded-none"
              >
                <option value="1">1~2등급 (우수 신용 창업가)</option>
                <option value="2">3~5등급 (일반 신용 소상공인)</option>
                <option value="3">6등급 이하 (저신용 및 우대 대상)</option>
              </select>
            </div>

            <button
              onClick={calculateLoan}
              className="w-full bg-zinc-950 hover:bg-blue-600 text-white font-mono text-xs font-bold py-3 transition-colors rounded-none"
            >
              CALCULATE ESTIMATE LIMIT
            </button>

            {loanLimit !== null && (
              <div className="border border-zinc-950 bg-zinc-50 p-4 font-mono text-center mt-2">
                <span className="block text-[10px] text-zinc-400 mb-1">예상 대출 보증 한도</span>
                <span className="text-xl font-extrabold text-blue-600">최대 {loanLimit.toLocaleString()}만원</span>
                <p className="text-[9px] text-zinc-400 mt-2">
                  *본 평가는 모의 결과이며 실제 소상공인시장진흥공단 심사결과와 다를 수 있습니다.
                </p>
              </div>
            )}
          </div>

          {/* Fire Insurance calculator */}
          <div className="border border-zinc-950 p-6 bg-white rounded-none flex flex-col gap-4">
            <h3 className="text-xs font-mono font-extrabold text-zinc-950 flex items-center gap-2 border-b border-zinc-200 pb-3">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              FIRE INSURANCE PREMIUM ESTIMATOR (화재 보험 예상 계산기)
            </h3>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-zinc-500">매장 면적 선택 (평수)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={storeSize}
                  onChange={(e) => setStoreSize(Math.max(1, Number(e.target.value)))}
                  className="w-full h-10 px-3 border border-zinc-950 bg-white text-xs font-bold text-zinc-950 outline-none rounded-none"
                />
                <span className="flex items-center text-xs font-mono text-zinc-500 px-2">평</span>
              </div>
            </div>

            <button
              onClick={calculateInsurance}
              className="w-full bg-zinc-950 hover:bg-blue-600 text-white font-mono text-xs font-bold py-3 transition-colors rounded-none"
            >
              CALCULATE INSURANCE PREMIUM
            </button>

            {insurancePrem !== null && (
              <div className="border border-zinc-950 bg-zinc-50 p-4 font-mono text-center mt-2">
                <span className="block text-[10px] text-zinc-400 mb-1">예상 연간 화재 소멸형 보험료</span>
                <span className="text-xl font-extrabold text-blue-600">월 {insurancePrem.toLocaleString()}원선</span>
                <p className="text-[9px] text-zinc-400 mt-2">
                  *요식업 기준 산출 결과이며 시설 보증 특약 추가 여부에 따라 달라질 수 있습니다.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
