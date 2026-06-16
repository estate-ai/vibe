"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SparklesIcon, ChevronRightIcon, ChevronLeftIcon } from "../_components/ui/icons";

interface Question {
  id: number;
  question: string;
  sub: string;
  options: { value: string; label: string; desc: string }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "이번 창업을 결심하게 된 가장 큰 원동력은 무엇인가요?",
    sub: "동기에 따라 선호하시는 사업 형태와 안정성 수준이 달라집니다.",
    options: [
      { value: "subsistence", label: "안정적인 생계 유지", desc: "도전보다는 고정적이고 꾸준한 수익 확보 최우선" },
      { value: "lifebalance", label: "워라밸 및 자율적 삶", desc: "운영 시간이 유연하고 무리하지 않는 선의 업종" },
      { value: "jackpot", label: "고수익 및 메가 대박", desc: "리스크를 지더라도 트렌디하고 스케일업이 가능한 비즈니스" },
      { value: "brand", label: "나만의 독창적 브랜드 구축", desc: "마진이나 마케팅보다는 공간 가치와 디자인을 중시" },
    ],
  },
  {
    id: 2,
    question: "매장 운영 시 가장 맞닥뜨리기 싫은 피하고 싶은 고난은?",
    sub: "스트레스 관리 범위에 따라 창업 채널을 다르게 설계합니다.",
    options: [
      { value: "complain", label: "사소하고 잦은 컴플레인", desc: "진상 고객 접객을 극도로 기피, 간접 소통 또는 배달 선호" },
      { value: "empty", label: "손님이 없어 파리만 날리는 매장", desc: "임대료가 비싸더라도 기본 유동인구가 깔려 있는 특급 상권 원함" },
      { value: "overwork", label: "쉬는 날 없이 몸이 묶이는 하루", desc: "무인 시스템, 대리 점장 오토 매장 또는 일요일 휴무 상권 지향" },
      { value: "debt", label: "초기 공사 대출금 이자 압박", desc: "인테리어 및 보증 비용을 극단적으로 낮춘 초소형 창업 선호" },
    ],
  },
  {
    id: 3,
    question: "본인이 머릿속에 그리는 매장의 이상적인 운영 형태는?",
    sub: "점포 구조와 인건비 비중을 가늠하는 척도입니다.",
    options: [
      { value: "delivery", label: "소자본 배달 & 포장 전문", desc: "매장 테이블을 없애고 주방 및 패키징 효율 극대화" },
      { value: "hall", label: "테이블 서비스 & 접객 중심", desc: "매장 분위기와 친절한 접객으로 고객 재방문 유도" },
      { value: "untact", label: "24h 무인 무인 자동화", desc: "CCTV와 키오스크만으로 원격 자동 제어 운영" },
      { value: "premium", label: "예약제 소수 정예 프리미엄", desc: "하루 한정 수량만 공급하며 높은 객단가를 유지" },
    ],
  },
  {
    id: 4,
    question: "생각하고 계시는 최대 가용 예산(임차료 포함)은?",
    sub: "자본 규모에 맞춰 진입 가능한 서울 권역이 한정됩니다.",
    options: [
      { value: "low", label: "3천만 원 이하 (소자본)", desc: "인수창업, 무인부스 또는 소형 배달점 가능 수준" },
      { value: "medium", label: "3천만 ~ 1억 원", desc: "A급 이면도로 소형 카페, 프랜차이즈 가맹 표준 입점" },
      { value: "high", label: "1억 ~ 3억 원", desc: "핵심 오피스 상권 15평 이상 매장, 역세권 입지 가능" },
      { value: "premium", label: "3억 원 이상 (대형)", desc: "강남/여의도 대로변 빌딩 아케이드, 대형 복합 쇼룸" },
    ],
  },
  {
    id: 5,
    question: "홍보나 고객 유치를 위해 가장 활용하고 싶은 도구는?",
    sub: "타겟층과 어울리는 마케팅 스택을 빌딩합니다.",
    options: [
      { value: "sns", label: "인스타그램 감성 / 인플루언서 피드", desc: "공간 인테리어와 플레이팅이 즉각적인 바이럴을 내도록 기획" },
      { value: "local", label: "동네 입소문 / 쿠폰 단골 확보", desc: "친밀감을 강조한 동네 장사, 높은 재방문율 구축" },
      { value: "brandstory", label: "오리지널 브랜드 스토리 / 팝업", desc: "유니크한 컨셉으로 충성 고객이 찾아오게 만듦" },
      { value: "platform", label: "배달플랫폼 및 키워드 광고", desc: "노출 순위 입찰 및 온라인 배송 네트워크 중심 기획" },
    ],
  },
];

interface UserTower {
  persona: string;
  keyword: string;
  description: string;
  recommendedSectors: string[];
  recommendedFranchises: string[];
  recommendedDistricts: { id: string; name: string }[];
}

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");
  const [result, setResult] = useState<UserTower | null>(null);

  const handleSelectOption = (value: string) => {
    setAnswers((prev) => ({ ...prev, [questions[currentStep].id]: value }));

    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // 설문 완료 -> 로딩 시뮬레이션 돌입
      calculateUserTower();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const calculateUserTower = () => {
    setLoading(true);
    setLoadingStage("유저 성향 데이터 파싱 중...");

    setTimeout(() => {
      setLoadingStage("행정동 상권 타워 가중치 행렬 연산 중...");
    }, 800);

    setTimeout(() => {
      setLoadingStage("추천 업종 및 프랜차이즈 벡터 매칭 중...");
    }, 1600);

    setTimeout(() => {
      // 답변 조합에 따른 페르소나 매칭 시뮬레이션
      const q1Val = answers[1];
      const q2Val = answers[2];
      const q3Val = answers[3];
      const q4Val = answers[4];
      const q5Val = answers[5];

      let userTower: UserTower;

      if (q3Val === "untact") {
        userTower = {
          persona: "안정지향 오토 파일럿 무인 창업가",
          keyword: "무인 자동화 / 오토매장 / 워라밸",
          description: "현업을 유지하면서 사이드잡으로 정기적인 부수입을 희망하시는 성향입니다. 인건비 리스크를 최소화하고, 예약 시스템과 디지털 관리에 능숙하므로 시간 대비 수익률이 뛰어납니다.",
          recommendedSectors: ["무인 스튜디오/편의점", "인생네컷", "무인아이스크림"],
          recommendedFranchises: ["life-four-cuts", "mega-coffee"],
          recommendedDistricts: [
            { id: "seogyo", name: "마포구 서교동" },
            { id: "seongsu", name: "성동구 성수동2가" },
          ],
        };
      } else if (q4Val === "low" || q3Val === "delivery") {
        userTower = {
          persona: "가성비 극대화 소자본 배달 선호 창업가",
          keyword: "소자본 배달 / 온라인 광고 / 고정임대 최소화",
          description: "초기 리스크를 최소화하고 주방 동선과 배달 플랫폼 광고 효율에 기여하고자 하는 똑똑한 가성비 중심의 창업가 성향입니다. 비싼 메인 골목 권리금 대신 실용적 입지를 골라 마케팅으로 손님을 끌어모으는 전략이 유효합니다.",
          recommendedSectors: ["한식 배달전문", "떡볶이/분식", "도시락/간편식"],
          recommendedFranchises: ["baedduck", "mega-coffee"],
          recommendedDistricts: [
            { id: "seogyo", name: "마포구 서교동" },
            { id: "jongno", name: "종로구 종로1가" },
          ],
        };
      } else if (q1Val === "brand" || q5Val === "brandstory") {
        userTower = {
          persona: "독창적 스페이스 브랜딩 디렉터형 창업가",
          keyword: "로컬 브랜딩 / SNS 바이럴 / 목적지향 공간 구성",
          description: "흔한 가맹점 대신 자신만의 고유한 컬러를 입힌 쇼룸이나 카페로 힙스터들의 성지를 만들고자 하는 창업가입니다. 방문자가 공간에 감화되어 자발적인 인스타 업로드를 유도하는 감성 팝업 전략이 중요합니다.",
          recommendedSectors: ["스페셜티 카페", "쇼룸/패션", "디저트 베이커리"],
          recommendedFranchises: ["salad-day", "life-four-cuts"],
          recommendedDistricts: [
            { id: "seongsu", name: "성동구 성수동2가" },
            { id: "seogyo", name: "마포구 서교동" },
          ],
        };
      } else {
        userTower = {
          persona: "오피스 저격 타겟 고회전율 시스템형 창업가",
          keyword: "직장인 오피스 타겟 / 점심 피크 / 단골 비즈니스",
          description: "구매력이 확실하고 패턴이 뚜렷한 직장인 고객들을 겨냥하여, 주 5일 평일에 고농축 매출을 올리는 효율 중시형 창업가입니다. 빠른 회전율과 키오스크 오더 시스템 구축이 필수입니다.",
          recommendedSectors: ["웰빙 샐러드", "오피스 고깃집/한식", "에스프레소 테이크아웃"],
          recommendedFranchises: ["salad-day", "mega-coffee"],
          recommendedDistricts: [
            { id: "yeoksam", name: "강남구 역삼1동" },
            { id: "yeouido", name: "영등포구 여의도동" },
          ],
        };
      }

      setResult(userTower);
      setLoading(false);
    }, 2400);
  };

  const handleRetry = () => {
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
  };

  const currentQ = questions[currentStep];
  const progressPercent = Math.round(((currentStep) / questions.length) * 100);

  return (
    <div className="flex flex-col items-center justify-center max-w-2xl mx-auto w-full min-h-[60vh] py-6">
      {/* 1. 설문 로딩 화면 */}
      {loading && (
        <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center shadow-sm w-full flex flex-col items-center gap-6 justify-center animate-pulse">
          <div className="w-12 h-12 bg-zinc-950 rounded-2xl flex items-center justify-center text-white animate-spin">
            <SparklesIcon size={24} />
          </div>
          <h2 className="text-lg font-extrabold text-zinc-950 tracking-tight">
            AI 유저 타워 매트릭스 조립 중
          </h2>
          <p className="text-xs text-zinc-500 font-bold tracking-wide">{loadingStage}</p>
          <div className="w-48 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div className="h-full bg-zinc-950 animate-[shimmer_1.5s_infinite_linear] bg-gradient-to-r from-zinc-950 via-zinc-600 to-zinc-950 bg-[length:200%_100%] w-full" />
          </div>
        </div>
      )}

      {/* 2. 설문 진행 화면 */}
      {!loading && !result && (
        <div className="bg-white border border-zinc-200 rounded-3xl p-8 md:p-10 shadow-sm w-full flex flex-col gap-6">
          {/* 프로그레스 바 */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-[10px] font-extrabold text-zinc-400">
              <span>창업 성향 테스트</span>
              <span>{currentStep + 1} / {questions.length}</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-zinc-950 transition-all duration-300"
                style={{ width: `${progressPercent || 5}%` }}
              />
            </div>
          </div>

          {/* 질문 내용 */}
          <div className="flex flex-col gap-1.5 mt-2">
            <h2 className="text-lg md:text-xl font-black text-zinc-950 tracking-tight leading-snug">
              {currentQ.question}
            </h2>
            <p className="text-xs text-zinc-400 font-medium">{currentQ.sub}</p>
          </div>

          {/* 선택지 목록 */}
          <div className="flex flex-col gap-3 mt-2">
            {currentQ.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelectOption(option.value)}
                className="w-full text-left p-4 rounded-2xl border border-zinc-200 hover:border-zinc-950 hover:bg-zinc-50 transition-all duration-200 flex flex-col gap-1 cursor-pointer group"
              >
                <span className="text-xs font-bold text-zinc-900 group-hover:text-zinc-950">
                  {option.label}
                </span>
                <span className="text-[10px] text-zinc-400 font-medium leading-normal">
                  {option.desc}
                </span>
              </button>
            ))}
          </div>

          {/* 이전 버튼 */}
          {currentStep > 0 && (
            <button
              onClick={handlePrev}
              className="mt-2 self-start flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-zinc-800 cursor-pointer"
            >
              <ChevronLeftIcon size={14} />
              <span>이전 질문으로</span>
            </button>
          )}
        </div>
      )}

      {/* 3. 설문 결과 분석 대시보드 */}
      {!loading && result && (
        <div className="bg-white border border-zinc-200 rounded-3xl p-8 md:p-10 shadow-sm w-full flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-zinc-100 pb-4">
            <span className="p-2 bg-zinc-950 text-white rounded-xl">
              <SparklesIcon size={18} />
            </span>
            <div>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                성향 분석 유저 타워 빌딩 완료
              </span>
              <h2 className="text-base font-black text-zinc-900 tracking-tight">나의 창업 타워 결과</h2>
            </div>
          </div>

          {/* 메인 페르소나 카드 */}
          <div className="p-6 bg-zinc-50 border border-zinc-200 rounded-2xl flex flex-col gap-3">
            <span className="text-[10px] font-extrabold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full self-start">
              {result.keyword}
            </span>
            <h3 className="text-lg md:text-xl font-black text-zinc-950 leading-tight">
              {result.persona}
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-medium mt-1">
              {result.description}
            </p>
          </div>

          {/* 추천 업종 & 추천 브랜드 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium">
            <div className="border border-zinc-200 rounded-xl p-4 flex flex-col gap-2">
              <span className="text-zinc-400 font-bold">권장 창업 업종</span>
              <ul className="flex flex-col gap-1.5 text-zinc-800 font-bold">
                {result.recommendedSectors.map((sector, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-900" />
                    {sector}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-zinc-200 rounded-xl p-4 flex flex-col gap-2">
              <span className="text-zinc-400 font-bold">추천 매칭 브랜드</span>
              <div className="flex gap-2 mt-1">
                {result.recommendedFranchises.map((fId) => (
                  <span
                    key={fId}
                    className="text-[10px] font-bold bg-zinc-100 text-zinc-700 border border-zinc-200 px-2.5 py-1 rounded-lg"
                  >
                    {fId === "life-four-cuts" ? "인생네컷 (무인)" : fId === "baedduck" ? "배떡 (배달)" : fId === "salad-day" ? "샐러드데이즈" : "메가커피"}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 추천 상권 리스트 및 링크 */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold text-zinc-500">매칭률 90% 이상 추천 행정동</span>
            <div className="flex flex-col gap-2">
              {result.recommendedDistricts.map((district) => (
                <div
                  key={district.id}
                  className="flex items-center justify-between p-3.5 border border-zinc-200 rounded-xl bg-white"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    <span className="text-xs font-bold text-zinc-800">{district.name}</span>
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400">벡터 가중치 적합</span>
                </div>
              ))}
            </div>
          </div>

          {/* 네비게이션 버튼 */}
          <div className="flex flex-col sm:flex-row gap-3 border-t border-zinc-100 pt-5">
            <Link
              href={`/gemini-2/map?rec=${result.recommendedDistricts.map((d) => d.id).join(",")}`}
              className="flex-1 py-3 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
            >
              <span>추천 상권 지도로 확인하기</span>
              <ChevronRightIcon size={14} className="text-white" />
            </Link>
            <button
              onClick={handleRetry}
              className="py-3 px-5 border border-zinc-200 hover:bg-zinc-50 text-zinc-600 rounded-xl text-xs font-bold cursor-pointer"
            >
              테스트 다시 하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
