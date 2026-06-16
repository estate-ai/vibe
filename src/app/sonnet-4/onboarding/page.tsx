"use client";

import { useState } from "react";

import { onboardingQuestions } from "../_components/fixture/data";
import { districts } from "../_components/fixture/data";

type Answers = Record<string, string>;

function matchPersona(answers: Answers): {
  persona: string;
  keywords: string[];
  districts: string[];
} {
  const biz = answers.business_model;
  const target = answers.target_customer;
  const budget = answers.budget;
  const work = answers.work_style;

  // 소자본 배달 선호형
  if (biz === "delivery" && (budget === "under3k" || budget === "3k_7k")) {
    return {
      persona: "소자본 배달선호 창업가",
      keywords: ["가성비", "배달중심", "저비용창업", "효율최적화"],
      districts: ["noryangjin", "mullae", "mangwon"],
    };
  }

  // MZ 팝업·감성형
  if (biz === "popup" || (target === "young" && biz === "takeout")) {
    return {
      persona: "MZ 감성 팝업 창업가",
      keywords: ["트렌드선도", "SNS마케팅", "감성카페", "팝업스토어"],
      districts: ["seongsu", "mullae", "hongdae"],
    };
  }

  // 안정형 로컬
  if (work === "steady" || target === "local" || biz === "hall") {
    return {
      persona: "안정중시 로컬 창업가",
      keywords: ["장기운영", "단골중심", "안정수익", "지역밀착"],
      districts: ["mangwon", "mullae", "noryangjin"],
    };
  }

  // 야간형
  if (work === "night") {
    return {
      persona: "야간경제 특화 창업가",
      keywords: ["야간영업", "주류가능", "20대타겟", "트렌디"],
      districts: ["hongdae", "itaewon", "seongsu"],
    };
  }

  // 외국인 타겟
  if (target === "foreigner") {
    return {
      persona: "글로벌 마인드 창업가",
      keywords: ["외국인특화", "다국적감성", "관광상권", "영어대응"],
      districts: ["itaewon", "hongdae", "seongsu"],
    };
  }

  // 기본
  return {
    persona: "균형잡힌 실용 창업가",
    keywords: ["리스크관리", "수익중심", "데이터기반", "합리적선택"],
    districts: ["mangwon", "mullae", "noryangjin"],
  };
}

export default function OnboardingPage() {

  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof matchPersona> | null>(null);

  const q = onboardingQuestions[currentQ];
  const progress = ((currentQ + 1) / onboardingQuestions.length) * 100;

  const handleSelect = (value: string) => {
    setSelectedOption(value);
  };

  const handleNext = () => {
    if (!selectedOption) return;
    const newAnswers = { ...answers, [q.id]: selectedOption };
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQ < onboardingQuestions.length - 1) {
      setCurrentQ((prev) => prev + 1);
    } else {
      // Analyze
      const res = matchPersona(newAnswers);
      setResult(res);
      setStep("result");
    }
  };

  if (step === "intro") {
    return (
      <div className="max-w-xl mx-auto py-12 text-center">
        <div className="text-6xl mb-6">🧭</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          나에게 맞는 상권 찾기
        </h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          5가지 가벼운 질문으로 AI가 당신의 창업 성향을 파악하고
          <br />
          최적의 상권과 추천 업종을 제안합니다.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: "⏱️", label: "3분 소요" },
            { icon: "🎯", label: "5가지 질문" },
            { icon: "🤖", label: "AI 맞춤 분석" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white border border-gray-100 rounded-xl p-4 text-center"
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <p className="text-xs font-medium text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => setStep("quiz")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl text-base transition-colors"
        >
          시작하기 →
        </button>
      </div>
    );
  }

  if (step === "quiz") {
    return (
      <div className="max-w-xl mx-auto py-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="font-medium text-gray-700">
              {currentQ + 1} / {onboardingQuestions.length}
            </span>
            <span className="text-gray-400">{Math.round(progress)}% 완료</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
          <p className="text-xs font-medium text-blue-600 mb-2">질문 {currentQ + 1}</p>
          <h2 className="text-xl font-bold text-gray-900 mb-2">{q.question}</h2>
          <p className="text-sm text-gray-400 mb-6">{q.hint}</p>

          <div className="space-y-3">
            {q.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className={[
                  "w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all",
                  selectedOption === opt.value
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-100 hover:border-gray-300 hover:bg-gray-50",
                ].join(" ")}
              >
                <span className="text-2xl w-10 text-center flex-shrink-0">{opt.emoji}</span>
                <span
                  className={`font-medium text-sm ${
                    selectedOption === opt.value ? "text-blue-700" : "text-gray-700"
                  }`}
                >
                  {opt.label}
                </span>
                {selectedOption === opt.value && (
                  <svg
                    className="w-5 h-5 text-blue-600 ml-auto flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            {currentQ > 0 && (
              <button
                onClick={() => {
                  setCurrentQ((prev) => prev - 1);
                  setSelectedOption(null);
                }}
                className="flex-1 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                ← 이전
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={!selectedOption}
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors"
            >
              {currentQ < onboardingQuestions.length - 1 ? "다음 →" : "결과 보기 🎯"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "result" && result) {
    const recommendedDistricts = districts.filter((d) =>
      result.districts.includes(d.id)
    );

    return (
      <div className="max-w-2xl mx-auto py-8 space-y-6">
        {/* Persona result */}
        <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🎯</span>
          </div>
          <p className="text-sm text-blue-600 font-medium mb-2">AI 분석 결과</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            당신은{" "}
            <span className="text-blue-600">&ldquo;{result.persona}&rdquo;</span>
          </h2>
          <p className="text-gray-500 text-sm mb-4">
            성향 분석을 바탕으로 최적의 상권을 추천드립니다
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {result.keywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full border border-blue-100"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>

        {/* Recommended districts */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">🏆 추천 상권</h3>
          <div className="space-y-3">
            {recommendedDistricts.map((d, idx) => (
              <div
                key={d.id}
                className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-blue-600 text-white text-sm font-bold rounded-xl flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">{d.name}</p>
                      <p className="text-xs text-gray-500">{d.region}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                    {d.score}점
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{d.description}</p>
                <div className="flex gap-3">
                  <a
                    href={`/sonnet-4/district/${d.id}`}
                    className="flex-1 text-center py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    상세 분석보기
                  </a>
                  <a
                    href={`/sonnet-4/report/${d.id}`}
                    className="flex-1 text-center py-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                  >
                    AI 리포트 생성
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {
              setStep("intro");
              setCurrentQ(0);
              setAnswers({});
              setSelectedOption(null);
              setResult(null);
            }}
            className="flex-1 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            다시 분석하기
          </button>
          <a
            href="/sonnet-4/map"
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-center transition-colors"
          >
            지도에서 확인하기
          </a>
        </div>
      </div>
    );
  }

  return null;
}
