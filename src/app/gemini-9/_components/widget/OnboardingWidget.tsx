"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { onboardingQuestions, determineUserTower, UserTower } from "../fixture/onboarding";
import { ArrowRight, RotateCcw, Check, Sparkles, MapPin, DollarSign, Briefcase } from "lucide-react";

export default function OnboardingWidget() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<UserTower | null>(null);

  const [scores, setScores] = useState({
    delivery: 0,
    trendy: 0,
    stable: 0,
    auto: 0,
  });

  const handleSelectOption = (optionIndex: number, points: { delivery: number; trendy: number; stable: number; auto: number }) => {
    // Save answers
    const newAnswers = [...answers];
    newAnswers[currentStep] = optionIndex;
    setAnswers(newAnswers);

    // Update scores
    const newScores = {
      delivery: scores.delivery + points.delivery,
      trendy: scores.trendy + points.trendy,
      stable: scores.stable + points.stable,
      auto: scores.auto + points.auto,
    };
    setScores(newScores);

    // Delay briefly for visual selection feedback, then go to next or finish
    setTimeout(() => {
      if (currentStep < onboardingQuestions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        const finalTower = determineUserTower(newScores);
        setResult(finalTower);
        localStorage.setItem("g9_user_tower", finalTower.id);
        // Dispatch event for Header update
        window.dispatchEvent(new Event("g9_user_tower_updated"));
      }
    }, 300);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
    setScores({ delivery: 0, trendy: 0, stable: 0, auto: 0 });
    localStorage.removeItem("g9_user_tower");
    window.dispatchEvent(new Event("g9_user_tower_updated"));
  };

  const getStepProgress = () => {
    return ((currentStep + 1) / onboardingQuestions.length) * 100;
  };

  // Determine district recommendations based on User Tower
  const getRecommendedDistricts = (towerId: string) => {
    switch (towerId) {
      case "delivery":
        return [
          { name: "관악구 (대학동·신림)", desc: "1인 가구 비율 및 배달 점유율 최고 수준, 가장 저렴한 임대료 보증" },
          { name: "마포구 (홍대·합정)", desc: "야간 야식 배달 주문 단가 높음, 20대 유동인구 든든한 백업" },
          { name: "영등포구 (여의도/신길)", desc: "오피스 야근 도시락 및 주말 주거단지 배달 연계형 샌드위치 입지" }
        ];
      case "trendy":
        return [
          { name: "마포구 (홍대·합정)", desc: "트렌드 최전선, MZ 타겟 감성 요식업 및 이색 디저트 브랜드 최적지" },
          { name: "성동구 (성수동)", desc: "힙스터 예술 문화 성지, 인스타 팝업스토어 및 카페거리 활성화" },
          { name: "종로구 (혜화·인사동)", desc: "대학로 소극장 거리 연계 20대 데이트 코스 및 이색 브런치 추천" }
        ];
      case "stable":
        return [
          { name: "강남구 (신사·역삼)", desc: "대한민국 최고 소득 수준 상권, 객단가 높은 프리미엄 대형 외식 적합" },
          { name: "종로구 (인사동·혜화)", desc: "전통 문화 거리, 주말 나들이 가족단위 및 중장년 한식 선호 안정적 수요" },
          { name: "영등포구 (여의도)", desc: "대규모 오피스 금융 빌딩 밀집, 고급 회식용 프라이빗 룸 고깃집 강세" }
        ];
      case "auto":
        return [
          { name: "강남구 (신사·역삼)", desc: "무인 결제 도입 및 오토 시스템에 최적화된 오피스 직장인 커피 수요 집중" },
          { name: "영등포구 (여의도)", desc: "직장인 단골 고객층 형성, 프랜차이즈 도시락/간편식 오토 매장 수요 팽배" },
          { name: "성동구 (성수동)", desc: "IT 지식산업센터 밀집 지역, 빽다방/메가커피 등 대형 가맹 시스템 안착" }
        ];
      default:
        return [];
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <AnimatePresence mode="wait">
        {!result ? (
          // Survey Questionnaire Slide
          <motion.div
            key="questionnaire"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-sm"
          >
            {/* Progress indicator */}
            <div className="mb-8">
              <div className="flex justify-between items-center text-xs font-semibold text-zinc-500 mb-2">
                <span>창업 성향 진단 테스트</span>
                <span>{currentStep + 1} / {onboardingQuestions.length}</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${getStepProgress()}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </div>

            {/* Question Text */}
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 leading-tight mb-8">
              {onboardingQuestions[currentStep].question}
            </h2>

            {/* Options list */}
            <div className="flex flex-col gap-3">
              {onboardingQuestions[currentStep].options.map((option, idx) => {
                const isSelected = answers[currentStep] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx, option.points)}
                    className={`text-left p-4.5 rounded-2xl border text-sm sm:text-base font-medium transition-all duration-200 relative overflow-hidden ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-sm"
                        : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50/50"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full border text-xs transition-colors ${
                          isSelected
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-zinc-300 text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                      <span className="leading-relaxed">{option.text}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          // Result screen
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Sparkles className="h-32 w-32 text-indigo-600" />
            </div>

            {/* Title / Badge */}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 mb-4 shadow-sm">
                <Sparkles className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold text-indigo-600 tracking-wider uppercase mb-1">성향 분석 진단 완료</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight mb-3">
                당신은 <span className="underline decoration-indigo-500 decoration-3 underline-offset-4">{result.title}</span> 입니다
              </h1>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${result.badgeColor} ${result.borderColor} shadow-sm`}>
                User Tower Profile: {result.id.toUpperCase()}
              </span>
            </div>

            {/* Description */}
            <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-5 mb-8">
              <p className="text-zinc-700 text-sm sm:text-base leading-relaxed text-center sm:text-left">
                {result.description}
              </p>
              
              {/* Keywords */}
              <div className="flex flex-wrap gap-1.5 mt-4 justify-center sm:justify-start">
                {result.keyWords.map((kw, i) => (
                  <span key={i} className="text-xs font-medium text-zinc-500 bg-white border border-zinc-200 px-2 py-0.5 rounded-md">
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="border border-zinc-150 rounded-2xl p-4.5">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="h-4.5 w-4.5 text-indigo-600" />
                  <h3 className="text-sm font-bold text-zinc-800">추천 업종</h3>
                </div>
                <div className="flex flex-col gap-1.5">
                  {result.recommendedSectors.map((sector, idx) => (
                    <div key={idx} className="text-zinc-900 font-semibold text-sm flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      {sector}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-zinc-150 rounded-2xl p-4.5">
                <div className="flex items-center gap-2 mb-3">
                  <DollarSign className="h-4.5 w-4.5 text-indigo-600" />
                  <h3 className="text-sm font-bold text-zinc-800">권장 예산 범위</h3>
                </div>
                <p className="text-zinc-900 font-bold text-lg">{result.recommendedBudgetRange}</p>
                <p className="text-xs text-zinc-400 mt-1">임대료, 보증금 및 권리금 포함 추정치</p>
              </div>
            </div>

            {/* District list recommendations */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-4.5 w-4.5 text-indigo-600" />
                <h3 className="text-sm font-bold text-zinc-800">당신의 성향에 꼭 맞는 서울 추천 행정동</h3>
              </div>
              <div className="flex flex-col gap-3">
                {getRecommendedDistricts(result.id).map((dist, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-zinc-150 rounded-2xl bg-white hover:border-zinc-300 transition-colors gap-1 sm:gap-4">
                    <span className="font-bold text-zinc-900 text-sm sm:text-base">{dist.name}</span>
                    <span className="text-xs sm:text-sm text-zinc-500">{dist.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-zinc-100">
              <button
                onClick={() => router.push("/gemini-9/map")}
                className="flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-indigo-600 text-sm font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                지도로 이동하여 추천지 분석하기
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={handleReset}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-6 text-sm font-bold text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                다시 테스트하기
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
