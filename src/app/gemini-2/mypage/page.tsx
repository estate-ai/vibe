"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileTextIcon,
  CalendarIcon,
  CheckSquareIcon,
  CalculatorIcon,
  ShieldIcon,
  ChevronRightIcon,
  SparklesIcon,
} from "../_components/ui/icons";

interface SavedReport {
  id: string;
  name: string;
  districtName: string;
  date: string;
}

export default function MyProfilePage() {
  const [activeSubTab, setActiveSubTab] = useState<"vault" | "planner" | "finance">("vault");
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);

  // 1. 창업 체크리스트 상태
  const [checklist, setChecklist] = useState([
    { id: 1, text: "보건증 발급 (기본 검진 완료)", checked: true },
    { id: 2, text: "상가 임대차 계약서 작성 & 확정일자 받기", checked: true },
    { id: 3, text: "위생교육 이수 (한국외식업중앙회)", checked: false },
    { id: 4, text: "관할 구청 영업신고증 발급", checked: false },
    { id: 5, text: "세무서 사업자등록증 신청 (영업신고증 필요)", checked: false },
    { id: 6, text: "매장 카드 단말기 및 포스기 개통 신청", checked: false },
    { id: 7, text: "화재 배상 책임 보험 가입", checked: false },
  ]);

  // 2. 대출 계산기 상태
  const [income, setIncome] = useState(4000); // 연소득 (만 원)
  const [creditScore, setCreditScore] = useState(850); // 신용점수
  const [hasCollateral, setHasCollateral] = useState(false); // 담보 여부
  const [loanEstimate, setLoanEstimate] = useState<number | null>(null);

  // 3. 화재보험 선택 상태
  const [storeSize, setStoreSize] = useState(15); // 매장 평수
  const [insurancePlan, setInsurancePlan] = useState("standard"); // basic, standard, premium

  useEffect(() => {
    // 로컬 스토리지에서 저장된 리포트 리드
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("saved_reports");
      if (saved) {
        try {
          setSavedReports(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const handleToggleCheck = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleCalculateLoan = (e: React.FormEvent) => {
    e.preventDefault();
    // 심플 대출 한도 한도 시뮬레이션 공식
    let base = income * 2.5; // 소득의 2.5배 기본
    if (creditScore > 900) base += 3000;
    else if (creditScore > 750) base += 1500;
    else base -= 1000;

    if (hasCollateral) base += 5000;

    setLoanEstimate(Math.max(base, 1000));
  };

  const handleDeleteReport = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const updated = savedReports.filter((r) => r.id !== id);
    setSavedReports(updated);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("saved_reports", JSON.stringify(updated));
    }
  };

  // 화재보험 예상 월보험료 산출
  const calculateInsurancePremium = () => {
    let rate = 1200; // 평당 기본 단가
    if (insurancePlan === "basic") rate = 800;
    if (insurancePlan === "premium") rate = 1800;
    return storeSize * rate;
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 마이페이지 탑 프로필 카드 */}
      <section className="bg-white border border-zinc-200 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-zinc-950 flex items-center justify-center text-white font-extrabold text-lg">
            Owner
          </div>
          <div>
            <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">
              VibeCommercial 멤버
            </span>
            <h1 className="text-lg font-black text-zinc-900 tracking-tight">예비 사장님</h1>
            <span className="text-xs text-zinc-500 font-medium">창업 플래닝 진척률: 30%</span>
          </div>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Link
            href="/gemini-2/onboarding"
            className="flex-1 md:flex-none py-2.5 px-5 border border-zinc-200 hover:bg-zinc-50 text-zinc-700 rounded-xl text-xs font-bold text-center cursor-pointer transition-colors"
          >
            창업 성향 재조사
          </Link>
          <Link
            href="/gemini-2/map"
            className="flex-1 md:flex-none py-2.5 px-5 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold text-center cursor-pointer transition-all shadow-md"
          >
            신규 상권 분석하러 가기
          </Link>
        </div>
      </section>

      {/* 내부 서브 네비게이션 탭 */}
      <div className="flex border-b border-zinc-200">
        {[
          { id: "vault", label: "저장된 상권 분석 보고서", icon: FileTextIcon },
          { id: "planner", label: "창업 플래너 & 캘린더", icon: CalendarIcon },
          { id: "finance", label: "대출 한도 & 안심 보험", icon: CalculatorIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as "vault" | "planner" | "finance")}
              className={`flex items-center justify-center gap-1.5 px-6 py-3 text-xs font-extrabold transition-all relative cursor-pointer ${
                activeSubTab === tab.id
                  ? "text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-600"
              }`}
            >
              <Icon size={14} className={activeSubTab === tab.id ? "text-zinc-950" : "text-zinc-400"} />
              <span>{tab.label}</span>
              {activeSubTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-950" />
              )}
            </button>
          );
        })}
      </div>

      {/* 서브 탭 내용 */}
      <div className="min-h-[400px]">
        {/* 1. 저장된 분석 보고서 보관함 */}
        {activeSubTab === "vault" && (
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-extrabold text-zinc-900">내 분석함 보관 보고서</h2>
            {savedReports.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedReports.map((report) => (
                  <Link
                    key={report.id}
                    href={`/gemini-2/report?district=${report.id}`}
                    className="p-5 bg-white border border-zinc-200 hover:border-zinc-950 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-center text-zinc-400 group-hover:text-zinc-900 group-hover:bg-zinc-100 transition-colors">
                        <FileTextIcon size={20} />
                      </div>
                      <div>
                        <h3 className="text-xs font-extrabold text-zinc-900 group-hover:underline">
                          {report.districtName}
                        </h3>
                        <span className="text-[10px] text-zinc-400 font-medium">저장일: {report.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => handleDeleteReport(report.id, e)}
                        className="p-1 text-zinc-400 hover:text-red-600 text-xs font-bold cursor-pointer"
                        title="보고서 삭제"
                      >
                        삭제
                      </button>
                      <ChevronRightIcon size={14} className="text-zinc-400" />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border border-zinc-200 rounded-3xl flex flex-col items-center justify-center gap-4 shadow-sm">
                <FileTextIcon size={40} className="text-zinc-300" />
                <div className="text-center">
                  <p className="text-xs text-zinc-500 font-bold">저장된 상권 분석 보고서가 없습니다.</p>
                  <p className="text-[10px] text-zinc-400 mt-1">지도에서 보고서를 생성하여 보관함에 담아보세요.</p>
                </div>
                <Link
                  href="/gemini-2/map"
                  className="py-2 px-4 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold shadow-sm"
                >
                  지도로 이동
                </Link>
              </div>
            )}
          </div>
        )}

        {/* 2. 창업 플래너 & 캘린더 */}
        {activeSubTab === "planner" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 체크리스트 */}
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-extrabold text-zinc-900 flex items-center gap-1.5 border-b border-zinc-100 pb-3">
                <CheckSquareIcon size={14} />
                창업 준비 체크리스트 (행정 절차)
              </h3>
              <div className="flex flex-col gap-2.5">
                {checklist.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleToggleCheck(item.id)}
                    className="flex items-start gap-3 p-2.5 hover:bg-zinc-50 rounded-xl cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={item.checked}
                      readOnly
                      className="mt-0.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900 cursor-pointer"
                    />
                    <span
                      className={`text-xs font-medium leading-relaxed ${
                        item.checked ? "line-through text-zinc-400" : "text-zinc-700"
                      }`}
                    >
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 캘린더 그리드 */}
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-extrabold text-zinc-900 flex items-center gap-1.5 border-b border-zinc-100 pb-3">
                <CalendarIcon size={14} />
                창업 준비 캘린더 (추천 스케줄)
              </h3>
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-zinc-400">
                {["일", "월", "화", "수", "목", "금", "토"].map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
                {/* 35일 캘린더 타일 시뮬레이션 */}
                {Array.from({ length: 31 }).map((_, i) => {
                  const day = i + 1;
                  let event: string | null = null;
                  let bg = "bg-white";

                  if (day === 3) {
                    event = "점포계약";
                    bg = "bg-blue-50 text-blue-700 border border-blue-200";
                  } else if (day === 10) {
                    event = "위생교육";
                    bg = "bg-zinc-100 text-zinc-800 border border-zinc-300";
                  } else if (day === 17) {
                    event = "영업신고";
                    bg = "bg-amber-50 text-amber-700 border border-amber-200";
                  } else if (day === 24) {
                    event = "사업등록";
                    bg = "bg-emerald-50 text-emerald-700 border border-emerald-200";
                  } else if (day === 30) {
                    event = "그랜드오픈";
                    bg = "bg-rose-50 text-rose-700 border border-rose-200 animate-pulse";
                  }

                  return (
                    <div
                      key={i}
                      className={`h-14 border border-zinc-100 p-1 flex flex-col justify-between items-start rounded-lg ${bg}`}
                    >
                      <span className="text-[9px] text-zinc-400">{day}</span>
                      {event && (
                        <span className="text-[8px] font-extrabold block truncate w-full tracking-tighter">
                          {event}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 3. 대출 한도 조사 & 화재 보험 */}
        {activeSubTab === "finance" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 대출 계산기 */}
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-extrabold text-zinc-900 flex items-center gap-1.5 border-b border-zinc-100 pb-3">
                <CalculatorIcon size={14} />
                소상공인 디딤돌 대출 한도 모의 계산기
              </h3>
              <form onSubmit={handleCalculateLoan} className="flex flex-col gap-4 text-xs">
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-zinc-500">신청 예정자 연간 총소득</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={income}
                      onChange={(e) => setIncome(Number(e.target.value))}
                      className="flex-1 border border-zinc-200 p-2 rounded-xl focus:outline-none focus:border-zinc-950 font-bold"
                    />
                    <span className="font-bold text-zinc-600">만 원</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-zinc-500">개인 신용 점수 (KCB/NICE 기준)</label>
                  <input
                    type="range"
                    min="500"
                    max="1000"
                    value={creditScore}
                    onChange={(e) => setCreditScore(Number(e.target.value))}
                    className="w-full accent-zinc-900"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-bold">
                    <span>500점 (낮음)</span>
                    <span className="text-zinc-900 font-black">{creditScore} 점</span>
                    <span>1000점 (최고)</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-1">
                  <input
                    type="checkbox"
                    id="collateral"
                    checked={hasCollateral}
                    onChange={(e) => setHasCollateral(e.target.checked)}
                    className="rounded border-zinc-300 text-zinc-950 focus:ring-zinc-950"
                  />
                  <label htmlFor="collateral" className="font-bold text-zinc-700 cursor-pointer">
                    서울 신용보증재단 보증서 발급서 또는 담보가 있습니까?
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl font-bold cursor-pointer transition-colors shadow-md"
                >
                  한도 시뮬레이션 돌리기
                </button>
              </form>
              {loanEstimate !== null && (
                <div className="mt-2 bg-zinc-50 border border-zinc-200 p-4 rounded-xl flex flex-col gap-1.5 text-xs text-zinc-700 font-medium">
                  <span>모의 연산에 따른 예상 한도액:</span>
                  <span className="text-base font-black text-zinc-900">
                    약 {loanEstimate.toLocaleString()}만 원 내외
                  </span>
                  <p className="text-[10px] text-zinc-400 leading-normal mt-1">
                    * 위 금액은 임시 연산값이며 보증 심사 결과 및 가맹점 매출 규모에 따라 주거래 은행에서 다르게 책정될 수 있습니다.
                  </p>
                </div>
              )}
            </div>

            {/* 화재 보험 가입비 산정 */}
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-extrabold text-zinc-900 flex items-center gap-1.5 border-b border-zinc-100 pb-3">
                <ShieldIcon size={14} />
                소상공인 의무 화재 배상 보험료 시뮬레이션
              </h3>
              <div className="flex flex-col gap-4 text-xs font-medium">
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-zinc-500">창업 점포 매장 실평수</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={storeSize}
                      onChange={(e) => setStoreSize(Number(e.target.value))}
                      className="flex-1 border border-zinc-200 p-2 rounded-xl focus:outline-none focus:border-zinc-950 font-bold"
                    />
                    <span className="font-bold text-zinc-600">평</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-zinc-500">배상 한도 플랜</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "basic", label: "안전 실속형" },
                      { id: "standard", label: "안전 표준형" },
                      { id: "premium", label: "종합 프리미엄" },
                    ].map((plan) => (
                      <button
                        key={plan.id}
                        onClick={() => setInsurancePlan(plan.id)}
                        className={`py-2 px-3 text-xs rounded-xl font-bold border text-center transition-all cursor-pointer ${
                          insurancePlan === plan.id
                            ? "bg-zinc-950 border-zinc-950 text-white"
                            : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                        }`}
                      >
                        {plan.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl flex items-center justify-between mt-2">
                  <div>
                    <span className="text-[10px] text-zinc-400 block">예상 월 납부 보험료</span>
                    <span className="text-base font-black text-zinc-900">
                      월 {calculateInsurancePremium().toLocaleString()} 원
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400 bg-zinc-200 px-2 py-0.5 rounded">
                    의무 가입 대상
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
