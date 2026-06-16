'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Sliders,
  Calendar,
  CheckSquare,
  Shield,
  Coins,
  ArrowRight,
  Plus,
  Trash2,
  Bell,
  Sparkles
} from 'lucide-react';
import { Button } from '../_components/ui/Button';
import { Input } from '../_components/ui/Input';


interface SavedReport {
  id: string;
  districtId: string;
  districtName: string;
  date: string;
  persona: string;
}

interface SavedFilter {
  id: string;
  name: string;
  budget: string;
  sector: string;
  target: string;
}

export default function MyPage() {
  // Mock State
  const [savedReports, setSavedReports] = useState<SavedReport[]>([
    {
      id: 'sr1',
      districtId: 'd1',
      districtName: '성수동',
      date: '2026.06.16',
      persona: '스페셜티 프리미엄 디렉터',
    },
    {
      id: 'sr2',
      districtId: 'd3',
      districtName: '신림동',
      date: '2026.06.12',
      persona: '실속형 가성비 배달창업가',
    },
  ]);

  const [savedFilters, setSavedFilters] = useState<SavedFilter[]>([
    {
      id: 'sf1',
      name: '성수동 F&B 카페 기획',
      budget: 'high',
      sector: '카페/디저트',
      target: '20대',
    },
    {
      id: 'sf2',
      name: '관악 소자본 무인 창업안',
      budget: 'low',
      sector: '무인매장',
      target: '1인 가구',
    },
  ]);

  const [checklist, setChecklist] = useState([
    { id: 1, text: '상권 조사 및 AI 추천 보고서 조회', completed: true },
    { id: 2, text: '프랜차이즈 가맹계약 및 직영 컨셉 조율', completed: true },
    { id: 3, text: '매장 임대차 계약서 작성 및 안전진단', completed: false },
    { id: 4, text: '위생교육 이수 및 보건증 발급', completed: false },
    { id: 5, text: '소방시설완비증명서 취득 및 영업신고', completed: false },
    { id: 6, text: '사업자등록 신청 및 세무 세팅', completed: false },
  ]);

  // Loan limit calculator simulation
  const [loanCreditScore, setLoanCreditScore] = useState('850');
  const [loanCalculatedLimit, setLoanCalculatedLimit] = useState<number | null>(null);

  // Insurance search simulation
  const [insuranceSector, setInsuranceSector] = useState('F&B 카페');
  const [insurancePremium, setInsurancePremium] = useState<number | null>(null);

  const toggleChecklistItem = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const deleteReport = (id: string) => {
    setSavedReports((prev) => prev.filter((r) => r.id !== id));
  };

  const deleteFilter = (id: string) => {
    setSavedFilters((prev) => prev.filter((f) => f.id !== id));
  };

  const calculateLoanLimit = () => {
    const score = parseInt(loanCreditScore) || 700;
    let limit = 2000; // base 20 million KRW
    if (score >= 900) limit = 8000;
    else if (score >= 800) limit = 5500;
    else if (score >= 700) limit = 3500;
    setLoanCalculatedLimit(limit);
  };

  const calculateInsurance = () => {
    let base = 25000; // KRW monthly
    if (insuranceSector.includes('카페')) base = 22000;
    else if (insuranceSector.includes('고깃집') || insuranceSector.includes('주점')) base = 38000;
    else if (insuranceSector.includes('배달')) base = 15000;
    setInsurancePremium(base);
  };

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full p-6 py-12 flex flex-col gap-12 text-left">
      {/* Top Banner Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-950 tracking-tight">나의 창업 준비 보관함</h1>
          <p className="text-xs text-zinc-400 mt-1.5 font-medium">
            AI 에이전트와 매칭한 상권 리포트, 관심 필터 조건, 창업 체크리스트 일정을 종합 관리합니다.
          </p>
        </div>
        <Link href="/gemini-13/onboarding">
          <Button size="sm" className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> 새 성향 테스트 진행
          </Button>
        </Link>
      </section>

      {/* Main Body Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Reports, Saved Filters, and Insurance/Finance */}
        <div className="md:col-span-2 flex flex-col gap-10">
          
          {/* Section 1: Stored Reports */}
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-bold text-zinc-950 flex items-center gap-2">
              <FileText className="w-4.5 h-4.5 text-indigo-600" />
              보관된 상권 분석 보고서 ({savedReports.length})
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {savedReports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white border border-zinc-200/80 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-300 transition-all gap-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900">{report.districtName} 분석서</h3>
                      <p className="text-[10px] text-zinc-400 mt-1 font-mono">생성일: {report.date}</p>
                    </div>
                    <button
                      onClick={() => deleteReport(report.id)}
                      className="text-zinc-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2 border-t border-zinc-100 pt-3">
                    <span className="text-[10px] bg-zinc-50 border border-zinc-150 text-zinc-500 font-semibold px-2 py-0.5 rounded-sm">
                      {report.persona}
                    </span>
                    <Link
                      href={`/gemini-13/report?district=${report.districtId}`}
                      className="text-xs text-indigo-600 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      열기 <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
              {savedReports.length === 0 && (
                <div className="col-span-2 border border-dashed border-zinc-200/80 p-8 rounded-xl text-center text-zinc-400 text-xs">
                  보관된 보고서가 없습니다.
                </div>
              )}
            </div>
          </section>

          {/* Section 2: Stored Filters */}
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-bold text-zinc-950 flex items-center gap-2">
              <Sliders className="w-4.5 h-4.5 text-indigo-600" />
              저장된 상권 검색조건 ({savedFilters.length})
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {savedFilters.map((filter) => (
                <div
                  key={filter.id}
                  className="bg-white border border-zinc-200/80 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-300 transition-all gap-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900">{filter.name}</h3>
                      <p className="text-[10px] text-zinc-500 mt-1 font-medium">
                        예산: {filter.budget === 'low' ? '소형' : filter.budget === 'medium' ? '중형' : '대형'} | 업종: {filter.sector}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteFilter(filter.id)}
                      className="text-zinc-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center mt-2 border-t border-zinc-100 pt-3">
                    <span className="text-[10px] text-zinc-400">타겟층: {filter.target}</span>
                    <Link
                      href={`/gemini-13/map?budget=${filter.budget}`}
                      className="text-xs text-indigo-600 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      이 조건으로 지도 로드 <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
              {savedFilters.length === 0 && (
                <div className="col-span-2 border border-dashed border-zinc-200/80 p-8 rounded-xl text-center text-zinc-400 text-xs">
                  저장된 검색조건이 없습니다.
                </div>
              )}
            </div>
          </section>

          {/* Section 3: Financial & Insurance Estimator Tools */}
          <section className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-200/60">
            {/* Financial Loan calculator */}
            <div className="bg-white border border-zinc-200/80 rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-zinc-950 flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-indigo-600" /> 소상공인 정책 대출한도 가계산
                </h3>
                <p className="text-[10px] text-zinc-400">신용점수를 입력해 소상공인 정책 자금 대출 한도를 시뮬레이션합니다.</p>
              </div>

              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="KCB 신용점수 (예: 850)"
                  value={loanCreditScore}
                  onChange={(e) => setLoanCreditScore(e.target.value)}
                  className="h-9 py-1 px-3 text-xs"
                />
                <Button size="sm" onClick={calculateLoanLimit} className="shrink-0 h-9 px-3">
                  조회
                </Button>
              </div>

              {loanCalculatedLimit !== null && (
                <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-lg text-xs flex justify-between items-center">
                  <span className="font-medium text-zinc-600">예상 지원 대출 한도:</span>
                  <span className="font-extrabold text-indigo-700 font-mono text-sm">{loanCalculatedLimit.toLocaleString()}만 원</span>
                </div>
              )}
            </div>

            {/* Fire Insurance Calculator */}
            <div className="bg-white border border-zinc-200/80 rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-zinc-950 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-indigo-600" /> 자영업 종합 화재보험료 실시간 매칭
                </h3>
                <p className="text-[10px] text-zinc-400">매장 업종에 적합한 손해보험 특약 기준 최저 보험료를 산출합니다.</p>
              </div>

              <div className="flex gap-2">
                <select
                  value={insuranceSector}
                  onChange={(e) => setInsuranceSector(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-zinc-200 rounded-md bg-white text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-600 focus:border-indigo-600"
                >
                  <option value="F&B 카페">카페 및 디저트</option>
                  <option value="일반 고깃집">일반 요식업 (고깃집/주점)</option>
                  <option value="배달 전문식당">배달 전문매장</option>
                  <option value="무인 소품샵">무인 매장</option>
                </select>
                <Button size="sm" onClick={calculateInsurance} className="shrink-0 h-9 px-3">
                  매칭
                </Button>
              </div>

              {insurancePremium !== null && (
                <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-lg text-xs flex justify-between items-center">
                  <span className="font-medium text-zinc-600">예상 월 납입금 (최저):</span>
                  <span className="font-extrabold text-emerald-700 font-mono text-sm">{insurancePremium.toLocaleString()}원 / 월</span>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right 1 Column: Startup Checklist & Notification Care */}
        <div className="flex flex-col gap-6">
          {/* Startup checklist calendar */}
          <div className="bg-white border border-zinc-200/80 rounded-xl p-5 flex flex-col gap-5">
            <h3 className="text-xs font-bold text-zinc-950 flex items-center gap-1.5">
              <Calendar className="w-4.5 h-4.5 text-indigo-600" /> 창업 캘린더 & 체크리스트
            </h3>
            
            <div className="flex flex-col gap-2.5">
              {checklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleChecklistItem(item.id)}
                  className="flex items-start gap-2.5 cursor-pointer hover:bg-zinc-50 p-1.5 rounded transition-all text-left"
                >
                  <div className="mt-0.5 shrink-0">
                    <CheckSquare
                      className={`w-4 h-4 ${item.completed ? 'text-indigo-600 stroke-[2.5]' : 'text-zinc-300'}`}
                    />
                  </div>
                  <span className={`text-xs leading-relaxed ${item.completed ? 'line-through text-zinc-400' : 'text-zinc-700 font-medium'}`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-100 pt-3 text-[10px] text-zinc-400 flex justify-between items-center">
              <span>준비 진행률:</span>
              <span className="font-bold text-indigo-600">
                {Math.round((checklist.filter((c) => c.completed).length / checklist.length) * 100)}% 완료
              </span>
            </div>
          </div>

          {/* Real-time Alerts */}
          <div className="bg-white border border-zinc-200/80 rounded-xl p-5 flex flex-col gap-4 text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-950">
              <Bell className="w-4.5 h-4.5 text-indigo-600" />
              <span>실시간 상권 모니터링 알림</span>
            </div>
            <p className="text-[10px] text-zinc-400">설정한 상권의 임대율 급변이나 새로운 리포트 생성 소식을 알림으로 받습니다.</p>
            
            <div className="flex flex-col gap-3.5 mt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-600 font-medium">카카오톡 알림톡 수신</span>
                <input type="checkbox" defaultChecked className="accent-indigo-600 w-4 h-4" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-600 font-medium">분기별 신규 보고서 발송</span>
                <input type="checkbox" defaultChecked className="accent-indigo-600 w-4 h-4" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-600 font-medium">주변 경쟁 매장 입점 경보</span>
                <input type="checkbox" className="accent-indigo-600 w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
