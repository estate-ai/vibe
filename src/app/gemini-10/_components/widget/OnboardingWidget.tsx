"use client";

import { useState } from "react";
import { onboardingQuestions, determineUserTower, userTowers, UserTower } from "../fixture/data";
import { ChevronRight, ArrowLeft, RefreshCw, Map, User } from "lucide-react";
import Link from "next/link";

export default function OnboardingWidget() {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [scores, setScores] = useState({
    delivery: 0,
    trendy: 0,
    stable: 0,
    auto: 0,
  });
  const [resultTower, setResultTower] = useState<UserTower | null>(null);

  // Initialize from localStorage on component load
  useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("g10_user_tower");
      if (saved && userTowers[saved]) {
        setResultTower(userTowers[saved]);
      }
    }
  });

  const handleSelectOption = (points: { delivery: number; trendy: number; stable: number; auto: number }) => {
    const nextScores = {
      delivery: scores.delivery + points.delivery,
      trendy: scores.trendy + points.trendy,
      stable: scores.stable + points.stable,
      auto: scores.auto + points.auto,
    };
    setScores(nextScores);

    if (currentStep < onboardingQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Completed last step, calculate results
      const finalResult = determineUserTower(nextScores);
      setResultTower(finalResult);
      localStorage.setItem("g10_user_tower", finalResult.id);
    }
  };

  const handleReset = () => {
    setScores({ delivery: 0, trendy: 0, stable: 0, auto: 0 });
    setCurrentStep(0);
    setResultTower(null);
    localStorage.removeItem("g10_user_tower");
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-12">
      {/* HEADER SECTION */}
      <div className="border-b-2 border-zinc-950 pb-6 mb-8">
        <h1 className="text-2xl font-mono tracking-tight font-extrabold text-zinc-950">
          STARTUP PERSONALITY IDENTIFIER (성향 분석)
        </h1>
        <p className="text-xs font-mono text-zinc-500 mt-2">
          5개의 핵심 의사결정 항목을 통해 귀하의 성향을 파악하고 최적의 추천 상권 및 업종 프로필을 매핑합니다.
        </p>
      </div>

      {!resultTower ? (
        <div className="border-2 border-zinc-950 p-6 bg-white rounded-none">
          {/* PROGRESS */}
          <div className="flex justify-between items-center mb-6 font-mono text-xs text-zinc-500 border-b border-zinc-100 pb-3">
            <span>QUESTION {currentStep + 1} OF {onboardingQuestions.length}</span>
            <div className="flex gap-1">
              {onboardingQuestions.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 w-8 border border-zinc-950 transition-colors ${
                    i <= currentStep ? "bg-blue-600" : "bg-white"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* QUESTION TEXT */}
          <h2 className="text-lg font-bold text-zinc-950 mb-8 leading-snug">
            {onboardingQuestions[currentStep].question}
          </h2>

          {/* OPTIONS */}
          <div className="flex flex-col gap-3">
            {onboardingQuestions[currentStep].options.map((opt, index) => (
              <button
                key={index}
                onClick={() => handleSelectOption(opt.points)}
                className="w-full text-left p-4 border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 active:bg-zinc-100 transition-colors flex justify-between items-center group rounded-none"
              >
                <span className="text-sm font-medium text-zinc-950 pr-4">{opt.text}</span>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-blue-600 transition-colors shrink-0" />
              </button>
            ))}
          </div>

          {/* BACK BUTTON */}
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="mt-6 flex items-center gap-2 text-xs font-mono font-bold text-zinc-500 hover:text-zinc-950 transition-colors rounded-none"
            >
              <ArrowLeft className="h-4 w-4" />
              PREVIOUS QUESTION
            </button>
          )}
        </div>
      ) : (
        /* RESULT SECTION */
        <div className="flex flex-col gap-6">
          <div className="border-2 border-zinc-950 bg-white p-8 rounded-none relative">
            {/* Stamp Indicator */}
            <div className="absolute top-4 right-4 border border-blue-600 px-3 py-1 text-[10px] font-mono font-bold text-blue-600 tracking-wider">
              ANALYSIS COMPLETE
            </div>

            <span className="inline-block text-xs font-mono bg-zinc-950 text-white px-2.5 py-0.5 mb-4">
              USER PROFILE TOWER
            </span>

            <h2 className="text-2xl font-extrabold text-zinc-950 mb-3">
              {resultTower.title}
            </h2>

            <p className="text-sm text-zinc-600 leading-relaxed border-b border-zinc-200 pb-6 mb-6">
              {resultTower.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-mono font-bold text-zinc-400 mb-2">RECOMMENDED SECTORS (추천 업종)</h4>
                <div className="flex flex-col gap-1.5">
                  {resultTower.recommendedSectors.map((sector) => (
                    <div
                      key={sector}
                      className="border border-zinc-900 px-3 py-2 font-mono text-xs font-bold text-zinc-950 flex items-center gap-2 bg-zinc-50"
                    >
                      <span className="h-1.5 w-1.5 bg-blue-600" />
                      {sector}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold text-zinc-400 mb-2">BUDGET RANGE (권장 예산 규모)</h4>
                <div className="border border-zinc-900 p-4 font-mono text-center bg-zinc-50">
                  <span className="text-lg font-bold text-blue-600">{resultTower.recommendedBudgetRange}</span>
                </div>
              </div>
            </div>

            {/* KEYWORDS */}
            <div className="mt-6 border-t border-zinc-150 pt-6">
              <h4 className="text-xs font-mono font-bold text-zinc-400 mb-2">PROFILE KEYWORDS (성향 키워드)</h4>
              <div className="flex flex-wrap gap-2">
                {resultTower.keyWords.map((word) => (
                  <span
                    key={word}
                    className="border border-zinc-300 px-2 py-1 text-xs font-mono font-semibold text-zinc-600 bg-white"
                  >
                    #{word}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href="/gemini-10/map"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold py-4.5 transition-colors border border-blue-600 rounded-none"
            >
              <Map className="h-4 w-4" />
              PROCEED TO MAP SEARCH
            </Link>

            <Link
              href="/gemini-10/mypage"
              className="flex items-center justify-center gap-2 border border-zinc-950 bg-white hover:bg-zinc-50 text-zinc-950 font-mono text-xs font-bold py-4.5 transition-colors rounded-none"
            >
              <User className="h-4 w-4" />
              VIEW MY WORKSPACE
            </Link>

            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 border border-zinc-300 hover:border-zinc-950 bg-white hover:bg-zinc-50 text-zinc-500 hover:text-zinc-950 font-mono text-xs font-bold py-4.5 transition-colors rounded-none"
            >
              <RefreshCw className="h-4 w-4" />
              RETAKE ANALYSIS
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
