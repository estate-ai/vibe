"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Compass, CheckCircle2, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../_components/ui/card";
import { Button } from "../_components/ui/button";
import { onboardingQuestions, personaResults, districtsData, DistrictData } from "../_components/fixture/data";

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [calculatedPersona, setCalculatedPersona] = useState<string | null>(null);

  // Load saved state on mount
  useEffect(() => {
    const savedPersona = localStorage.getItem("g15_persona");
    if (savedPersona && personaResults[savedPersona]) {
      setCalculatedPersona(savedPersona);
      setIsCompleted(true);
    }
  }, []);

  const handleSelectOption = (persona: string) => {
    const nextAnswers = [...answers, persona];
    setAnswers(nextAnswers);

    if (currentStep < onboardingQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate majority persona
      const tallies: Record<string, number> = {};
      nextAnswers.forEach((p) => {
        tallies[p] = (tallies[p] || 0) + 1;
      });

      let maxCount = 0;
      let winningPersona = "BALANCED"; // default fallback
      Object.entries(tallies).forEach(([personaName, count]) => {
        if (count > maxCount) {
          maxCount = count;
          winningPersona = personaName;
        }
      });

      // Save to localStorage
      localStorage.setItem("g15_persona", winningPersona);
      setCalculatedPersona(winningPersona);
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    localStorage.removeItem("g15_persona");
    setAnswers([]);
    setCurrentStep(0);
    setIsCompleted(false);
    setCalculatedPersona(null);
  };

  const questionData = onboardingQuestions[currentStep];
  const personaInfo = calculatedPersona ? personaResults[calculatedPersona] : null;
  const recommendedDistricts: DistrictData[] = personaInfo
    ? districtsData.filter((d) => personaInfo.recommendedDistricts.includes(d.id))
    : [];

  return (
    <div className="flex-1 bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {!isCompleted ? (
            /* QUIZ INTERFACE */
            <motion.div
              key={`question-${currentStep}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {/* Progress bar */}
              <div className="mb-6 flex items-center justify-between text-xs text-zinc-400 font-medium">
                <span>질문 {currentStep + 1} / {onboardingQuestions.length}</span>
                <div className="w-32 bg-zinc-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full transition-all duration-300"
                    style={{
                      width: `${((currentStep + 1) / onboardingQuestions.length) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>

              <Card className="border border-zinc-200 shadow-sm bg-white overflow-hidden">
                <CardHeader className="p-8 pb-6 border-b-0">
                  <CardTitle className="text-xl sm:text-2xl font-extrabold text-zinc-900 leading-snug">
                    {questionData.question}
                  </CardTitle>
                  <CardDescription className="text-zinc-500 mt-1">
                    본인의 창업 준비 상황 및 가치관에 맞는 선택지를 선택하세요.
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="px-8 pb-8 pt-0 flex flex-col gap-3.5">
                  {questionData.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(option.persona)}
                      className="w-full text-left p-5 border border-zinc-200 rounded-xl hover:border-blue-600 hover:bg-blue-50/10 focus:outline-none transition-all duration-150 cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex-1 pr-4">
                        <span className="block text-sm sm:text-base font-bold text-zinc-850 group-hover:text-blue-600 transition-colors">
                          {option.text}
                        </span>
                        <span className="block text-xs text-zinc-400 mt-1.5 font-normal leading-normal">
                          {option.desc}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                    </button>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            /* RESULTS SCREEN */
            <motion.div
              key="result-screen"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
            >
              <Card className="border border-zinc-200 shadow-md bg-white overflow-hidden rounded-2xl">
                {/* Result header */}
                <div className="bg-blue-600 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-block text-[10px] font-bold tracking-wider text-blue-100 bg-blue-700/60 rounded-full px-3 py-1 mb-2.5">
                      창업가 성향 분석 결과
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                      {personaInfo?.title}
                    </h2>
                  </div>
                  <CheckCircle2 className="w-12 h-12 text-blue-100/90 flex-shrink-0 hidden sm:block" />
                </div>

                <CardContent className="p-8">
                  {/* Persona description */}
                  <div className="mb-8">
                    <h4 className="text-xs font-bold text-zinc-450 uppercase tracking-wide mb-2">
                      성향 요약
                    </h4>
                    <p className="text-sm text-zinc-600 leading-relaxed bg-zinc-50 border border-zinc-200/60 rounded-xl p-4">
                      {personaInfo?.desc}
                    </p>
                  </div>

                  {/* Recommended Sectors / Franchises */}
                  <div className="grid sm:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="text-xs font-bold text-zinc-450 uppercase tracking-wide mb-3">
                        추천 어울리는 업종
                      </h4>
                      <div className="flex flex-col gap-2">
                        {personaInfo?.recommendedSectors.map((sector, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs font-bold text-zinc-800 bg-zinc-50 border border-zinc-250/70 rounded-lg px-3 py-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                            {sector}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-zinc-450 uppercase tracking-wide mb-3">
                        추천 프랜차이즈 후보
                      </h4>
                      <div className="flex flex-col gap-2">
                        {personaInfo?.franchises.map((brand, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs font-bold text-zinc-800 bg-zinc-50 border border-zinc-250/70 rounded-lg px-3 py-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                            {brand}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Matching Districts */}
                  <div className="border-t border-zinc-100 pt-8">
                    <h4 className="text-xs font-bold text-zinc-450 uppercase tracking-wide mb-4">
                      맞춤형 추천 행정동 상권
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {recommendedDistricts.map((district) => (
                        <div
                          key={district.id}
                          className="border border-zinc-200 rounded-xl p-4.5 hover:border-zinc-300 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-start mb-1.5">
                              <span className="text-sm font-bold text-zinc-900">
                                {district.nameKo}
                              </span>
                              <span className="text-[10px] text-zinc-400 font-medium">
                                {district.nameEn}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                              {district.desc}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-zinc-100 text-xs font-mono">
                            <div>
                              <span className="text-zinc-400 block text-[9px]">월평균 매출</span>
                              <span className="font-bold text-zinc-800">
                                {district.avgSales.toLocaleString()}만원
                              </span>
                            </div>
                            <div>
                              <span className="text-zinc-400 block text-[9px]">3년 생존율</span>
                              <span className="font-bold text-emerald-600">
                                {district.survivalRate3Year}%
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>

                {/* Footer Controls */}
                <CardFooter className="bg-zinc-50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-200/60">
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    className="w-full sm:w-auto text-xs font-semibold flex items-center justify-center gap-1.5 rounded-lg py-2.5"
                  >
                    <RotateCcw className="w-4 h-4" /> 다시 테스트하기
                  </Button>

                  <Link
                    href={`/gemini-15/map?persona=${calculatedPersona}`}
                    className="block w-full sm:w-auto"
                  >
                    <Button className="w-full justify-center text-xs font-semibold flex items-center gap-1.5 rounded-lg py-2.5">
                      <Compass className="w-4 h-4" /> 상권 지도에서 상세 분석
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
