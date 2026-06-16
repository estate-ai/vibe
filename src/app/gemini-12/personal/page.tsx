"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  FileText, CheckSquare, ShieldCheck, 
  RefreshCw, Landmark 
} from "lucide-react";
import { SAVED_REPORTS, SavedReport } from "../_components/fixture/fixture";

export default function Gemini12PersonalPage() {
  const [reports, setReports] = useState<SavedReport[]>(SAVED_REPORTS);
  
  // Dynamic checklist states
  const [checklist, setChecklist] = useState([
    { id: 1, text: "창업 가용 예산 한도 확정 및 신용대출 사전 조사", done: true },
    { id: 2, text: "GEMINI 12 온보딩 및 상권 지도 정밀 탐색 완료", done: true },
    { id: 3, text: "관심 매물 상가 임대인 임대 계약조건 확인 및 실사", done: false },
    { id: 4, text: "관할 지자체 위생 교육 신청 및 보건증 접수", done: false },
    { id: 5, text: "프랜차이즈 가맹점 본사 미팅 및 가맹 계약서 서명", done: false },
    { id: 6, text: "사업자등록증 신청 및 화재보험 가입 완료", done: false }
  ]);

  // Loan estimator states
  const [creditScore, setCreditScore] = useState<number>(850);
  const [annualIncome, setAnnualIncome] = useState<number>(4500); // 10,000 KRW
  const [loanEstimate, setLoanEstimate] = useState<number>(6500); // 10,000 KRW

  // Fire insurance calculator
  const [storeSize, setStoreSize] = useState<number>(15); // pyung
  const [sectorType, setSectorType] = useState<string>("cafe");
  const [insuranceEstimate, setInsuranceEstimate] = useState<number>(34000); // KRW per month

  const handleToggleChecklist = (id: number) => {
    setChecklist(
      checklist.map((item) => 
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const handleCalculateLoan = () => {
    // Simple mock math for loan limits
    let multiplier = 1.2;
    if (creditScore > 900) multiplier = 1.8;
    else if (creditScore > 800) multiplier = 1.4;
    else multiplier = 0.9;

    const limit = Math.round(annualIncome * multiplier);
    setLoanEstimate(limit);
  };

  const handleCalculateInsurance = (size: number, sector: string) => {
    setStoreSize(size);
    let baseRate = 1800; // per pyung
    if (sector === "restaurant") baseRate = 2600; // higher fire risk for cooktop
    if (sector === "study") baseRate = 1200;

    const monthlyCost = size * baseRate;
    setInsuranceEstimate(monthlyCost);
  };

  const handleDeleteReport = (id: string) => {
    setReports(reports.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/gemini-12" className="text-xl font-black tracking-tighter text-zinc-950 font-mono">
            GEMINI <span className="text-blue-600">12</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="/gemini-12/onboarding" className="text-zinc-600 hover:text-zinc-950 transition-colors">성향 분석</Link>
            <Link href="/gemini-12/map" className="text-zinc-600 hover:text-zinc-950 transition-colors">상권 지도</Link>
            <Link href="/gemini-12/personal" className="text-zinc-950 font-bold border-b-2 border-blue-600">나의 오피스</Link>
          </nav>
          <Link 
            href="/gemini-12/onboarding" 
            className="border border-zinc-300 hover:border-zinc-950 text-zinc-950 text-xs font-mono font-bold px-3 py-1.5 transition-colors rounded-none inline-flex items-center space-x-1"
          >
            <RefreshCw size={12} />
            <span>성향 재진단</span>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {/* Workspace Title Card */}
        <div className="bg-zinc-900 text-white p-8 rounded-none border border-zinc-800 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-blue-500 uppercase tracking-widest">Workspace Dashboard</span>
            <h1 className="text-3xl font-black font-mono uppercase">예비 창업가 오피스</h1>
            <p className="text-zinc-400 text-xs max-w-xl">
              분석했던 상권 리포트를 관리하고 창업 개시일까지 거쳐야 할 행정 체크리스트 및 금융/보험 계산기를 통합 제어하는 워크스페이스입니다.
            </p>
          </div>
          <div className="bg-zinc-800 border border-zinc-700 px-4 py-3 text-xs font-mono space-y-1 rounded-none text-zinc-300">
            <div>활성 분석 상권: <span className="text-blue-400 font-bold">성수동, 여의도</span></div>
            <div>체크리스트 완수율: <span className="text-white font-bold">{Math.round((checklist.filter(c => c.done).length / checklist.length) * 100)}%</span></div>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Reports & Startup Checklist (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Saved Reports Section */}
            <div className="bg-white border border-zinc-200 p-6 rounded-none space-y-4">
              <h2 className="text-xs font-mono font-bold tracking-widest text-zinc-500 uppercase flex items-center space-x-1.5 border-b border-zinc-100 pb-3">
                <FileText size={14} className="text-blue-600" />
                <span>최근 저장된 AI 상권 분석 보고서</span>
              </h2>

              {reports.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-500 font-mono">
                  저장된 보고서가 존재하지 않습니다. 상권 지도에서 보고서를 생성하십시오.
                </div>
              ) : (
                <div className="space-y-3">
                  {reports.map((report) => (
                    <div key={report.id} className="border border-zinc-200 hover:border-zinc-950 p-4 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 rounded-none bg-zinc-50/30">
                      <div className="space-y-1">
                        <div className="text-xs text-zinc-400 font-mono flex items-center space-x-2">
                          <span>{report.date}</span>
                          <span>&bull;</span>
                          <span className="text-blue-600 font-bold">{report.districtName} ({report.sectorName})</span>
                        </div>
                        <h3 className="text-sm font-bold text-zinc-900">{report.title}</h3>
                        <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed max-w-xl">
                          {report.agentSummary}
                        </p>
                      </div>
                      <div className="flex space-x-2 flex-shrink-0 w-full sm:w-auto">
                        <Link 
                          href={`/gemini-12/report?district=${report.districtName === '성수동' ? 'seongsu' : 'yeouido'}&sector=${report.sectorName}&budget=${report.budget}`}
                          className="flex-1 sm:flex-initial text-center bg-zinc-950 text-white font-mono text-xs font-bold px-3 py-2 hover:bg-blue-600 transition-colors rounded-none"
                        >
                          열람
                        </Link>
                        <button 
                          onClick={() => handleDeleteReport(report.id)}
                          className="text-xs font-mono text-zinc-400 hover:text-red-600 px-3 py-2 border border-zinc-200 bg-white hover:border-red-200 transition-colors rounded-none"
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Checklist Calendar Section */}
            <div className="bg-white border border-zinc-200 p-6 rounded-none space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-end border-b border-zinc-100 pb-3 space-y-2 sm:space-y-0">
                <h2 className="text-xs font-mono font-bold tracking-widest text-zinc-500 uppercase flex items-center space-x-1.5">
                  <CheckSquare size={14} className="text-blue-600" />
                  <span>D-30 창업 개시일 핵심 체크리스트</span>
                </h2>
                <span className="text-[11px] font-mono text-zinc-400">
                  완료 처리 시 워크스페이스 성숙도가 실시간 갱신됩니다.
                </span>
              </div>

              <div className="space-y-2.5">
                {checklist.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => handleToggleChecklist(item.id)}
                    className={`p-3.5 border transition-all cursor-pointer flex items-center space-x-3 rounded-none ${
                      item.done 
                        ? "bg-zinc-50 border-zinc-200 text-zinc-400 line-through" 
                        : "bg-white border-zinc-300 text-zinc-900 hover:border-zinc-500"
                    }`}
                  >
                    <div className={`w-4 h-4 border flex items-center justify-center rounded-none flex-shrink-0 ${
                      item.done ? "bg-zinc-950 border-zinc-950 text-white" : "border-zinc-400 bg-white"
                    }`}>
                      {item.done && <span className="text-[10px] font-bold">✓</span>}
                    </div>
                    <span className="text-xs font-semibold">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: Financial Tools (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Startup Loan Estimator */}
            <div className="bg-white border border-zinc-200 p-6 rounded-none space-y-5">
              <h2 className="text-xs font-mono font-bold tracking-widest text-zinc-500 uppercase flex items-center space-x-1.5 border-b border-zinc-100 pb-3">
                <Landmark size={14} className="text-blue-600" />
                <span>대출 한도 사전 모의조사</span>
              </h2>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase">개인 신용 평가 지수 (KCB)</label>
                  <input 
                    type="number" 
                    value={creditScore}
                    onChange={(e) => setCreditScore(Math.min(1000, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs px-3 py-2 text-zinc-800 outline-none focus:border-blue-500 rounded-none"
                    placeholder="점수 입력 (0~1000)"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase">연 소득 규모 (만 원 단위)</label>
                  <input 
                    type="number" 
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs px-3 py-2 text-zinc-800 outline-none focus:border-blue-500 rounded-none"
                    placeholder="예: 4500"
                  />
                </div>

                <button
                  onClick={handleCalculateLoan}
                  className="w-full bg-zinc-950 text-white font-mono text-xs font-bold py-2.5 hover:bg-blue-600 transition-colors rounded-none"
                >
                  한도 시뮬레이션 계산
                </button>

                <div className="bg-zinc-50 border border-zinc-200 p-3 text-center rounded-none font-mono">
                  <div className="text-[10px] text-zinc-500">신용 등급 기반 예상 한도</div>
                  <div className="text-lg font-black text-blue-600 mt-1">
                    {loanEstimate.toLocaleString()} 만원
                  </div>
                  <div className="text-[9px] text-zinc-400 mt-1">
                    * 시중 1금융권 소상공인 정책자금 포함 추정치입니다.
                  </div>
                </div>
              </div>
            </div>

            {/* Fire Insurance Quote tool */}
            <div className="bg-white border border-zinc-200 p-6 rounded-none space-y-5">
              <h2 className="text-xs font-mono font-bold tracking-widest text-zinc-500 uppercase flex items-center space-x-1.5 border-b border-zinc-100 pb-3">
                <ShieldCheck size={14} className="text-blue-600" />
                <span>의무 소방 화재보험 견적 계산기</span>
              </h2>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase">점포 실 평수 규모 (평)</label>
                  <input 
                    type="number" 
                    value={storeSize}
                    onChange={(e) => handleCalculateInsurance(Math.max(1, parseInt(e.target.value) || 1), sectorType)}
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs px-3 py-2 text-zinc-800 outline-none focus:border-blue-500 rounded-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase">업종 성격 (화재 위험도 반영)</label>
                  <select 
                    value={sectorType} 
                    onChange={(e) => {
                      setSectorType(e.target.value);
                      handleCalculateInsurance(storeSize, e.target.value);
                    }}
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs px-3 py-2 text-zinc-800 outline-none focus:border-blue-500 rounded-none"
                  >
                    <option value="cafe">일반 휴게음식점 (카페/베이커리)</option>
                    <option value="restaurant">일반음식점 (구이/불 사용 조리)</option>
                    <option value="study">무인 서비스업 (스터디카페/빨래방)</option>
                  </select>
                </div>

                <div className="bg-zinc-50 border border-zinc-200 p-3 text-center rounded-none font-mono">
                  <div className="text-[10px] text-zinc-500">예상 월 납입 보험료</div>
                  <div className="text-lg font-black text-zinc-950 mt-1">
                    {Math.round(insuranceEstimate).toLocaleString()} 원
                  </div>
                  <div className="text-[9px] text-zinc-400 mt-1">
                    다중이용업소 화재배상책임 의무 가입 요건 충족 기준
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
