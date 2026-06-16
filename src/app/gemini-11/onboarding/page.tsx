"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, RefreshCw, Compass, UserCheck } from "lucide-react";
import { Button, Badge } from "../_components/ui";
import { onboardingQuestions, districts } from "../_components/fixture/data";
import { motion, AnimatePresence } from "framer-motion";

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [completed, setCompleted] = useState(false);

  const handleSelectOption = (questionId: number, val: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: val }));
    if (currentStep < onboardingQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const resetOnboarding = () => {
    setAnswers({});
    setCurrentStep(0);
    setCompleted(false);
  };

  // Logic to determine Persona and recommendation
  const getPersona = () => {
    const budget = answers[1]; // low, mid, high, premium
    const format = answers[2]; // delivery, hybrid, experience
    const risk = answers[3]; // no-rest, bad-reviews, capital-loss
    const sector = answers[4]; // cafe, restaurant, pub, retail

    let title = "실속형 F&B 창업가";
    let tag = "HYBRID_ENTREPRENEUR";
    let desc = "적정 자본으로 소형 매장을 열고 배달과 홀 판매를 동시에 도모하는 밸런스 지향적 예비 창업자입니다.";
    let recommendedSectors = ["퓨전요리", "음료/디저트"];
    let recommendDistricts = ["gwanak-univ", "hongdae-univ"];

    if (budget === "low" || format === "delivery") {
      title = "소자본 배달특화 창업가";
      tag = "SHIELD_MICRO_DELIVERY";
      desc = "초기 리스크를 극도로 통제하며 보증금과 월세가 저렴한 이면도로 입지 및 배달/포장에 특화된 소상공인 모델입니다.";
      recommendedSectors = ["치킨/피자", "중식/배달야식"];
      recommendDistricts = ["gwanak-univ", "eunpyeong-residential"];
    } else if (budget === "premium" || format === "experience") {
      title = "프리미엄 공간 경험 창업가";
      tag = "BOLD_PREMIUM_SPACE";
      desc = "넓고 감각적인 인테리어 공간을 확보하여 인플루언서 마케팅과 공간의 차별성을 핵심 경쟁력으로 가져가는 창업자입니다.";
      recommendedSectors = ["스페셜티 카페", "다이닝 와인바"];
      recommendDistricts = ["seongsu-dong", "gangnam-daero"];
    } else if (sector === "cafe" && risk === "capital-loss") {
      title = "안정지향 골목카페 창업가";
      tag = "SAFE_NEIGHBORHOOD_CAFE";
      desc = "무리한 확장성 대신 동네 주민들의 꾸준한 재방문율을 지키며 폐업 리스크를 줄이는 생활밀착형 카페 모델입니다.";
      recommendedSectors = ["베이커리 카페", "소형 테이크아웃 카페"];
      recommendDistricts = ["eunpyeong-residential", "seongsu-dong"];
    } else if (sector === "pub" && budget !== "low") {
      title = "고수익 저녁상권 맥주펍 창업가";
      tag = "HIGH_RETURN_NIGHT_PUB";
      desc = "저녁 피크 시간대에 마진율이 높은 주류와 안주류를 공급하여 월 매출 단가를 극대화하려는 고수익 전략가입니다.";
      recommendedSectors = ["프랜차이즈 펍", "이자카야"];
      recommendDistricts = ["hongdae-univ", "gangnam-daero"];
    }

    return { title, tag, desc, recommendedSectors, recommendDistricts };
  };

  const progressPercent = Math.round(((currentStep) / onboardingQuestions.length) * 100);

  const currentQ = onboardingQuestions[currentStep];

  return (
    <div className="flex-1 bg-neutral-50 flex flex-col justify-center items-center p-6 md:p-12">
      <div className="w-full max-w-2xl border-4 border-black bg-white p-8 relative">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-neutral-100">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${completed ? 100 : progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between border-b-2 border-black pb-4 mb-6">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
            <span>[SURVEY_STAGE]</span>
            <span>{completed ? "COMPLETED" : `${currentStep + 1} / ${onboardingQuestions.length}`}</span>
          </div>
          <Badge variant={completed ? "orange" : "blue"}>
            {completed ? "PERSONA_RESOLVED" : "IN_PROGRESS"}
          </Badge>
        </div>

        <AnimatePresence mode="wait">
          {!completed ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-xl md:text-2xl font-mono font-extrabold tracking-tight text-neutral-900 leading-snug">
                {currentQ.question}
              </h2>

              <div className="flex flex-col gap-3">
                {currentQ.options.map((opt, idx) => {
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(currentQ.id, opt.val)}
                      className="w-full text-left p-4 border-2 border-black hover:bg-neutral-50 font-mono text-sm font-bold flex items-center justify-between transition-colors group cursor-pointer"
                    >
                      <span>{opt.text}</span>
                      <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform text-neutral-400 group-hover:text-black" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* Result Persona Card */}
              <div className="border-4 border-black p-6 bg-white relative">
                <div className="absolute top-4 right-4 bg-blue-100 text-blue-600 border border-blue-600 font-mono font-bold text-[10px] px-2 py-0.5">
                  USER_TOWER_KEY
                </div>
                <div className="font-mono text-xs font-bold text-neutral-400 mb-1">
                  {"// PROFILE_RESOLVED //"} {getPersona().tag}
                </div>
                <h3 className="text-2xl font-mono font-extrabold text-blue-600 mb-3 uppercase flex items-center gap-2">
                  <UserCheck size={24} /> {getPersona().title}
                </h3>
                <p className="text-neutral-700 text-sm font-sans mb-4 leading-relaxed">
                  {getPersona().desc}
                </p>

                <div className="border-t border-black pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-mono font-bold text-xs text-neutral-500 mb-2">
                      [추천 상종/섹터]
                    </h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {getPersona().recommendedSectors.map((sector) => (
                        <li key={sector} className="bg-neutral-100 border border-black font-mono text-xs font-bold px-2 py-0.5">
                          {sector}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono font-bold text-xs text-neutral-500 mb-2">
                      [매칭 추천 행정동]
                    </h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {getPersona().recommendDistricts.map((distId) => {
                        const distName = districts.find((d) => d.id === distId)?.name || distId;
                        return (
                          <li key={distId} className="bg-blue-50 text-blue-900 border border-blue-900 font-mono text-xs font-bold px-2 py-0.5">
                            {distName}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Recommendation action */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mt-4">
                <Button variant="ghost" className="border border-black flex items-center gap-1.5 w-full sm:w-auto" onClick={resetOnboarding}>
                  <RefreshCw size={14} /> 재설문 수행
                </Button>
                
                <Link href={`/gemini-11/map?persona=${getPersona().tag}`} className="w-full sm:w-auto">
                  <Button variant="primary" className="flex items-center justify-center gap-2 w-full">
                    성향 데이터 지도로 적용 <Compass size={16} />
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
