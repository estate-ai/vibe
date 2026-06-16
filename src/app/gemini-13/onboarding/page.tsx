'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Compass, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '../_components/ui/Button';
import { DISTRICTS, FRANCHISES } from '../_components/fixture/mockData';

interface Question {
  id: number;
  text: string;
  options: {
    label: string;
    description: string;
    value: string;
    points: { budget: number; target: string; sector: string };
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: '창업 준비 과정에서 본인의 자본금(예산) 규모는 어떻게 되나요?',
    options: [
      {
        label: '5천만 원 이하 (소자본)',
        description: '최소 예산으로 빠른 손익분기 도달을 목표로 합니다.',
        value: 'low',
        points: { budget: 4000, target: '1인 가구', sector: '배달전문' },
      },
      {
        label: '5천만 원 ~ 1억 5천만 원 (중자본)',
        description: '안정적인 보증금과 프랜차이즈 개설 비용을 커버합니다.',
        value: 'medium',
        points: { budget: 10000, target: '20대', sector: '카페/디저트' },
      },
      {
        label: '1억 5천만 원 이상 (고자본)',
        description: '주요 상권 내 메인 입지와 대형 공간 조성을 염두에 둡니다.',
        value: 'high',
        points: { budget: 20000, target: '고소득층', sector: '다이닝' },
      },
    ],
  },
  {
    id: 2,
    text: '매장을 운영하며 가장 마주하기 싫은 상황은 무엇인가요?',
    options: [
      {
        label: '극심한 고객 클레임과 높은 서비스 피로도',
        description: '소통보다는 비대면 및 회전율에만 집중하고 싶습니다.',
        value: 'unfriendly',
        points: { budget: 0, target: '1인 가구', sector: '무인매장' },
      },
      {
        label: '주말이나 연휴 기간의 급격한 매출 공백',
        description: '주 7일 고르게 수익이 발생하는 생활형 매장을 선호합니다.',
        value: 'weekend-empty',
        points: { budget: 0, target: '가족단위', sector: '분식/스낵' },
      },
      {
        label: '유행이 지나 손님이 한 번에 끊기는 위기',
        description: '트렌드 변화에 휩쓸리지 않는 안정적인 아이템을 원합니다.',
        value: 'trend-risk',
        points: { budget: 0, target: '직장인', sector: '테이크아웃 커피' },
      },
    ],
  },
  {
    id: 3,
    text: '창업의 가장 주된 성공 가치관은 무엇인가요?',
    options: [
      {
        label: '투자 대비 고수익 (리스크를 감수하는 성장)',
        description: '힙한 트렌드세터를 유치해 브랜드 파워를 극대화합니다.',
        value: 'high-growth',
        points: { budget: 0, target: '트렌드세터', sector: '패션/소품' },
      },
      {
        label: '리스크 최소화 (꾸준하고 안정적인 월 매출)',
        description: '직장인, 거주민 등 확실한 고정 충성고객을 확보합니다.',
        value: 'low-risk',
        points: { budget: 0, target: '직장인', sector: '다이닝' },
      },
      {
        label: '소자본 창업 / 오토 매장 (부업 형태의 편의성)',
        description: '인력 의존도를 최소화하고 효율적인 시스템으로 구동합니다.',
        value: 'auto-pilot',
        points: { budget: 0, target: '대학생', sector: '무인매장' },
      },
    ],
  },
  {
    id: 4,
    text: '주요 타겟으로 삼고 싶은 핵심 연령 및 타겟층은 누구인가요?',
    options: [
      {
        label: '트렌드에 민감한 2030 대학생 및 젊은 소비자',
        description: '감각적인 비주얼과 바이럴 효과를 중시합니다.',
        value: 'young',
        points: { budget: 0, target: '20대', sector: '카페/디저트' },
      },
      {
        label: '안정적인 구매력을 가진 오피스 직장인',
        description: '주중의 신속한 서비스와 단체 회식을 타겟팅합니다.',
        value: 'office',
        points: { budget: 0, target: '직장인', sector: '다이닝' },
      },
      {
        label: '1인 가구 및 주거 밀집지 거주민',
        description: '접근성이 높고 포장/배달 빈도가 높은 가성비 위주.',
        value: 'residential',
        points: { budget: 0, target: '1인 가구', sector: '배달전문' },
      },
    ],
  },
];

interface Persona {
  name: string;
  keyPhrase: string;
  description: string;
  recommendedSectors: string[];
  districtIds: string[];
  franchiseIds: string[];
  pointColor: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [resultPersona, setResultPersona] = useState<Persona | null>(null);

  const handleSelectOption = (optionValue: string) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentStep] = optionValue;
    setAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      calculateResult();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const resetOnboarding = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResult(false);
    setResultPersona(null);
  };

  const calculateResult = () => {
    // Basic logic to mapping answers to a persona type
    // answers[0] = budget size ('low', 'medium', 'high')
    // answers[2] = success values ('high-growth', 'low-risk', 'auto-pilot')
    const budget = answers[0];
    const risk = answers[2];

    let persona: Persona;

    if (budget === 'low') {
      persona = {
        name: '실속형 가성비 배달창업가',
        keyPhrase: '최소 자본으로 배달과 자동화에 집중하는 알짜 전략가',
        description: '보증금과 임대료가 저렴한 C급지 1.5층이나 이면도로 상권을 적극 타겟팅하며, 1인 거주 배후수요가 높은 지역을 무대로 삼습니다. 인건비를 최소화한 기획이 필수적입니다.',
        recommendedSectors: ['배달전문', '무인매장', '분식/스낵'],
        districtIds: ['d3'], // 신림동
        franchiseIds: ['f2', 'f3'], // 메가커피, 엽기떡볶이
        pointColor: 'text-emerald-600 bg-emerald-50 border-emerald-100',
      };
    } else if (budget === 'high' && risk === 'high-growth') {
      persona = {
        name: '스페셜티 프리미엄 디렉터',
        keyPhrase: '독자적인 브랜드 감성으로 2030 힙스터를 매료하는 비주얼 기획자',
        description: '브랜드 컨셉과 공간 가치가 사업 성공의 핵심입니다. 임대료가 비싸더라도 젊은 유동인구의 발길이 꾸준하며, SNS 업로드가 활발한 크리에이티브 지대에 어울립니다.',
        recommendedSectors: ['카페/디저트', '다이닝', '패션/소품'],
        districtIds: ['d1', 'd2'], // 성수동, 한남동
        franchiseIds: ['f1', 'f4'], // 블루보틀, 올리브영
        pointColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
      };
    } else if (risk === 'low-risk' || budget === 'high') {
      persona = {
        name: '안정성 지향 오피스 정복자',
        keyPhrase: '평일 막강한 직장인 구매력을 바탕으로 꾸준한 현금흐름을 만드는 금융가',
        description: '주말 매출 공백은 감수하되, 직장인들의 고정된 식대 지출 및 대형 프랜차이즈 점포의 신뢰성을 무기로 삼습니다. 단골 확보를 위한 시스템과 주말 보완 모델이 결합되면 최상입니다.',
        recommendedSectors: ['다이닝', '테이크아웃 커피', '한식/양식'],
        districtIds: ['d4', 'd6'], // 여의도동, 대치동
        franchiseIds: ['f2', 'f5'], // 메가커피, 역전할머니맥주
        pointColor: 'text-blue-600 bg-blue-50 border-blue-100',
      };
    } else {
      persona = {
        name: '트렌드 리더 팝업 크리에이터',
        keyPhrase: '문화와 유흥의 중심에서 폭넓은 20대 소비력을 포섭하는 엔터테이너',
        description: '야간 인구와 대학생 상시 유동인구를 타겟으로, 계절적 이벤트와 소셜 마케팅으로 단기간 고수익 매출을 당기는 유동적 전략에 알맞습니다.',
        recommendedSectors: ['주점/포차', '카페/디저트', '뷰티/네일'],
        districtIds: ['d5', 'd1'], // 홍대/서교동, 성수동
        franchiseIds: ['f3', 'f5'], // 엽기떡볶이, 역전할머니맥주
        pointColor: 'text-rose-600 bg-rose-50 border-rose-100',
      };
    }

    setResultPersona(persona);
    setShowResult(true);

    // Save configuration in session storage for map page to read
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('gemini13_onboarding_persona', JSON.stringify(persona));
      sessionStorage.setItem('gemini13_onboarding_budget', budget);
    }
  };

  const handleApplyToMap = () => {
    if (!resultPersona) return;
    const districtId = resultPersona.districtIds[0];
    const budgetParam = answers[0];
    router.push(`/gemini-13/map?district=${districtId}&budget=${budgetParam}&persona=${resultPersona.name}`);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-[#fbfbfc]">
      <div className="w-full max-w-2xl bg-white border border-zinc-200/80 rounded-xl p-8 relative min-h-[460px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={`question-${currentStep}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col justify-between"
            >
              {/* Question Header */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-bold text-zinc-400 tracking-wider">
                    STEP {currentStep + 1} OF {QUESTIONS.length}
                  </span>
                  <div className="w-24 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full transition-all duration-300"
                      style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-zinc-900 leading-snug mb-6">
                  {QUESTIONS[currentStep].text}
                </h2>

                <div className="flex flex-col gap-3">
                  {QUESTIONS[currentStep].options.map((option, idx) => {
                    const isSelected = answers[currentStep] === option.value;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(option.value)}
                        className={`w-full text-left p-4 rounded-lg border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/50'
                            : 'border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold text-zinc-900">{option.label}</span>
                          {isSelected && (
                            <span className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">{option.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex justify-between items-center mt-10 border-t border-zinc-100 pt-6">
                <Button
                  variant="ghost"
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className="flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> 이전
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={!answers[currentStep]}
                  className="flex items-center gap-1.5"
                >
                  {currentStep === QUESTIONS.length - 1 ? '성향 분석하기' : '다음'}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col justify-between"
            >
              {/* Result View */}
              <div className="flex flex-col gap-6">
                <div className="text-center pb-2">
                  <div className="inline-flex items-center gap-2 p-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold mb-4 justify-center">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>성향 진단 결과</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-zinc-950 tracking-tight leading-normal">
                    {resultPersona?.name}
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1.5 font-medium italic">
                    &quot;{resultPersona?.keyPhrase}&quot;
                  </p>
                </div>

                <div className="bg-zinc-50 p-5 rounded-lg border border-zinc-150 flex flex-col gap-4 text-left">
                  <div>
                    <h4 className="text-xs font-bold text-zinc-400 tracking-wide uppercase">유형 요약</h4>
                    <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                      {resultPersona?.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-zinc-400 tracking-wide uppercase mb-2">권장 창업 업종</h4>
                    <div className="flex flex-wrap gap-2">
                      {resultPersona?.recommendedSectors.map((s, i) => (
                        <span key={i} className="text-xs bg-white border border-zinc-200 text-zinc-700 px-2.5 py-1 rounded-full font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border border-zinc-200/80 rounded-lg p-4 bg-white flex flex-col justify-between">
                    <h4 className="text-xs font-bold text-zinc-400 tracking-wide uppercase mb-3 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-indigo-600" />
                      추천 매칭 행정동
                    </h4>
                    {resultPersona?.districtIds.map((did) => {
                      const district = DISTRICTS.find((d) => d.id === did);
                      return (
                        <div key={did} className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-zinc-900">{district?.name}</span>
                          <span className="text-xs text-indigo-600 font-semibold">{district?.growthTrend}% 성장세</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border border-zinc-200/80 rounded-lg p-4 bg-white flex flex-col justify-between">
                    <h4 className="text-xs font-bold text-zinc-400 tracking-wide uppercase mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      매칭 프랜차이즈 후보
                    </h4>
                    <div className="flex flex-col gap-2">
                      {resultPersona?.franchiseIds.map((fid) => {
                        const franchise = FRANCHISES.find((f) => f.id === fid);
                        return (
                          <div key={fid} className="flex justify-between items-center">
                            <span className="text-xs font-medium text-zinc-800">{franchise?.name}</span>
                            <span className="text-[10px] bg-zinc-100 text-zinc-500 px-1.5 py-0.5 rounded-sm">
                              비용 {franchise ? (franchise.startupCost / 10000).toFixed(1) : 0}억
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8 border-t border-zinc-100 pt-6">
                <Button variant="outline" onClick={resetOnboarding} className="flex-1 flex items-center justify-center gap-1.5">
                  <RefreshCw className="w-4 h-4" /> 다시 분석하기
                </Button>
                <Button onClick={handleApplyToMap} className="flex-[2] flex items-center justify-center gap-1.5">
                  이 설정으로 몰입형 지도 탐색하기
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
