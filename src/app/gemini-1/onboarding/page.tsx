"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DISTRICTS, FRANCHISES, Franchise, District } from "../_components/fixture/data";

interface Question {
  id: number;
  question: string;
  options: {
    key: string;
    text: string;
    description: string;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "창업 과정이나 운영 시 가장 피하고 싶은 상황은 무엇인가요?",
    options: [
      { key: "A", text: "고객 클레임 및 대면 서비스 피로", description: "대면 노출이 최소화되는 배달 중심 혹은 무인 매장 선호" },
      { key: "B", text: "감당하기 힘들 정도로 솟구치는 임대료", description: "월세 부담이 적고 실속 있는 주거지 골목 상권 선호" },
      { key: "C", text: "주 7일 하루종일 묶여있는 과도한 노동", description: "관리 위주 혹은 하프-오토 운영 방식 선호" },
      { key: "D", text: "개인 브랜딩 및 마케팅의 막연한 막막함", description: "이미 인지도가 높은 프랜차이즈 창업 선호" }
    ]
  },
  {
    id: 2,
    question: "준비하고 계신 총 창업 예산(보증금 포함)은 어느 정도인가요?",
    options: [
      { key: "A", text: "8천만 원 미만 (실속 소자본)", description: "보증금 및 설비 비용을 극도로 아끼는 알뜰 창업" },
      { key: "B", text: "8천만 원 ~ 1억 5천만 원 (적정 규모)", description: "어느 정도 유동인구가 보장되는 지역의 일반 매장 창업" },
      { key: "C", text: "1억 5천만 원 이상 (프리미엄 창업)", description: "A급 오피스권이나 핫플레이스 요지에 입점 가능한 대규모 창업" }
    ]
  },
  {
    id: 3,
    question: "원하시는 매장의 주요 업종 스타일은 무엇인가요?",
    options: [
      { key: "A", text: "트렌디한 감성의 디저트 및 카페", description: "인테리어와 인스타그래머블한 컨셉이 핵심인 매장" },
      { key: "B", text: "빠르게 서빙되는 배달 야식 및 주점", description: "치킨, 주점, 분식 등 야간 매출 비중이 높은 상권" },
      { key: "C", text: "사람 없이 혼자서도 굴러가는 무인 점포", description: "셀프 사진관, 무인 편의점 등 자동화 매장" },
      { key: "D", text: "전통적이고 수요가 일정한 요식업", description: "베이커리, 든든한 한식/양식 식당" }
    ]
  },
  {
    id: 4,
    question: "운영 시 추구하는 라이프스타일 혹은 주 고객 타겟은 무엇인가요?",
    options: [
      { key: "A", text: "주말에는 쉬고 주중에 집중하는 직장인 타겟", description: "오피스 타운에 어울리는 워라밸형 스케줄" },
      { key: "B", text: "트렌드에 민감한 20대 유입 타겟", description: "핫플레이스에서 젊은 층 주말 유입 극대화" },
      { key: "C", text: "가족 단위 주민들이 든든하게 받쳐주는 타겟", description: "아파트 단지 중심의 안정적인 주 7일 가동 상권" }
    ]
  }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0); // 0: intro, 1~4: questions, 5: analyzing, 6: results
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [analyzingProgress, setAnalyzingProgress] = useState(0);
  const [persona, setPersona] = useState({
    title: "",
    badge: "",
    desc: "",
    budgetLevel: "",
    style: ""
  });
  const [recommendedDistricts, setRecommendedDistricts] = useState<District[]>([]);
  const [recommendedFranchises, setRecommendedFranchises] = useState<Franchise[]>([]);

  const calculateResults = () => {
    const q2 = answers[2];
    const q3 = answers[3];
    const q4 = answers[4];

    // Determine Persona based on combinations
    let title = "소자본 실속형 배달 사장님";
    let badge = "배달특화 & 소자본";
    let desc = "임대료가 치솟는 핫플레이스보다는 안정적이고 가성비 높은 주거 배후지 혹은 오피스 배후의 공유 주방이 최적입니다. 대면 스트레스를 줄이고 높은 배달 효율로 이익을 극대화합니다.";
    let budgetLevel = "8,000만원 미만";
    let style = "비대면 배달/포장 특화";

    if (q2 === "C") {
      if (q3 === "A" || q4 === "B") {
        title = "MZ 트렌드 핫플 디렉터";
        badge = "감성 브랜딩 & 메가투자";
        desc = "유동인구가 엄청나고 개성 소비가 확실한 성수동이나 한남동 중심의 고투자 상권이 부합합니다. 트렌디한 공간 브랜딩을 접목한 시그니처 매장이 강력한 자석 역할을 할 것입니다.";
        budgetLevel = "1억 5천만원 이상";
        style = "브랜딩 감성 카페/쇼룸";
      } else if (q4 === "A") {
        title = "오피스 고수익 프로 파트너";
        badge = "오피스 전문 & 고효율";
        desc = "직장인 유동 인구가 높은 역삼동이나 여의도 등 핵심 업무 지구 내에 입점하여 회전율을 극한으로 끌어올리는 주 5일 고수익 요식업이 맞춤형입니다.";
        budgetLevel = "1억 5천만원 이상";
        style = "고회전 프리미엄 한식/양식";
      }
    } else if (q3 === "C") {
      title = "자동화 무인 1인 창업가";
      badge = "무인운영 & 워라밸";
      desc = "상주 인력이 필요 없고 관리가 매우 유연한 셀프 무인 사진관이나 키오스크형 가맹점이 이상적입니다. 신촌이나 대학가 등 젊은 층 수요가 야간까지 이어지는 상권이 적합합니다.";
      budgetLevel = "6,000만원 ~ 1억원";
      style = "무인 스튜디오/사진관";
    } else if (q4 === "C") {
      title = "동네 상권 밀착형 단골 대장";
      badge = "주거 배후 & 안정형";
      desc = "경기 변동과 무관하게 365일 온 가족 및 아파트 주민 수요가 고정된 상계2동 같은 안정적 주거 상권이 매칭됩니다. 프랜차이즈 빵집이나 분식집 창업 시 최고의 생존율을 보입니다.";
      budgetLevel = "8,000만원 ~ 1억 2천만원";
      style = "가족 단위 단골 특화";
    }

    const calculatedPersona = { title, badge, desc, budgetLevel, style };
    setPersona(calculatedPersona);

    let districts: District[] = [];
    let franchises: Franchise[] = [];

    if (title.includes("핫플")) {
      districts = DISTRICTS.filter((d) => d.id === "d2" || d.id === "d6");
      franchises = FRANCHISES.filter((f) => f.id === "f1" || f.id === "f6");
    } else if (title.includes("오피스")) {
      districts = DISTRICTS.filter((d) => d.id === "d1" || d.id === "d3");
      franchises = FRANCHISES.filter((f) => f.id === "f4" || f.id === "f5");
    } else if (title.includes("무인")) {
      districts = DISTRICTS.filter((d) => d.id === "d5" || d.id === "d2");
      franchises = FRANCHISES.filter((f) => f.id === "f6");
    } else {
      districts = DISTRICTS.filter((d) => d.id === "d4" || d.id === "d1");
      franchises = FRANCHISES.filter((f) => f.id === "f2" || f.id === "f3" || f.id === "f5");
    }

    setRecommendedDistricts(districts);
    setRecommendedFranchises(franchises);

    localStorage.setItem(
      "user_onboarding_result",
      JSON.stringify({
        persona: calculatedPersona,
        answers,
        recommendedDistrictIds: districts.map((d) => d.id),
        recommendedFranchiseIds: franchises.map((f) => f.id),
        timestamp: new Date().toISOString()
      })
    );
  };

  // Onboarding logic triggers
  const startOnboarding = () => {
    setStep(1);
    setAnswers({});
  };

  const handleSelectOption = (qId: number, optionKey: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionKey }));
    if (step < QUESTIONS.length) {
      setStep((prev) => prev + 1);
    } else {
      setStep(5); // Transition to analyzing
    }
  };

  // Analyze progress bar animation
  useEffect(() => {
    if (step === 5) {
      const interval = setInterval(() => {
        setAnalyzingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            calculateResults();
            setStep(6);
            return 100;
          }
          return prev + 10;
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [step, answers]);

  return (
    <div className="flex-1 flex flex-col justify-center items-center py-12 px-4 bg-zinc-50/50">
      <div className="w-full max-w-xl bg-white border border-zinc-100 rounded-2xl shadow-sm overflow-hidden p-6 sm:p-8">
        
        {/* STEP 0: INTRO SCREEN */}
        {step === 0 && (
          <div className="text-center py-6">
            <span className="text-4xl">🧭</span>
            <h2 className="mt-4 text-2xl font-bold text-zinc-950">AI 창업 성향 분석</h2>
            <p className="mt-3 text-sm text-zinc-500 leading-relaxed max-w-sm mx-auto">
              내가 피하고 싶은 장사 피로, 보유 예산규모, 지향하는 라이프스타일을 진단하여 공공 데이터가 추천하는 최적의 상권과 프랜차이즈 후보군을 짚어냅니다.
            </p>
            <button
              onClick={startOnboarding}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-8 py-3 rounded-xl transition-all shadow-sm w-full sm:w-auto"
            >
              성향분석 테스트 시작
            </button>
          </div>
        )}

        {/* STEP 1 ~ 4: QUESTIONS */}
        {step >= 1 && step <= QUESTIONS.length && (
          <div>
            <div className="flex justify-between items-center text-xs text-zinc-400 mb-6 font-semibold">
              <span>질문 {step} / {QUESTIONS.length}</span>
              <div className="w-24 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-300"
                  style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h3 className="text-lg font-bold text-zinc-900 mb-6 leading-snug">
              {QUESTIONS[step - 1].question}
            </h3>

            <div className="space-y-3">
              {QUESTIONS[step - 1].options.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => handleSelectOption(step, opt.key)}
                  className="w-full text-left p-4 border border-zinc-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/30 transition-all group focus:outline-none"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-zinc-800 group-hover:text-blue-700 transition-colors">
                      {opt.text}
                    </span>
                    <span className="text-[10px] font-bold text-zinc-400 border border-zinc-200 px-1.5 py-0.5 rounded group-hover:text-blue-500 group-hover:border-blue-300 transition-colors">
                      선택 {opt.key}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500">{opt.description}</p>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
              className="mt-6 text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              ← 이전 단계로
            </button>
          </div>
        )}

        {/* STEP 5: ANALYZING LOADER */}
        {step === 5 && (
          <div className="text-center py-12 flex flex-col items-center">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
              <span className="absolute text-[10px] font-bold text-blue-600">{analyzingProgress}%</span>
            </div>
            <h3 className="mt-6 text-base font-bold text-zinc-800">성향 및 공공데이터 상권 매칭 중</h3>
            <p className="mt-2 text-xs text-zinc-400 max-w-xs leading-relaxed">
              입력하신 리스크 성향, 자본 수준, 타겟 정보를 토대로 서울 상권(행정동) 생존율 및 프랜차이즈 데이터베이스를 대조 분석 중입니다.
            </p>
          </div>
        )}

        {/* STEP 6: RESULT SCREEN */}
        {step === 6 && (
          <div className="space-y-6">
            <div className="text-center border-b border-zinc-100 pb-5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                {persona.badge}
              </span>
              <h2 className="mt-3 text-2xl font-black text-zinc-950">{persona.title}</h2>
              <p className="mt-3 text-xs text-zinc-500 leading-relaxed">{persona.desc}</p>
            </div>

            {/* Persona Summary Specifications */}
            <div className="grid grid-cols-2 gap-3 bg-zinc-50 p-4 rounded-xl text-xs">
              <div>
                <span className="text-zinc-400 font-semibold block mb-0.5">매칭 창업예산</span>
                <span className="font-bold text-zinc-800">{persona.budgetLevel}</span>
              </div>
              <div>
                <span className="text-zinc-400 font-semibold block mb-0.5">추천 매장스타일</span>
                <span className="font-bold text-zinc-800">{persona.style}</span>
              </div>
            </div>

            {/* Recommended Districts */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">추천 매칭 행정동</h3>
              <div className="space-y-2.5">
                {recommendedDistricts.map((d) => (
                  <div key={d.id} className="border border-zinc-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white hover:border-zinc-200 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-zinc-800">{d.city} {d.district} {d.name}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          d.rentLevel === "High" ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
                        }`}>
                          임대료 {d.rentLevel === "High" ? "상" : "중/하"}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">{d.description}</p>
                    </div>
                    <Link
                      href={`/gemini-1/map?select=${d.id}`}
                      className="text-xs font-bold bg-blue-50 text-blue-600 px-3.5 py-2 rounded-lg hover:bg-blue-100 transition-colors text-center"
                    >
                      지도로 분석하기 →
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Franchises */}
            {recommendedFranchises.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">추천 적합 프랜차이즈</h3>
                <div className="grid grid-cols-2 gap-2">
                  {recommendedFranchises.map((f) => (
                    <div key={f.id} className="border border-zinc-100 p-3.5 rounded-xl bg-white flex items-center gap-3">
                      <span className="text-2xl">{f.logo}</span>
                      <div>
                        <p className="text-xs font-bold text-zinc-800">{f.name}</p>
                        <p className="text-[10px] text-zinc-400 mt-0.5">예산: {f.minCapital.toLocaleString()}만원</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-zinc-100">
              <Link
                href="/gemini-1/map"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-xl transition-all shadow-sm text-center"
              >
                지도로 가서 더 알아보기
              </Link>
              <button
                onClick={() => setStep(0)}
                className="border border-zinc-200 text-zinc-600 hover:bg-zinc-50 font-semibold text-sm py-3 px-4 rounded-xl transition-all text-center bg-white"
              >
                테스트 다시하기
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
