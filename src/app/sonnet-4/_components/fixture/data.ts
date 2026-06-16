// ============================================================
// 더미 데이터: sonnet-4 상권 분석 서비스
// ============================================================

export type UserProfile = {
  id: string;
  nickname: string;
  persona: string;
  keywords: string[];
  budget: string;
  preferredRegion: string;
  targetCustomer: string;
};

export type District = {
  id: string;
  name: string;
  region: string;
  score: number;
  rentRisk: number; // 0~100
  competitionDensity: number; // 0~100
  seasonality: number; // 0~100
  monthlyFootfall: number;
  avgRentPer3_3: number; // 만원/평
  survivalRate: number; // %
  tags: string[];
  description: string;
  lat: number;
  lng: number;
  population: {
    age20: number;
    age30: number;
    age40: number;
    age50plus: number;
  };
  rentTrend: { year: string; value: number }[];
  businessTypes: { name: string; count: number; avgSales: number }[];
  recommendedFranchises: string[];
};

export type Article = {
  id: string;
  title: string;
  category: string;
  summary: string;
  publishedAt: string;
  readTime: number;
  thumbnail: string;
  hot: boolean;
};

export type Report = {
  id: string;
  districtId: string;
  districtName: string;
  createdAt: string;
  status: "완료" | "생성중";
  summary: string;
};

// ── 상권 목록 ──────────────────────────────────────────────
export const districts: District[] = [
  {
    id: "seongsu",
    name: "성수동 카페거리",
    region: "서울 성동구",
    score: 82,
    rentRisk: 78,
    competitionDensity: 82,
    seasonality: 35,
    monthlyFootfall: 340000,
    avgRentPer3_3: 25,
    survivalRate: 64,
    tags: ["MZ 핫플", "팝업스토어", "브런치카페"],
    description:
      "성수동은 공장지대에서 MZ세대의 성지로 변모한 복합문화 상권입니다. 팝업스토어, 편집숍, 감성 카페가 밀집해 있으며 주말 집객력이 서울 최상위권입니다.",
    lat: 37.5445,
    lng: 127.0561,
    population: { age20: 29, age30: 29.5, age40: 21.3, age50plus: 20.2 },
    rentTrend: [
      { year: "2022년", value: 18 },
      { year: "2023년", value: 19.8 },
      { year: "2024년", value: 21.2 },
      { year: "2025년", value: 23.5 },
      { year: "2026년", value: 25.6 },
    ],
    businessTypes: [
      { name: "카페·디저트", count: 180, avgSales: 3800 },
      { name: "음식점", count: 120, avgSales: 2900 },
      { name: "편집숍·잡화", count: 85, avgSales: 2100 },
      { name: "뷰티·네일", count: 60, avgSales: 1800 },
    ],
    recommendedFranchises: ["블루보틀", "노티드", "런던 베이글 뮤지엄", "젝말로"],
  },
  {
    id: "mangwon",
    name: "망원동 로컬상권",
    region: "서울 마포구",
    score: 74,
    rentRisk: 52,
    competitionDensity: 61,
    seasonality: 42,
    monthlyFootfall: 210000,
    avgRentPer3_3: 14,
    survivalRate: 71,
    tags: ["로컬감성", "골목상권", "30대 직장인"],
    description:
      "망원동은 합리적인 임대료와 탄탄한 상주인구를 바탕으로 안정적인 운영이 가능한 로컬 상권입니다. 젠트리피케이션 속도가 느려 장기 운영에 유리합니다.",
    lat: 37.5558,
    lng: 126.9102,
    population: { age20: 18, age30: 34, age40: 28, age50plus: 20 },
    rentTrend: [
      { year: "2022년", value: 10 },
      { year: "2023년", value: 11.2 },
      { year: "2024년", value: 12.5 },
      { year: "2025년", value: 13.1 },
      { year: "2026년", value: 14.0 },
    ],
    businessTypes: [
      { name: "카페·디저트", count: 90, avgSales: 2200 },
      { name: "음식점", count: 150, avgSales: 3100 },
      { name: "주점·바", count: 55, avgSales: 2600 },
      { name: "생활서비스", count: 70, avgSales: 1500 },
    ],
    recommendedFranchises: ["이디야", "요거트월드", "BBQ", "교촌치킨"],
  },
  {
    id: "hongdae",
    name: "홍대 번화가",
    region: "서울 마포구",
    score: 68,
    rentRisk: 85,
    competitionDensity: 90,
    seasonality: 55,
    monthlyFootfall: 780000,
    avgRentPer3_3: 38,
    survivalRate: 51,
    tags: ["유동인구 최다", "외국인 관광", "야간경제"],
    description:
      "홍대는 서울 최대 상권 중 하나로 유동인구가 압도적이지만 임대료와 경쟁 밀도 역시 최고 수준입니다. 차별화된 콘셉트 없이는 생존하기 어려운 상권입니다.",
    lat: 37.5574,
    lng: 126.9245,
    population: { age20: 38, age30: 28, age40: 18, age50plus: 16 },
    rentTrend: [
      { year: "2022년", value: 28 },
      { year: "2023년", value: 30.5 },
      { year: "2024년", value: 33.2 },
      { year: "2025년", value: 36.0 },
      { year: "2026년", value: 38.4 },
    ],
    businessTypes: [
      { name: "카페·디저트", count: 320, avgSales: 4200 },
      { name: "음식점", count: 410, avgSales: 3800 },
      { name: "주점·클럽", count: 180, avgSales: 5100 },
      { name: "패션·잡화", count: 260, avgSales: 2800 },
    ],
    recommendedFranchises: ["스타벅스", "맘스터치", "버거킹", "투썸플레이스"],
  },
  {
    id: "mullae",
    name: "문래 예술촌",
    region: "서울 영등포구",
    score: 70,
    rentRisk: 48,
    competitionDensity: 55,
    seasonality: 30,
    monthlyFootfall: 160000,
    avgRentPer3_3: 12,
    survivalRate: 68,
    tags: ["예술·문화", "숨은 핫플", "B급 감성"],
    description:
      "문래동은 철공소와 예술가 작업실이 공존하는 독특한 분위기의 상권입니다. 최근 젊은 층에게 '힙한 장소'로 알려지며 성장 중이나 아직 임대료가 합리적입니다.",
    lat: 37.5154,
    lng: 126.8955,
    population: { age20: 22, age30: 31, age40: 26, age50plus: 21 },
    rentTrend: [
      { year: "2022년", value: 9 },
      { year: "2023년", value: 9.8 },
      { year: "2024년", value: 10.5 },
      { year: "2025년", value: 11.2 },
      { year: "2026년", value: 12.0 },
    ],
    businessTypes: [
      { name: "카페·디저트", count: 60, avgSales: 1900 },
      { name: "음식점", count: 95, avgSales: 2400 },
      { name: "공방·스튜디오", count: 40, avgSales: 1200 },
      { name: "주점·바", count: 45, avgSales: 2000 },
    ],
    recommendedFranchises: ["할리스", "본죽", "피자스쿨", "족발야시장"],
  },
  {
    id: "itaewon",
    name: "이태원 글로벌상권",
    region: "서울 용산구",
    score: 61,
    rentRisk: 72,
    competitionDensity: 68,
    seasonality: 65,
    monthlyFootfall: 290000,
    avgRentPer3_3: 22,
    survivalRate: 55,
    tags: ["외국인 특화", "다국적 음식", "이벤트 의존"],
    description:
      "이태원은 외국인과 관광객이 많아 다국적 음식점과 바가 성업 중입니다. 계절성과 이벤트 의존도가 높아 안정적 운영을 위한 전략이 필요합니다.",
    lat: 37.5345,
    lng: 126.9945,
    population: { age20: 25, age30: 35, age40: 22, age50plus: 18 },
    rentTrend: [
      { year: "2022년", value: 16 },
      { year: "2023년", value: 17.5 },
      { year: "2024년", value: 19.0 },
      { year: "2025년", value: 20.8 },
      { year: "2026년", value: 22.3 },
    ],
    businessTypes: [
      { name: "이국음식점", count: 140, avgSales: 3200 },
      { name: "바·펍", count: 110, avgSales: 3800 },
      { name: "카페·브런치", count: 80, avgSales: 2600 },
      { name: "패션·편집숍", count: 65, avgSales: 2000 },
    ],
    recommendedFranchises: ["더 크림 유니콘", "파리바게뜨", "메가커피", "제주몰빵"],
  },
  {
    id: "noryangjin",
    name: "노량진 학원가",
    region: "서울 동작구",
    score: 65,
    rentRisk: 40,
    competitionDensity: 72,
    seasonality: 58,
    monthlyFootfall: 195000,
    avgRentPer3_3: 11,
    survivalRate: 60,
    tags: ["수험생 특화", "가성비", "점심·저녁 집중"],
    description:
      "노량진은 공무원·시험 수험생을 주 고객으로 하는 특수 상권입니다. 임대료가 저렴하지만 계절성이 강하고 가성비 경쟁이 치열합니다.",
    lat: 37.5132,
    lng: 126.9433,
    population: { age20: 42, age30: 22, age40: 18, age50plus: 18 },
    rentTrend: [
      { year: "2022년", value: 8.5 },
      { year: "2023년", value: 9.0 },
      { year: "2024년", value: 9.8 },
      { year: "2025년", value: 10.3 },
      { year: "2026년", value: 11.0 },
    ],
    businessTypes: [
      { name: "분식·김밥", count: 85, avgSales: 1600 },
      { name: "카페·스터디카페", count: 70, avgSales: 1800 },
      { name: "음식점", count: 130, avgSales: 2100 },
      { name: "편의·서비스", count: 55, avgSales: 1200 },
    ],
    recommendedFranchises: ["이삭토스트", "맘스터치", "메가커피", "빽다방"],
  },
];

// ── 온보딩 질문 ──────────────────────────────────────────────
export type OnboardingQuestion = {
  id: string;
  question: string;
  hint: string;
  options: { label: string; value: string; emoji: string }[];
};

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: "avoid_customer",
    question: "일하면서 마주치기 싫은 손님 유형은?",
    hint: "솔직하게 고르세요. 이게 상권 추천의 핵심 단서가 됩니다.",
    options: [
      { label: "큰 소리로 통화하는 손님", value: "noisy", emoji: "📱" },
      { label: "카드 단말기 들고 기다리는 손님", value: "slow_pay", emoji: "💳" },
      { label: "메뉴 사진 찍느라 오래 앉는 손님", value: "photoholic", emoji: "📸" },
      { label: "단체로 몰려와서 조용히 해달라는 손님", value: "group", emoji: "👥" },
      { label: "술 마시고 진상 부리는 손님", value: "drunk", emoji: "🍺" },
    ],
  },
  {
    id: "work_style",
    question: "원하는 하루 근무 패턴은?",
    hint: "운영 시간이 상권 특성과 밀접하게 연결됩니다.",
    options: [
      { label: "오전 일찍 열고 저녁 전에 닫기", value: "morning", emoji: "🌅" },
      { label: "점심·저녁 피크만 집중하기", value: "lunch_dinner", emoji: "🍽️" },
      { label: "밤 늦게까지 영업", value: "night", emoji: "🌙" },
      { label: "주말 집중, 평일 여유", value: "weekend", emoji: "🎉" },
      { label: "365일 꾸준히 안정적으로", value: "steady", emoji: "📅" },
    ],
  },
  {
    id: "business_model",
    question: "주력으로 생각하는 비즈니스 모델은?",
    hint: "복수 선택 가능 — 주력 하나만 골라도 됩니다.",
    options: [
      { label: "홀 식사 (테이블 회전율)", value: "hall", emoji: "🪑" },
      { label: "배달·포장 위주", value: "delivery", emoji: "🛵" },
      { label: "테이크아웃 카페", value: "takeout", emoji: "☕" },
      { label: "구독·멤버십 (월정액)", value: "subscription", emoji: "🔁" },
      { label: "팝업·이벤트 중심", value: "popup", emoji: "🎪" },
    ],
  },
  {
    id: "budget",
    question: "초기 창업 예산은 어느 정도인가요?",
    hint: "권리금·인테리어·보증금 포함 총 예산",
    options: [
      { label: "3,000만원 미만", value: "under3k", emoji: "💰" },
      { label: "3,000 ~ 7,000만원", value: "3k_7k", emoji: "💰💰" },
      { label: "7,000만원 ~ 1억 5천만원", value: "7k_150m", emoji: "💰💰💰" },
      { label: "1억 5천만원 이상", value: "over150m", emoji: "💎" },
    ],
  },
  {
    id: "target_customer",
    question: "주요 타겟 고객층은?",
    hint: "가장 많이 오길 바라는 손님 유형",
    options: [
      { label: "20대 대학생·젊은 직장인", value: "young", emoji: "🧑‍🎓" },
      { label: "30~40대 직장인·가족", value: "middle", emoji: "👨‍👩‍👦" },
      { label: "외국인 관광객", value: "foreigner", emoji: "🌍" },
      { label: "수험생·취준생", value: "student", emoji: "📚" },
      { label: "동네 단골·시니어", value: "local", emoji: "🏘️" },
    ],
  },
];

// ── 메인 페이지 아티클 ────────────────────────────────────────
export const articles: Article[] = [
  {
    id: "art1",
    title: "2026년 하반기 서울 상권 지형도 변화 — 성수 vs 망원 비교 분석",
    category: "트렌드 리포트",
    summary:
      "젠트리피케이션 속도가 다른 두 상권의 임대료·생존율 5년 추이를 비교하고, 업종별 최적 입지를 제안합니다.",
    publishedAt: "2026-06-10",
    readTime: 8,
    thumbnail: "📊",
    hot: true,
  },
  {
    id: "art2",
    title: "소자본 배달 창업, 어느 행정동이 유리한가?",
    category: "창업 가이드",
    summary:
      "배달 플랫폼 데이터 기반으로 배달 주문 밀도가 높은 행정동 TOP 10을 선별하고 진입 전략을 분석했습니다.",
    publishedAt: "2026-06-08",
    readTime: 6,
    thumbnail: "🛵",
    hot: true,
  },
  {
    id: "art3",
    title: "프랜차이즈 vs 독립 창업, 2026년 생존율 비교",
    category: "데이터 분석",
    summary:
      "최근 3년간 폐업률 데이터를 기반으로 업종별·지역별 프랜차이즈 생존 우위를 실증 분석합니다.",
    publishedAt: "2026-06-05",
    readTime: 10,
    thumbnail: "📈",
    hot: false,
  },
  {
    id: "art4",
    title: "문래동이 뜨고 있다 — 숨은 상권 발굴 보고서",
    category: "상권 스포트라이트",
    summary:
      "철공소 밀집 지역에서 예술·카페 상권으로 변신 중인 문래동의 임대료와 유동인구 데이터를 심층 분석합니다.",
    publishedAt: "2026-06-02",
    readTime: 7,
    thumbnail: "🔭",
    hot: false,
  },
  {
    id: "art5",
    title: "AI로 상권을 분석한다 — 상권타워 기술 해설",
    category: "서비스 소개",
    summary:
      "상권 추천 AI가 유저 성향 데이터를 어떻게 활용해 행정동을 매칭하는지, 벡터 유사도 기반 랭킹 원리를 쉽게 설명합니다.",
    publishedAt: "2026-05-28",
    readTime: 5,
    thumbnail: "🤖",
    hot: false,
  },
  {
    id: "art6",
    title: "대출 한도 높이는 법 — 소상공인 정책금융 완전 가이드",
    category: "금융·지원",
    summary:
      "소상공인진흥공단·기업은행·신용보증기금 2026년 지원 상품을 한눈에 비교하고 신청 전략을 제시합니다.",
    publishedAt: "2026-05-20",
    readTime: 9,
    thumbnail: "🏦",
    hot: false,
  },
];

// ── 내 리포트 목록 ────────────────────────────────────────────
export const myReports: Report[] = [
  {
    id: "rpt1",
    districtId: "seongsu",
    districtName: "성수동 카페거리",
    createdAt: "2026-06-12",
    status: "완료",
    summary: "임대료 리스크 높음 · 경쟁 밀도 매우 높음 · 계절성 낮음 — 차별화 필수",
  },
  {
    id: "rpt2",
    districtId: "mangwon",
    districtName: "망원동 로컬상권",
    createdAt: "2026-06-14",
    status: "완료",
    summary: "안정적 임대료 · 중간 경쟁 · 30대 직장인 주 고객 — 장기 운영 적합",
  },
  {
    id: "rpt3",
    districtId: "mullae",
    districtName: "문래 예술촌",
    createdAt: "2026-06-16",
    status: "생성중",
    summary: "분석 중...",
  },
];

// ── AI 채팅 초기 메시지 ────────────────────────────────────────
export const initialAiMessages = [
  {
    role: "assistant" as const,
    content:
      "안녕하세요! 상권 분석 AI 에이전트입니다. 창업하려는 지역이나 업종에 대해 궁금한 점을 물어보세요. 성수동 임대료 추이, 특정 업종 생존율, 예산별 추천 상권 등 다양한 질문에 답해드릴 수 있습니다.",
  },
];

// ── 창업 캘린더 이벤트 ────────────────────────────────────────
export const calendarEvents = [
  { date: "2026-06-20", title: "소상공인 정책자금 신청 마감", type: "deadline" },
  { date: "2026-06-25", title: "성수동 임장 예약", type: "personal" },
  { date: "2026-07-01", title: "위생교육 이수 예정", type: "education" },
  { date: "2026-07-10", title: "사업자 등록 목표일", type: "milestone" },
  { date: "2026-07-20", title: "인테리어 공사 시작", type: "milestone" },
  { date: "2026-08-01", title: "오픈 목표일", type: "milestone" },
];

// ── 창업 준비 체크리스트 ──────────────────────────────────────
export const preparationChecklist = [
  { id: "c1", category: "법무·행정", item: "사업자 등록증 발급", done: false },
  { id: "c2", category: "법무·행정", item: "식품위생교육 이수", done: false },
  { id: "c3", category: "법무·행정", item: "영업허가 신청", done: false },
  { id: "c4", category: "공간·인테리어", item: "상가 임대차 계약", done: false },
  { id: "c5", category: "공간·인테리어", item: "인테리어 업체 선정", done: false },
  { id: "c6", category: "금융·보험", item: "소상공인 정책자금 신청", done: false },
  { id: "c7", category: "금융·보험", item: "화재보험 가입", done: false },
  { id: "c8", category: "마케팅", item: "SNS 계정 개설", done: false },
  { id: "c9", category: "마케팅", item: "카카오 채널 등록", done: false },
  { id: "c10", category: "운영", item: "POS 시스템 설치", done: false },
];
