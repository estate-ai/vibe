"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Card, Button, Badge, Input } from "../_components/ui";
import { Calendar, CheckSquare, Trash2, ArrowUpRight, ShieldCheck, DollarSign } from "lucide-react";

interface SavedReport {
  id: string;
  name: string;
  date: string;
  persona: string;
  avgRevenue: number;
}

export default function MyPage() {
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  const [checklist, setChecklist] = useState([
    { id: 1, text: "위생 교육 이수 및 수료증 보관", checked: true },
    { id: 2, text: "관할 구청 보건증(건강진단결과서) 발급", checked: true },
    { id: 3, text: "상가 부동산 가계약서 작성 및 임대차 확정일자 받기", checked: false },
    { id: 4, text: "구청 방문 일반음식점 영업신고증 발급", checked: false },
    { id: 5, text: "세무서 사업자등록증 신청 및 카드 단말기 연동", checked: false },
  ]);

  // Loan Calculator State
  const [creditScore, setCreditScore] = useState(850);
  const [loanLimit, setLoanLimit] = useState<number | null>(null);
  const [interestRate, setInterestRate] = useState<number | null>(null);

  // Insurance Calculator State
  const [shopSize, setShopSize] = useState(15); // in pyeong
  const [insurancePremium, setInsurancePremium] = useState<number | null>(null);

  // Load saved reports
  useEffect(() => {
    const saved = localStorage.getItem("g11_saved_reports");
    if (saved) {
      setTimeout(() => setSavedReports(JSON.parse(saved)), 0);
    } else {
      // Set default mock reports if none exist
      const defaults = [
        {
          id: "seongsu-dong",
          name: "성수동 카페거리",
          date: "2026-06-15",
          persona: "BOLD_PREMIUM_SPACE",
          avgRevenue: 5120,
        },
      ];
      localStorage.setItem("g11_saved_reports", JSON.stringify(defaults));
      setTimeout(() => setSavedReports(defaults), 0);
    }
  }, []);

  const handleDeleteReport = (id: string) => {
    const updated = savedReports.filter((r) => r.id !== id);
    setSavedReports(updated);
    localStorage.setItem("g11_saved_reports", JSON.stringify(updated));
  };

  const toggleCheck = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  // Calculate Loan Limit based on credit score
  const calculateLoan = () => {
    let limit = 2000; // in ten thousand KRW
    let interest = 5.2;

    if (creditScore >= 900) {
      limit = 7000;
      interest = 3.6;
    } else if (creditScore >= 800) {
      limit = 5000;
      interest = 4.2;
    } else if (creditScore >= 700) {
      limit = 3500;
      interest = 4.8;
    }

    setLoanLimit(limit);
    setInterestRate(interest);
  };

  // Calculate Insurance Premium
  const calculateInsurance = () => {
    const premium = shopSize * 1500 + 12000; // base premium + size factor
    setInsurancePremium(premium);
  };

  return (
    <div className="flex-1 bg-neutral-50 p-6 md:p-12 max-w-7xl mx-auto w-full flex flex-col gap-8">
      
      {/* Title Header */}
      <div className="border-b-2 border-black pb-4">
        <Badge variant="blue" className="mb-2">PERSONAL_STARTUP_PORTAL</Badge>
        <h1 className="text-3xl font-extrabold font-mono uppercase text-neutral-900 tracking-tight">
          예비 창업 준비실 (My Space)
        </h1>
        <p className="text-xs text-neutral-500 font-mono mt-1">
          저장된 분석 리포트 관리, 창업 마일스톤 및 자금/보험 사전 조회 시뮬레이터
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Saved reports & Active profile */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Saved Reports Section */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono font-bold text-base border-b border-black pb-2 flex items-center gap-2">
              <span>[01]</span> 보관한 상권 분석 보고서
            </h2>

            {savedReports.length === 0 ? (
              <div className="border-2 border-dashed border-neutral-300 p-8 text-center text-xs font-mono text-neutral-400 bg-white">
                보관 중인 분석 보고서가 존재하지 않습니다. 상권 지도에서 보고서를 생성하십시오.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedReports.map((report) => (
                  <Card
                    key={report.id}
                    pointColor="bg-blue-600"
                    header={
                      <div className="flex justify-between items-center w-full">
                        <span>{report.date} 발행</span>
                        <button
                          onClick={() => handleDeleteReport(report.id)}
                          className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    }
                  >
                    <h3 className="font-mono font-bold text-base mb-1">{report.name}</h3>
                    <p className="text-[10px] font-mono text-neutral-400 mb-4">{report.persona}</p>
                    
                    <div className="flex justify-between items-center border-t border-neutral-100 pt-3 mt-3">
                      <span className="font-mono text-xs font-bold text-neutral-600">평균 매출 {report.avgRevenue}만 원</span>
                      <Link href={`/gemini-11/report?district=${report.id}&persona=${report.persona}`}>
                        <Button variant="secondary" size="sm" className="flex items-center gap-1">
                          보고서 열기 <ArrowUpRight size={12} />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Startup Milestone Calendar Section */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono font-bold text-base border-b border-black pb-2 flex items-center gap-2">
              <Calendar size={18} /> <span>[02]</span> 5주 오픈 Milestone 플래너
            </h2>
            
            <div className="bg-white border-2 border-black font-mono text-xs overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-5 border-b border-black bg-neutral-100">
                <div className="p-3 border-r border-black font-bold">1주차 (행정)</div>
                <div className="p-3 border-r border-black font-bold">2주차 (실사)</div>
                <div className="p-3 border-r border-black font-bold">3주차 (계약)</div>
                <div className="p-3 border-r border-black font-bold">4주차 (테스트)</div>
                <div className="p-3 font-bold">5주차 (오픈)</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-5 min-h-[100px]">
                <div className="p-3 border-r border-black bg-white flex flex-col justify-between">
                  <p className="text-neutral-600">위생 교육 수료증 취득 & 신용보증재단 연계 자금 한도 가조회 진행</p>
                  <Badge variant="blue" className="mt-2 text-[8px] self-start">COMPLETE</Badge>
                </div>
                <div className="p-3 border-r border-black bg-white flex flex-col justify-between">
                  <p className="text-neutral-600">상권 정밀 임대 매물 현장 실사 및 경쟁 업체 포스 테이블 회전율 카운팅</p>
                  <Badge variant="blue" className="mt-2 text-[8px] self-start">COMPLETE</Badge>
                </div>
                <div className="p-3 border-r border-black bg-white flex flex-col justify-between">
                  <p className="text-neutral-600">임대차 가계약서 서명 및 가맹점 최종 양도양수 계약서 날인</p>
                  <Badge variant="gray" className="mt-2 text-[8px] self-start">PENDING</Badge>
                </div>
                <div className="p-3 border-r border-black bg-white flex flex-col justify-between">
                  <p className="text-neutral-600">초도 원부자재 수주 및 임시 영업 개시를 통한 조리 동선 최적화</p>
                  <Badge variant="gray" className="mt-2 text-[8px] self-start">PENDING</Badge>
                </div>
                <div className="p-3 bg-white flex flex-col justify-between">
                  <p className="text-neutral-600">그랜드 오픈 및 상권 매핑 데이터를 활용한 타겟 전단 & 모바일 배포</p>
                  <Badge variant="gray" className="mt-2 text-[8px] self-start">PENDING</Badge>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Right column: Prep Checklist & Loan/Insurance Simulator widgets */}
        <div className="flex flex-col gap-8">
          
          {/* Startup Prep Checklist Widget */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono font-bold text-base border-b border-black pb-2 flex items-center gap-2">
              <CheckSquare size={18} /> 필수 준비 체크리스트
            </h2>
            
            <div className="bg-white border-2 border-black p-4 flex flex-col gap-3 font-mono text-xs">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-start gap-2.5 cursor-pointer select-none group"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleCheck(item.id)}
                    className="mt-0.5 border border-black focus:ring-0 rounded-none w-3.5 h-3.5 checked:bg-black"
                  />
                  <span className={item.checked ? "line-through text-neutral-400" : "text-neutral-800 group-hover:text-black"}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Loan Limit Calculator Widget */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono font-bold text-base border-b border-black pb-2 flex items-center gap-2">
              <DollarSign size={18} /> 소상공인 대출한도 가조회
            </h2>

            <div className="bg-white border-2 border-black p-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-bold text-neutral-500">신용점수 입력 (NICE/KCB)</label>
                <Input
                  type="number"
                  placeholder="예: 850"
                  value={creditScore}
                  onChange={(e) => setCreditScore(Number(e.target.value))}
                />
              </div>

              <Button variant="secondary" size="sm" className="w-full" onClick={calculateLoan}>
                대출 한도 모의 산출
              </Button>

              {loanLimit !== null && (
                <div className="border border-black bg-neutral-50 p-3 font-mono text-xs flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">한도 평가액</span>
                    <span className="font-bold text-blue-600">최대 {loanLimit}만 원</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">우대 금리 (예상)</span>
                    <span className="font-bold text-orange-500">연 {interestRate}%</span>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Fire Insurance Calculator Widget */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono font-bold text-base border-b border-black pb-2 flex items-center gap-2">
              <ShieldCheck size={18} /> 자영업 화재보험 시뮬레이터
            </h2>

            <div className="bg-white border-2 border-black p-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-bold text-neutral-500">매장 실평수 입력 (평)</label>
                <Input
                  type="number"
                  placeholder="예: 15"
                  value={shopSize}
                  onChange={(e) => setShopSize(Number(e.target.value))}
                />
              </div>

              <Button variant="secondary" size="sm" className="w-full" onClick={calculateInsurance}>
                월 보험료 견적 산출
              </Button>

              {insurancePremium !== null && (
                <div className="border border-black bg-neutral-50 p-3 font-mono text-xs flex justify-between items-center">
                  <span className="text-neutral-500 font-semibold">예상 월 납입금</span>
                  <span className="font-bold text-neutral-900">{insurancePremium.toLocaleString()} 원</span>
                </div>
              )}
            </div>
          </section>

        </div>

      </div>
    </div>
  );
}
