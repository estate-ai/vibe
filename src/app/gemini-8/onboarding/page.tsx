"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ArrowLeft, ArrowRight, Loader2, Sparkles, MapPin, RefreshCw, BarChart2 } from "lucide-react";
import { Card, CardFooter, cn } from "../_components/ui/card";
import { Button } from "../_components/ui/button";
import { onboardingQuestions, mockDistricts, mockFranchises } from "../_components/fixture/reports";

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<number, string>>({});
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [showResult, setShowResult] = React.useState(false);

  // Result computed state
  const [personaKeyword, setPersonaKeyword] = React.useState("");
  const [personaDesc, setPersonaDesc] = React.useState("");
  const [matchedDistricts, setMatchedDistricts] = React.useState<typeof mockDistricts>([]);
  const [matchedFranchises, setMatchedFranchises] = React.useState<typeof mockFranchises>([]);

  const handleSelectOption = (qId: number, val: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleNext = () => {
    if (currentStep < onboardingQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Analyze results
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResult(true);
        computePersona();
      }, 1800);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const computePersona = () => {
    const budget = answers[1]; // low, mid, high
    const operation = answers[2]; // delivery, hall, unmanned
    const dislike = answers[3]; // bad_customer, high_rent, staff_issue
    const vibe = answers[4]; // office, hotplace, resident

    let keyword = "합리적 실속형 창업가";
    let desc = "안정적인 고정비를 지향하고 합리적인 리스크 관리를 최우선으로 생각합니다.";
    let filteredDistricts = [mockDistricts[4]]; // Eunpyeong (default stable)
    let filteredFranchises = [mockFranchises[2], mockFranchises[4]]; // bhc, GS25

    if (budget === "low" && operation === "delivery") {
      keyword = "소자본 배달특화 실력파 창업가";
      desc = "초기 예산을 최소화하여 리스크를 낮추고 오프라인 홀 서비스 노력을 생략하여 마진율과 배달 운영에 최적화된 설정을 선호합니다.";
      filteredDistricts = [mockDistricts[4], mockDistricts[1]]; // Eunpyeong (resident), Hongdae (young delivery)
      filteredFranchises = [mockFranchises[2], mockFranchises[0]]; // bhc, MegaCoffee
    } else if (budget === "high" && vibe === "office") {
      keyword = "오피스 고소득 매칭 든든한 투자자";
      desc = "안정적인 대규모 자본을 투자하여, 직장인이 몰리는 강남이나 여의도 등 핵심 상권에서 탄탄한 단골 확보 및 프랜차이즈 오토 매장 구축에 유리한 유형입니다.";
      filteredDistricts = [mockDistricts[0], mockDistricts[3]]; // Gangnam, Yeouido
      filteredFranchises = [mockFranchises[1], mockFranchises[3]]; // ParisBaguette, Subway
    } else if (operation === "unmanned" || dislike === "staff_issue") {
      keyword = "무인 스마트형 고효율 1인 창업가";
      desc = "인적 관리 스트레스를 최소화하고, 기술적 도구나 기기 자동화를 결합하여 유동인구 몫목에서 효율적인 세컨드 잡 혹은 오토 점포를 지향합니다.";
      filteredDistricts = [mockDistricts[2], mockDistricts[5]]; // Seongsu (young), Sinchon
      filteredFranchises = [mockFranchises[0], mockFranchises[4]]; // MegaCoffee, GS25
    } else if (vibe === "hotplace") {
      keyword = "트렌디 감성 핫플레이스 도전자";
      desc = "젊은 2030 세대의 힙한 소비 트렌드에 발맞추어, 성수동이나 홍대 등 개성이 뚜렷하게 발휘될 수 있는 시각적/경험 중심 요소를 선호합니다.";
      filteredDistricts = [mockDistricts[2], mockDistricts[1]]; // Seongsu, Hongdae
      filteredFranchises = [mockFranchises[0], mockFranchises[3]]; // MegaCoffee, Subway
    }

    setPersonaKeyword(keyword);
    setPersonaDesc(desc);
    setMatchedDistricts(filteredDistricts);
    setMatchedFranchises(filteredFranchises);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
  };

  const currentQuestion = onboardingQuestions[currentStep];
  const progressPercent = Math.round(((currentStep + 1) / onboardingQuestions.length) * 100);

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <Loader2 className="h-12 w-12 text-zinc-900 animate-spin dark:text-zinc-50" />
        <div className="space-y-2">
          <h2 className="text-xl font-bold tracking-tight">창업가 성향 빅데이터 매칭 중...</h2>
          <p className="text-sm text-zinc-500 max-w-xs mx-auto">
            예산, 성향, 리스크 회피 지표를 기반으로 최적의 서울 상권 행정동과 연결점수를 도출하는 중입니다.
          </p>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
        {/* Result Header */}
        <section className="bg-zinc-900 text-white rounded-2xl p-8 dark:bg-zinc-900 border border-zinc-800 flex flex-col md:flex-row items-start justify-between gap-6 shadow-md">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-800 text-xs font-semibold text-zinc-300">
              <Sparkles className="h-3.5 w-3.5 text-yellow-400" />
              성향 분석 결과
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {personaKeyword}
            </h1>
            <p className="text-zinc-400 text-sm max-w-xl leading-relaxed">
              {personaDesc}
            </p>
          </div>
          <Button variant="secondary" onClick={handleReset} className="font-semibold flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            다시 테스트하기
          </Button>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Matched Districts */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-red-500" />
              추천 상권 리스트
            </h2>
            <div className="space-y-4">
              {matchedDistricts.map((district) => (
                <Card key={district.id} hoverEffect className="p-5">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-zinc-400">지표 {district.growthIndex}점</span>
                      <h3 className="font-bold text-zinc-900 dark:text-zinc-50">{district.name}</h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">{district.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-zinc-50 dark:border-zinc-800 text-[10px] text-zinc-500 dark:text-zinc-400">
                    <div>
                      <span className="block font-medium">유동인구</span>
                      <span className="font-bold text-zinc-900 dark:text-zinc-50">{district.floatingPop}</span>
                    </div>
                    <div>
                      <span className="block font-medium">매출 규모</span>
                      <span className="font-bold text-zinc-900 dark:text-zinc-50">{district.salesVolume}</span>
                    </div>
                    <div>
                      <span className="block font-medium">평균 임대료</span>
                      <span className="font-bold text-zinc-900 dark:text-zinc-50">{district.rentCost}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Link href={`/gemini-8/map?district=${district.id}`}>
                      <Button size="sm" className="text-xs font-semibold">
                        지도에서 상권 분석하기
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Matched Franchises */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
              추천 프랜차이즈 브랜드
            </h2>
            <div className="space-y-4">
              {matchedFranchises.map((fran) => (
                <Card key={fran.id} hoverEffect className="p-5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 text-[9px] font-bold">
                        {fran.category}
                      </span>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">적합도 {fran.score}%</span>
                    </div>
                    <h3 className="font-bold text-zinc-900 dark:text-zinc-50 mt-1.5">{fran.name}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">{fran.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-zinc-50 dark:border-zinc-800 text-[10px] text-zinc-500 dark:text-zinc-400">
                    <div>
                      <span className="block font-medium">최소 창업예산</span>
                      <span className="font-bold text-zinc-900 dark:text-zinc-50">{fran.minBudget}</span>
                    </div>
                    <div>
                      <span className="block font-medium">평균 월 매출</span>
                      <span className="font-bold text-zinc-900 dark:text-zinc-50">{fran.avgRevenue}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Call to action */}
        <section className="bg-slate-50 border border-zinc-150 rounded-2xl p-6 dark:bg-zinc-900 dark:border-zinc-800 flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1">
            <h4 className="font-bold text-zinc-900 dark:text-zinc-50">내 성향을 지도로 연동하기</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">지도 매칭 페이지로 이동하여 설정한 조건에 따른 상세한 필터링 결과를 즉시 확인하세요.</p>
          </div>
          <Link href="/gemini-8/map">
            <Button className="font-bold">지도 화면으로 이동</Button>
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Onboarding Wizard Card */}
      <Card className="p-8 shadow-xs border border-zinc-100 dark:border-zinc-800">
        <div className="flex flex-col space-y-2 mb-6">
          <div className="flex justify-between items-center text-xs text-zinc-400 font-bold">
            <span>질문 {currentStep + 1} / {onboardingQuestions.length}</span>
            <span>{progressPercent}% 완료</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-zinc-100 rounded-full dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-zinc-900 dark:bg-zinc-50 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((opt) => {
              const isSelected = answers[currentQuestion.id] === opt.val;
              return (
                <button
                  key={opt.val}
                  onClick={() => handleSelectOption(currentQuestion.id, opt.val)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between",
                    isSelected
                      ? "border-zinc-900 bg-zinc-50 text-zinc-900 font-semibold dark:border-zinc-50 dark:bg-zinc-900 dark:text-zinc-50"
                      : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50/50 dark:border-zinc-850 dark:hover:border-zinc-700"
                  )}
                >
                  <span className="text-sm">{opt.text}</span>
                  <div className={cn(
                    "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                    isSelected
                      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                      : "border-zinc-300 dark:border-zinc-750"
                  )}>
                    {isSelected && <Check className="h-3 w-3" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <CardFooter className="flex justify-between items-center p-0 pt-6 mt-8 border-t border-zinc-100 dark:border-zinc-800">
          <Button
            variant="ghost"
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="flex items-center gap-1 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            이전
          </Button>

          <Button
            onClick={handleNext}
            disabled={!answers[currentQuestion.id]}
            className="flex items-center gap-1 text-sm font-semibold"
          >
            {currentStep === onboardingQuestions.length - 1 ? "결과 분석" : "다음"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
