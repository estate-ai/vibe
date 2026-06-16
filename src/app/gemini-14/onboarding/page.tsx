"use client";

import React, { useState } from "react";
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

  const [isInitialized] = useState(() => {
    const savedPersona = typeof window !== "undefined" ? localStorage.getItem("g14_persona") : null;
    if (savedPersona && personaResults[savedPersona]) {
      setCalculatedPersona(savedPersona);
      setIsCompleted(true);
    }
    return true;
  });

  const handleSelectOption = (persona: string) => {
    const nextAnswers = [...answers, persona];
    setAnswers(nextAnswers);

    if (currentStep < onboardingQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate result persona
      const tallies: Record<string, number> = {};
      nextAnswers.forEach((p) => {
        tallies[p] = (tallies[p] || 0) + 1;
      });

      // Find the persona with the highest count
      let maxCount = 0;
      let winningPersona = "BALANCED"; // default fallback
      Object.entries(tallies).forEach(([personaName, count]) => {
        if (count > maxCount) {
          maxCount = count;
          winningPersona = personaName;
        }
      });

      // Save to localStorage
      localStorage.setItem("g14_persona", winningPersona);
      setCalculatedPersona(winningPersona);
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    localStorage.removeItem("g14_persona");
    setAnswers([]);
    setCurrentStep(0);
    setIsCompleted(false);
    setCalculatedPersona(null);
  };

  // Get current question details
  const questionData = onboardingQuestions[currentStep];

  // Get persona details
  const personaInfo = calculatedPersona ? personaResults[calculatedPersona] : null;
  const recommendedDistricts: DistrictData[] = personaInfo
    ? districtsData.filter((d) => personaInfo.recommendedDistricts.includes(d.id))
    : [];

  return (
    <div className="flex-1 bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {!isCompleted ? (
            /* QUESTIONNAIRE FLOW */
            <motion.div
              key={`question-${currentStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Progress Indicator */}
              <div className="mb-6 flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 uppercase">
                  QUESTION {currentStep + 1} OF {onboardingQuestions.length}
                </span>
                <div className="w-48 bg-zinc-200 h-1.5 rounded-none overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{
                      width: `${((currentStep + 1) / onboardingQuestions.length) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>

              <Card className="border border-zinc-200 shadow-sm bg-white">
                <CardHeader className="p-8 border-b-0">
                  <CardTitle className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950 leading-snug">
                    {questionData.question}
                  </CardTitle>
                  <CardDescription className="text-zinc-500 mt-1">
                    가장 본인의 성향 및 생각에 가까운 옵션을 선택해 주세요.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-8 pb-8 pt-0 flex flex-col gap-4">
                  {questionData.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(option.persona)}
                      className="w-full text-left p-5 border border-zinc-200 hover:border-indigo-600 hover:bg-zinc-50/50 focus:outline-none transition-all duration-200 cursor-pointer flex items-center justify-between group rounded-none"
                    >
                      <div className="flex-1 pr-4">
                        <span className="block text-sm font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors">
                          {option.text}
                        </span>
                        <span className="block text-xs text-zinc-400 mt-1 font-normal leading-normal">
                          {option.desc}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:text-indigo-600 transition-colors flex-shrink-0" />
                    </button>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            /* RESULTS SCREEN */
            <motion.div
              key="result-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border border-zinc-200 shadow-sm bg-white overflow-hidden">
                {/* Result Top Band */}
                <div className="bg-indigo-600 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-indigo-100 bg-indigo-700/50 border border-indigo-500 px-2 py-0.5 mb-2 font-mono">
                      RECOMMENDED PERSONA
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                      {personaInfo?.title}
                    </h2>
                  </div>
                  <CheckCircle2 className="w-12 h-12 text-indigo-100/80 flex-shrink-0 hidden sm:block" />
                </div>

                <CardContent className="p-8">
                  {/* Persona Description */}
                  <div className="mb-8">
                    <h4 className="text-xs font-mono font-bold tracking-wider text-zinc-400 uppercase mb-2">
                      성향 요약 및 설명
                    </h4>
                    <p className="text-sm text-zinc-600 leading-relaxed bg-zinc-50 p-4 border border-zinc-200/50">
                      {personaInfo?.desc}
                    </p>
                  </div>

                  {/* Recommended Sectors & Brands */}
                  <div className="grid sm:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="text-xs font-mono font-bold tracking-wider text-zinc-400 uppercase mb-3">
                        추천 적합 업종
                      </h4>
                      <div className="flex flex-col gap-2">
                        {personaInfo?.recommendedSectors.map((sector, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs font-bold text-zinc-800 bg-zinc-50 border border-zinc-200 px-3 py-2"
                          >
                            <span className="w-1.5 h-1.5 bg-indigo-600"></span>
                            {sector}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono font-bold tracking-wider text-zinc-400 uppercase mb-3">
                        매칭 프랜차이즈 브랜드
                      </h4>
                      <div className="flex flex-col gap-2">
                        {personaInfo?.franchises.map((brand, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs font-bold text-zinc-800 bg-zinc-50 border border-zinc-200 px-3 py-2"
                          >
                            <span className="w-1.5 h-1.5 bg-indigo-600"></span>
                            {brand}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommended Districts */}
                  <div className="border-t border-zinc-100 pt-8 mb-4">
                    <h4 className="text-xs font-mono font-bold tracking-wider text-zinc-400 uppercase mb-4">
                      성향 맞춤 추천 행정동 상권
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {recommendedDistricts.map((district) => (
                        <div
                          key={district.id}
                          className="border border-zinc-200 p-4 hover:border-zinc-300 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-sm font-bold text-zinc-950">
                                {district.nameKo}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-400">
                                {district.nameEn}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                              {district.desc}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-zinc-100 text-[11px] font-mono">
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
                    className="w-full sm:w-auto text-xs font-semibold py-2.5 flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> 다시 테스트하기
                  </Button>

                  <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <Link
                      href={`/gemini-14/map?persona=${calculatedPersona}`}
                      className="block w-full sm:w-auto"
                    >
                      <Button className="w-full justify-center text-xs font-semibold py-2.5 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" /> 상권 지도에서 비교하기
                      </Button>
                    </Link>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
