"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, RefreshCw, Compass, Check } from "lucide-react";
import { SURVEY_QUESTIONS, DISTRICTS, FRANCHISES, District, Franchise } from "../_components/fixture/fixture";

export default function Gemini12Onboarding() {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0: intro, 1-3: questions, 4: result
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [userProfile, setUserProfile] = useState<{
    title: string;
    description: string;
    tags: string[];
    recommendedDistricts: District[];
    recommendedFranchises: Franchise[];
  } | null>(null);

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setAnswers({
      ...answers,
      [questionId]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentStep < SURVEY_QUESTIONS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResult();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateResult = () => {
    // Basic logic mapping answers to entrepreneur types
    const ans1 = answers[1] ?? 0;
    const ans2 = answers[2] ?? 0;
    const ans3 = answers[3] ?? 0;

    let title = "가성비 중심 소규모 창업가";
    let description = "초기 리스크를 최소화하고 월 고정 지출비용(임대료/인건비)을 극도로 절약하여 안정적인 수익을 지향합니다.";
    let tags = ["소자본 지향", "배달 특화", "저리스크"];
    let sectors = ["카페", "치킨/맥주", "배달 전문 전문식당"];

    if (ans1 === 1 && ans2 === 2) {
      title = "무인 오토 시스템 창업가";
      description = "대면 고객 응대에서 오는 스트레스를 회피하며, 세미 오토 시스템을 갖춰 원격으로 매장을 효율 관리하기를 지향합니다.";
      tags = ["비대면/무인", "오토운영", "시스템 구축"];
      sectors = ["스터디카페", "가성비 커피"];
    } else if (ans3 === 2) {
      title = "하이엔드 랜드마크 창업가";
      description = "충분한 초기 가용 자본을 바탕으로 주요 오피스 또는 핵심 핫플레이스 대로변에 점포를 개설하여 높은 매출과 브랜드 영향력을 누립니다.";
      tags = ["고자본 투자", "오피스/핫플레이스", "고수익 지향"];
      sectors = ["일식/이자카야", "중식/마라탕", "샐러드/브런치"];
    } else if (ans2 === 1) {
      title = "트렌디 핫플레이스 지향형 창업가";
      description = "주말 및 야간 유동인구가 폭발하는 상권에서 트렌드에 적극 편승하여 바짝 일하고 고수익을 거두는 성향입니다.";
      tags = ["고수익/주말야간", "트렌드 민감", "집객 중심"];
      sectors = ["치킨/맥주", "일식/이자카야", "펍/바", "수제버거"];
    }

    // Filter districts and franchises
    const recommendedDistricts = DISTRICTS.filter(d => 
      d.recommendedSectors.some(s => sectors.includes(s))
    ).slice(0, 3);

    const recommendedFranchises = FRANCHISES.filter(f => 
      sectors.includes(f.sector)
    ).slice(0, 3);

    setUserProfile({
      title,
      description,
      tags,
      recommendedDistricts,
      recommendedFranchises
    });
    setCurrentStep(SURVEY_QUESTIONS.length + 1);
  };

  const handleReset = () => {
    setAnswers({});
    setUserProfile(null);
    setCurrentStep(0);
  };

  const progressPercentage = currentStep === 0 
    ? 0 
    : currentStep > SURVEY_QUESTIONS.length 
    ? 100 
    : Math.round((currentStep / SURVEY_QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/gemini-12" className="text-xl font-black tracking-tighter text-zinc-950 font-mono">
            GEMINI <span className="text-blue-600">12</span>
          </Link>
          <Link href="/gemini-12" className="text-xs font-mono text-zinc-500 hover:text-zinc-950">
            온보딩 나가기
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 flex flex-col justify-center">
        {/* Progress Bar (Minimalist) */}
        {currentStep > 0 && currentStep <= SURVEY_QUESTIONS.length && (
          <div className="w-full bg-zinc-200 h-1 mb-8 rounded-none overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        )}

        <div className="bg-white border border-zinc-200 p-8 md:p-12 rounded-none shadow-sm">
          {/* STEP 0: Intro */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold text-blue-600 border border-blue-600 px-2.5 py-0.5 rounded-none uppercase">
                Step 00: User Profiling Engine
              </span>
              <h2 className="text-3xl font-black font-mono text-zinc-950 uppercase leading-tight">
                나만의 창업 성향 분석
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                성공적인 창업은 어설픈 감이 아닌 정확한 자기 성향과 자산 상황 분석에서 출발합니다. 
                3가지 가벼운 질문을 통해 당신이 기피하는 리스크, 선호하는 라이프스타일, 예산 수준을 추출하고, 
                그에 최적화된 서울 핵심 행정동과 프랜차이즈 후보군을 매칭해 드립니다.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="w-full md:w-auto bg-zinc-950 text-white font-bold text-sm px-8 py-4 hover:bg-blue-600 transition-colors rounded-none inline-flex items-center justify-center space-x-2 font-mono"
                >
                  <span>성향 분석 시작하기</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 1~3: Questions */}
          {currentStep > 0 && currentStep <= SURVEY_QUESTIONS.length && (
            <div className="space-y-6">
              <div className="flex justify-between items-center text-xs font-mono font-bold text-zinc-400">
                <span className="text-blue-600 uppercase">Question 0{currentStep} of 0{SURVEY_QUESTIONS.length}</span>
                <span>{progressPercentage}% Complete</span>
              </div>
              
              <h3 className="text-xl font-bold text-zinc-950 leading-snug">
                {SURVEY_QUESTIONS[currentStep - 1].question}
              </h3>

              <div className="space-y-3 pt-2">
                {SURVEY_QUESTIONS[currentStep - 1].options.map((option, idx) => {
                  const isSelected = answers[currentStep] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(currentStep, idx)}
                      className={`w-full text-left p-5 border transition-all rounded-none flex items-start space-x-4 ${
                        isSelected 
                          ? "border-blue-600 bg-blue-50/30 text-zinc-950" 
                          : "border-zinc-200 hover:border-zinc-500 bg-white text-zinc-700"
                      }`}
                    >
                      <div className={`mt-0.5 w-4 h-4 border flex items-center justify-center rounded-none flex-shrink-0 ${
                        isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-zinc-300"
                      }`}>
                        {isSelected && <Check size={10} strokeWidth={4} />}
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-bold">{option.text}</div>
                        <div className="text-xs text-zinc-500 font-mono">{option.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-zinc-100 flex justify-between items-center">
                <button
                  onClick={handlePrev}
                  className="text-xs font-mono font-bold text-zinc-500 hover:text-zinc-950 inline-flex items-center space-x-1"
                >
                  <ArrowLeft size={14} />
                  <span>이전 단계</span>
                </button>

                <button
                  onClick={handleNext}
                  disabled={answers[currentStep] === undefined}
                  className={`px-6 py-3 text-xs font-bold font-mono inline-flex items-center space-x-1 rounded-none ${
                    answers[currentStep] !== undefined
                      ? "bg-zinc-950 text-white hover:bg-blue-600 transition-colors"
                      : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                  }`}
                >
                  <span>{currentStep === SURVEY_QUESTIONS.length ? "결과 도출" : "다음 단계"}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Results */}
          {currentStep > SURVEY_QUESTIONS.length && userProfile && (
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-blue-600 border border-blue-600 px-2.5 py-0.5 rounded-none uppercase">
                  Analysis Complete
                </span>
                <h3 className="text-2xl font-black font-mono text-zinc-950 uppercase leading-none">
                  성향 분석 결과
                </h3>
              </div>

              {/* Profile Card */}
              <div className="border-2 border-zinc-950 p-6 bg-zinc-50 rounded-none space-y-4">
                <div className="flex flex-wrap gap-2">
                  {userProfile.tags.map((t, i) => (
                    <span key={i} className="bg-zinc-900 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-none">
                      #{t}
                    </span>
                  ))}
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-black text-blue-600 font-mono">{userProfile.title}</h4>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {userProfile.description}
                  </p>
                </div>
              </div>

              {/* Recommended Districts */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest">
                  추천 행정동 (Top 3)
                </h4>
                <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                  {userProfile.recommendedDistricts.map((d) => (
                    <div key={d.id} className="py-4 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-zinc-900 text-sm">{d.name}</span>
                        <span className="text-xs text-zinc-400 font-mono ml-2">({d.engName})</span>
                        <div className="text-xs text-zinc-600 mt-1">{d.description}</div>
                      </div>
                      <Link
                        href={`/gemini-12/map?select=${d.id}`}
                        className="bg-white border border-zinc-300 hover:border-zinc-950 text-zinc-950 text-xs font-mono font-bold px-3 py-1.5 transition-colors rounded-none inline-flex items-center space-x-1"
                      >
                        <span>지도 탐색</span>
                        <Compass size={12} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Franchises */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest">
                  추천 프랜차이즈 브랜드
                </h4>
                <div className="grid sm:grid-cols-3 gap-4">
                  {userProfile.recommendedFranchises.map((f) => (
                    <div key={f.id} className="border border-zinc-200 p-4 bg-white rounded-none flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono font-bold text-blue-600 border border-blue-600 px-1.5 py-0.2">
                          {f.sector}
                        </span>
                        <div className="font-bold text-zinc-900 text-sm">{f.name}</div>
                        <p className="text-xs text-zinc-500 leading-snug">{f.description}</p>
                      </div>
                      <div className="pt-4 mt-4 border-t border-zinc-100 text-xs font-mono text-zinc-600 space-y-1">
                        <div>창업 비용: ~{f.initialCost.toLocaleString()}만원</div>
                        <div>평균 매출: {f.avgMonthlyRevenue.toLocaleString()}만원</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom buttons */}
              <div className="pt-6 border-t border-zinc-200 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/gemini-12/map"
                  className="flex-1 bg-blue-600 text-white font-bold text-sm px-6 py-3.5 hover:bg-zinc-950 transition-colors text-center rounded-none font-mono inline-flex items-center justify-center space-x-2"
                >
                  <span>지도로 이동하여 정밀 분석</span>
                  <Compass size={16} />
                </Link>
                <button
                  onClick={handleReset}
                  className="border border-zinc-300 text-zinc-500 hover:border-zinc-950 hover:text-zinc-950 text-sm font-bold px-6 py-3.5 transition-colors rounded-none font-mono inline-flex items-center justify-center space-x-1"
                >
                  <RefreshCw size={14} />
                  <span>다시 테스트하기</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
