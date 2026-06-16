// ──────────────────────────────────────────
// Fixture Data for opus-3
// ──────────────────────────────────────────

/* ── 큐레이팅 게시글 ── */
export interface Article {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  readTime: string;
  thumbnail: string;
}

export const articles: Article[] = [
  {
    id: "a1",
    title: "2026년 상반기 뜨는 골목상권 TOP 10",
    summary: "올해 가장 주목받는 골목상권을 데이터 기반으로 분석했습니다. 성수, 을지로, 연남동을 넘어 새로운 핫플레이스가 떠오르고 있습니다.",
    category: "트렌드",
    date: "2026.06.10",
    readTime: "5분",
    thumbnail: "📊",
  },
  {
    id: "a2",
    title: "소자본 창업, 3000만원으로 시작하는 법",
    summary: "초기 자본이 부족한 예비 창업자를 위한 현실적인 소자본 창업 전략과 성공 사례를 모았습니다.",
    category: "가이드",
    date: "2026.06.08",
    readTime: "7분",
    thumbnail: "💡",
  },
  {
    id: "a3",
    title: "프랜차이즈 vs 독립 창업, 무엇이 나에게 맞을까?",
    summary: "프랜차이즈와 독립 창업의 장단점을 비용, 자유도, 생존률 관점에서 비교 분석합니다.",
    category: "분석",
    date: "2026.06.05",
    readTime: "6분",
    thumbnail: "⚖️",
  },
  {
    id: "a4",
    title: "MZ세대가 좋아하는 카페 인테리어 트렌드",
    summary: "20-30대 고객을 사로잡는 인테리어 디자인 트렌드와 실제 적용 사례를 소개합니다.",
    category: "트렌드",
    date: "2026.06.03",
    readTime: "4분",
    thumbnail: "🎨",
  },
  {
    id: "a5",
    title: "상권 분석 리포트 읽는 법 A to Z",
    summary: "상권 분석 리포트의 핵심 지표를 이해하고 올바르게 해석하는 방법을 안내합니다.",
    category: "가이드",
    date: "2026.06.01",
    readTime: "8분",
    thumbnail: "📖",
  },
  {
    id: "a6",
    title: "배달 전문점 창업, 아직 늦지 않았을까?",
    summary: "배달 시장 포화론에 대한 데이터 기반 반박과 틈새 전략을 제시합니다.",
    category: "분석",
    date: "2026.05.28",
    readTime: "6분",
    thumbnail: "🛵",
  },
];

/* ── 온보딩 질문 ── */
export interface OnboardingQuestion {
  id: number;
  question: string;
  subtitle: string;
  options: { label: string; value: string; emoji: string }[];
  multiple?: boolean;
}

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: 1,
    question: "창업 경험이 있으신가요?",
    subtitle: "경험에 맞는 맞춤 추천을 드릴게요",
    options: [
      { label: "처음 도전해요", value: "first", emoji: "🌱" },
      { label: "소규모 경험 있어요", value: "small", emoji: "🪴" },
      { label: "프랜차이즈 운영 경험 있어요", value: "franchise", emoji: "🏪" },
      { label: "다년간 자영업 경험이 있어요", value: "veteran", emoji: "🏢" },
    ],
  },
  {
    id: 2,
    question: "어떤 업종에 관심이 있으신가요?",
    subtitle: "여러 개 선택할 수 있어요",
    multiple: true,
    options: [
      { label: "카페 · 디저트", value: "cafe", emoji: "☕" },
      { label: "음식점 · 식당", value: "restaurant", emoji: "🍽️" },
      { label: "주점 · 바", value: "bar", emoji: "🍺" },
      { label: "편의점 · 소매", value: "retail", emoji: "🏪" },
      { label: "뷰티 · 헬스", value: "beauty", emoji: "💇" },
      { label: "교육 · 학원", value: "education", emoji: "📚" },
    ],
  },
  {
    id: 3,
    question: "선호하는 근무 스타일은?",
    subtitle: "업종과 상권 추천에 반영됩니다",
    options: [
      { label: "손님과 직접 소통하고 싶어요", value: "face-to-face", emoji: "🤝" },
      { label: "배달 위주로 운영하고 싶어요", value: "delivery", emoji: "📦" },
      { label: "낮 시간대에 일하고 싶어요", value: "daytime", emoji: "☀️" },
      { label: "저녁·야간 영업이 좋아요", value: "nighttime", emoji: "🌙" },
    ],
  },
  {
    id: 4,
    question: "창업 시 피하고 싶은 상황은?",
    subtitle: "솔직하게 골라주세요!",
    multiple: true,
    options: [
      { label: "진상 고객 응대", value: "difficult-customer", emoji: "😤" },
      { label: "높은 임대료 부담", value: "high-rent", emoji: "💸" },
      { label: "극심한 경쟁", value: "competition", emoji: "⚔️" },
      { label: "불규칙한 근무 시간", value: "irregular-hours", emoji: "⏰" },
      { label: "재고 관리 부담", value: "inventory", emoji: "📦" },
      { label: "복잡한 인허가 절차", value: "regulations", emoji: "📋" },
    ],
  },
  {
    id: 5,
    question: "투자 가능한 예산은 어느 정도인가요?",
    subtitle: "보증금, 인테리어, 초기 운영비 포함",
    options: [
      { label: "3,000만원 미만", value: "under-30m", emoji: "💰" },
      { label: "3,000~5,000만원", value: "30-50m", emoji: "💰💰" },
      { label: "5,000만원~1억원", value: "50-100m", emoji: "💰💰💰" },
      { label: "1억원 이상", value: "over-100m", emoji: "💎" },
    ],
  },
];

/* ── 창업가 유형 ── */
export interface PersonalityType {
  title: string;
  keywords: string[];
  description: string;
  color: string;
}

export const personalityTypes: PersonalityType[] = [
  {
    title: "소자본 안정형 창업가",
    keywords: ["안정 추구", "소자본", "낮 시간 선호"],
    description:
      "리스크를 최소화하면서 안정적인 수익을 추구하는 타입입니다. 프랜차이즈나 검증된 업종이 잘 맞아요.",
    color: "#4F46E5",
  },
  {
    title: "트렌드 선도형 창업가",
    keywords: ["트렌드 민감", "대면 선호", "MZ 타겟"],
    description:
      "최신 트렌드에 민감하고, 고객과의 직접 소통을 즐기는 타입입니다. 핫플 상권에서 빛을 발합니다.",
    color: "#D97706",
  },
  {
    title: "효율 극대화형 창업가",
    keywords: ["배달 선호", "비대면", "시스템 지향"],
    description:
      "비대면 운영으로 효율을 극대화하고 시스템에 의존하는 타입입니다. 배달 전문점이 잘 맞아요.",
    color: "#059669",
  },
];

/* ── 서울시 구 데이터 (지도용) ── */
export interface District {
  id: string;
  name: string;
  subName: string;
  score: number;
  avgSales: number;
  avgRent: number;
  population: number;
  floatingPop: number;
  competitionIndex: number;
  topIndustries: string[];
  riskLevel: "낮음" | "보통" | "높음" | "매우높음";
  coordinates: { x: number; y: number };
}

export const districts: District[] = [
  {
    id: "d1",
    name: "성수동",
    subName: "성동구",
    score: 92,
    avgSales: 3800,
    avgRent: 250,
    population: 31200,
    floatingPop: 58400,
    competitionIndex: 82,
    topIndustries: ["카페·디저트", "팝업스토어", "편집숍"],
    riskLevel: "높음",
    coordinates: { x: 62, y: 42 },
  },
  {
    id: "d2",
    name: "연남동",
    subName: "마포구",
    score: 88,
    avgSales: 3200,
    avgRent: 200,
    population: 24500,
    floatingPop: 45200,
    competitionIndex: 75,
    topIndustries: ["음식점", "카페", "주점"],
    riskLevel: "보통",
    coordinates: { x: 38, y: 35 },
  },
  {
    id: "d3",
    name: "압구정동",
    subName: "강남구",
    score: 85,
    avgSales: 5200,
    avgRent: 420,
    population: 18300,
    floatingPop: 62100,
    competitionIndex: 90,
    topIndustries: ["뷰티·헬스", "레스토랑", "패션"],
    riskLevel: "매우높음",
    coordinates: { x: 58, y: 55 },
  },
  {
    id: "d4",
    name: "망원동",
    subName: "마포구",
    score: 82,
    avgSales: 2800,
    avgRent: 165,
    population: 28700,
    floatingPop: 38900,
    competitionIndex: 68,
    topIndustries: ["카페", "베이커리", "음식점"],
    riskLevel: "보통",
    coordinates: { x: 34, y: 40 },
  },
  {
    id: "d5",
    name: "익선동",
    subName: "종로구",
    score: 79,
    avgSales: 2600,
    avgRent: 180,
    population: 12100,
    floatingPop: 41500,
    competitionIndex: 72,
    topIndustries: ["음식점", "카페", "공방"],
    riskLevel: "보통",
    coordinates: { x: 50, y: 30 },
  },
  {
    id: "d6",
    name: "을지로",
    subName: "중구",
    score: 76,
    avgSales: 2400,
    avgRent: 195,
    population: 15600,
    floatingPop: 52800,
    competitionIndex: 65,
    topIndustries: ["주점", "음식점", "인쇄"],
    riskLevel: "보통",
    coordinates: { x: 52, y: 36 },
  },
  {
    id: "d7",
    name: "신촌",
    subName: "서대문구",
    score: 74,
    avgSales: 2200,
    avgRent: 155,
    population: 42300,
    floatingPop: 68200,
    competitionIndex: 88,
    topIndustries: ["음식점", "주점", "편의점"],
    riskLevel: "높음",
    coordinates: { x: 40, y: 32 },
  },
  {
    id: "d8",
    name: "합정동",
    subName: "마포구",
    score: 81,
    avgSales: 3100,
    avgRent: 210,
    population: 22100,
    floatingPop: 41700,
    competitionIndex: 70,
    topIndustries: ["카페", "음식점", "편집숍"],
    riskLevel: "보통",
    coordinates: { x: 36, y: 38 },
  },
];

/* ── 프랜차이즈 데이터 ── */
export interface Franchise {
  id: string;
  name: string;
  category: string;
  initialCost: string;
  avgMonthlySales: string;
  survivalRate: string;
  stores: number;
  rating: number;
}

export const franchises: Franchise[] = [
  {
    id: "f1",
    name: "메가커피",
    category: "카페·디저트",
    initialCost: "5,000만원",
    avgMonthlySales: "3,200만원",
    survivalRate: "87%",
    stores: 3200,
    rating: 4.2,
  },
  {
    id: "f2",
    name: "컴포즈커피",
    category: "카페·디저트",
    initialCost: "4,500만원",
    avgMonthlySales: "2,800만원",
    survivalRate: "85%",
    stores: 2800,
    rating: 4.0,
  },
  {
    id: "f3",
    name: "맘스터치",
    category: "음식점",
    initialCost: "8,000만원",
    avgMonthlySales: "4,500만원",
    survivalRate: "91%",
    stores: 1450,
    rating: 4.3,
  },
  {
    id: "f4",
    name: "GS25",
    category: "편의점·소매",
    initialCost: "7,000만원",
    avgMonthlySales: "5,100만원",
    survivalRate: "94%",
    stores: 16800,
    rating: 4.1,
  },
  {
    id: "f5",
    name: "교촌치킨",
    category: "음식점",
    initialCost: "9,500만원",
    avgMonthlySales: "3,800만원",
    survivalRate: "82%",
    stores: 1350,
    rating: 4.4,
  },
  {
    id: "f6",
    name: "이디야커피",
    category: "카페·디저트",
    initialCost: "6,000만원",
    avgMonthlySales: "2,400만원",
    survivalRate: "89%",
    stores: 3500,
    rating: 3.9,
  },
];

/* ── 차트 데이터 ── */
export const rentTrendData = [
  { year: "2022", rent: 18.2 },
  { year: "2023", rent: 19.8 },
  { year: "2024", rent: 21.5 },
  { year: "2025", rent: 23.4 },
  { year: "2026", rent: 25.3 },
];

export const populationByAge = [
  { age: "20대 이하", male: 12.5, female: 16.4 },
  { age: "30대", male: 15.8, female: 18.7 },
  { age: "40대", male: 10.2, female: 11.1 },
  { age: "50대 이상", male: 8.4, female: 6.9 },
];

export const salesByIndustry = [
  { industry: "카페·디저트", sales: 3800, count: 45 },
  { industry: "음식점", sales: 4200, count: 62 },
  { industry: "주점", sales: 3100, count: 28 },
  { industry: "편의점", sales: 5100, count: 15 },
  { industry: "뷰티·헬스", sales: 2800, count: 22 },
];

export const monthlyTrafficData = [
  { month: "1월", traffic: 32000 },
  { month: "2월", traffic: 28000 },
  { month: "3월", traffic: 38000 },
  { month: "4월", traffic: 42000 },
  { month: "5월", traffic: 48000 },
  { month: "6월", traffic: 52000 },
  { month: "7월", traffic: 55000 },
  { month: "8월", traffic: 51000 },
  { month: "9월", traffic: 46000 },
  { month: "10월", traffic: 44000 },
  { month: "11월", traffic: 39000 },
  { month: "12월", traffic: 35000 },
];

export const survivalRateData = [
  { year: "1년차", rate: 82 },
  { year: "2년차", rate: 65 },
  { year: "3년차", rate: 48 },
  { year: "4년차", rate: 38 },
  { year: "5년차", rate: 31 },
];

/* ── AI 채팅 더미 ── */
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export const aiChatHistory: ChatMessage[] = [
  {
    id: "c1",
    role: "assistant",
    content:
      "안녕하세요! 상권 분석 AI 에이전트입니다. 어떤 상권에 대해 궁금하신가요? 구체적인 질문을 주시면 데이터 기반으로 분석해 드릴게요.",
    timestamp: "14:30",
  },
  {
    id: "c2",
    role: "user",
    content: "성수동에서 카페 창업을 생각하고 있는데, 현재 경쟁이 심한 편인가요?",
    timestamp: "14:31",
  },
  {
    id: "c3",
    role: "assistant",
    content:
      "성수동 카페 시장을 분석해 보겠습니다.\n\n📊 현재 성수동 반경 500m 내 카페·디저트 가맹점은 약 180여 개로, 경쟁 밀도가 매우 높은 편입니다 (82%).\n\n그러나 브랜드 커피 전문점의 월평균 매출은 3,800만원 선으로, 서울시 전체 평균(2,400만원)을 상회합니다.\n\n💡 차별화 포인트:\n- 문화 전시/팝업 연계 컨셉\n- MZ 맞춤 시그니처 메뉴\n- 8~12평 소형 테이크아웃 전문\n\n더 자세한 분석을 원하시면 리포트 생성을 해보시겠어요?",
    timestamp: "14:31",
  },
];

/* ── 리포트 더미 ── */
export interface Report {
  id: string;
  title: string;
  district: string;
  industry: string;
  createdAt: string;
  status: "완료" | "분석중" | "초안";
  score: number;
}

export const reports: Report[] = [
  {
    id: "r1",
    title: "성수동 카페 창업 가능성 분석",
    district: "성수동",
    industry: "카페·디저트",
    createdAt: "2026.06.14",
    status: "완료",
    score: 78,
  },
  {
    id: "r2",
    title: "연남동 음식점 입지 분석",
    district: "연남동",
    industry: "음식점",
    createdAt: "2026.06.12",
    status: "완료",
    score: 85,
  },
  {
    id: "r3",
    title: "합정동 주점 경쟁 분석",
    district: "합정동",
    industry: "주점",
    createdAt: "2026.06.10",
    status: "초안",
    score: 62,
  },
];

/* ── 캘린더 이벤트 ── */
export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: "deadline" | "meeting" | "milestone" | "reminder";
  description: string;
}

export const calendarEvents: CalendarEvent[] = [
  {
    id: "e1",
    title: "사업자등록 신청",
    date: "2026-06-18",
    type: "deadline",
    description: "세무서 방문 또는 홈택스 온라인 신청",
  },
  {
    id: "e2",
    title: "성수동 현장 답사",
    date: "2026-06-20",
    type: "meeting",
    description: "후보 매물 3곳 현장 확인",
  },
  {
    id: "e3",
    title: "프랜차이즈 상담",
    date: "2026-06-22",
    type: "meeting",
    description: "메가커피 가맹 상담 예약",
  },
  {
    id: "e4",
    title: "인테리어 시공 시작",
    date: "2026-07-01",
    type: "milestone",
    description: "시공 기간 약 3주 예상",
  },
  {
    id: "e5",
    title: "위생교육 이수",
    date: "2026-06-25",
    type: "reminder",
    description: "식품위생교육 온라인 이수 필요",
  },
  {
    id: "e6",
    title: "영업신고증 발급",
    date: "2026-07-15",
    type: "deadline",
    description: "구청 위생과 방문",
  },
];

/* ── 입지 리스크 데이터 ── */
export interface RiskItem {
  label: string;
  value: number;
  level: string;
  color: string;
}

export const riskData: RiskItem[] = [
  { label: "임대료 과부하 위험", value: 78, level: "높음", color: "#F59E0B" },
  { label: "동종업 경쟁 밀도", value: 82, level: "매우높음", color: "#EF4444" },
  { label: "계절성/기후 민감도", value: 35, level: "낮음", color: "#10B981" },
];

/* ── 대출/보험 정보 ── */
export interface LoanInfo {
  id: string;
  name: string;
  institution: string;
  rate: string;
  limit: string;
  description: string;
}

export const loanOptions: LoanInfo[] = [
  {
    id: "l1",
    name: "소상공인 정책자금",
    institution: "소상공인시장진흥공단",
    rate: "연 2.0~3.5%",
    limit: "최대 7,000만원",
    description: "업력 7년 이하 소상공인 대상, 저금리 정책 대출",
  },
  {
    id: "l2",
    name: "청년창업자금",
    institution: "중소벤처기업부",
    rate: "연 2.0%",
    limit: "최대 1억원",
    description: "만 39세 이하 청년 예비 창업자 대상",
  },
  {
    id: "l3",
    name: "신용보증기금 창업보증",
    institution: "신용보증기금",
    rate: "보증비 연 0.5~1.0%",
    limit: "최대 5억원",
    description: "창업 초기 담보 부족 시 신용보증 지원",
  },
];

export interface InsuranceInfo {
  id: string;
  name: string;
  provider: string;
  premium: string;
  coverage: string;
}

export const insuranceOptions: InsuranceInfo[] = [
  {
    id: "i1",
    name: "화재배상책임보험",
    provider: "의무가입",
    premium: "월 2~5만원",
    coverage: "화재 시 타인 손해 배상 (의무)",
  },
  {
    id: "i2",
    name: "상가종합보험",
    provider: "삼성화재·현대해상 등",
    premium: "월 5~15만원",
    coverage: "화재+도난+배상책임+자연재해",
  },
];

/* ── 창업 준비 체크리스트 ── */
export interface ChecklistItem {
  id: string;
  title: string;
  category: string;
  done: boolean;
  description: string;
}

export const startupChecklist: ChecklistItem[] = [
  { id: "ck1", title: "사업 아이템 선정", category: "기획", done: true, description: "업종 및 컨셉 결정" },
  { id: "ck2", title: "상권 분석 완료", category: "기획", done: true, description: "AI 리포트 기반 분석" },
  { id: "ck3", title: "사업계획서 작성", category: "기획", done: false, description: "투자, 수익 예측 포함" },
  { id: "ck4", title: "사업자등록", category: "행정", done: false, description: "세무서/홈택스" },
  { id: "ck5", title: "매장 임대 계약", category: "공간", done: false, description: "보증금/월세 협상" },
  { id: "ck6", title: "인테리어 시공", category: "공간", done: false, description: "디자인 확정 후 시공" },
  { id: "ck7", title: "위생교육 이수", category: "행정", done: false, description: "식품위생법 필수" },
  { id: "ck8", title: "영업신고증 발급", category: "행정", done: false, description: "구청 방문" },
  { id: "ck9", title: "직원 채용", category: "운영", done: false, description: "알바/정규직 모집" },
  { id: "ck10", title: "오픈 마케팅", category: "운영", done: false, description: "SNS/전단지/이벤트" },
];
