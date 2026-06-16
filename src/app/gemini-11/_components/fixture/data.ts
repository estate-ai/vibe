export interface DistrictData {
  id: string;
  name: string;
  svgPath: string; // Coordinate path for custom SVG map rendering
  cx: number;
  cy: number;
  avgRevenue: number; // in ten thousand KRW (e.g., 3400 = 34M KRW)
  growthRate: number; // percentage
  survivalRate: number; // percentage
  footTraffic: number; // people per day
  keySector: string;
  recommendedFranchises: string[];
  demographics: { age: string; ratio: number }[];
  hourlyTraffic: { hour: string; traffic: number }[];
  description: string;
}

export const districts: DistrictData[] = [
  {
    id: "gangnam-daero",
    name: "강남대로 상권",
    svgPath: "M 50,50 L 150,50 L 150,150 L 50,150 Z",
    cx: 100,
    cy: 100,
    avgRevenue: 6420,
    growthRate: 12.4,
    survivalRate: 78.5,
    footTraffic: 142000,
    keySector: "카페 / 디저트",
    recommendedFranchises: ["메가커피", "투썸플레이스", "컴포즈커피"],
    description: "2030 유동인구가 집중되는 대한민국 대표 상권입니다. 높은 임대료에도 불구하고 고매출을 기록하는 대형 프랜차이즈 선호도가 높습니다.",
    demographics: [
      { age: "10대", ratio: 8.5 },
      { age: "20대", ratio: 38.2 },
      { age: "30대", ratio: 31.4 },
      { age: "40대", ratio: 14.1 },
      { age: "50대 이상", ratio: 7.8 }
    ],
    hourlyTraffic: [
      { hour: "08-11", traffic: 24000 },
      { hour: "11-14", traffic: 48000 },
      { hour: "14-17", traffic: 32000 },
      { hour: "17-20", traffic: 58000 },
      { hour: "20-23", traffic: 38000 }
    ]
  },
  {
    id: "hongdae-univ",
    name: "홍대입구역 상권",
    svgPath: "M 170,50 L 270,50 L 270,150 L 170,150 Z",
    cx: 220,
    cy: 100,
    avgRevenue: 4850,
    growthRate: 8.9,
    survivalRate: 64.2,
    footTraffic: 125000,
    keySector: "주점 / 한식",
    recommendedFranchises: ["한신포차", "할머니맥주", "백종원의 본가"],
    description: "대학생 및 20대 서브컬처 중심 상권입니다. 트렌드 변화가 매우 빨라 생존율은 비교적 낮으나 개성 있는 F&B 업종의 폭발력이 높습니다.",
    demographics: [
      { age: "10대", ratio: 15.2 },
      { age: "20대", ratio: 54.3 },
      { age: "30대", ratio: 18.1 },
      { age: "40대", ratio: 7.4 },
      { age: "50대 이상", ratio: 5.0 }
    ],
    hourlyTraffic: [
      { hour: "08-11", traffic: 11000 },
      { hour: "11-14", traffic: 28000 },
      { hour: "14-17", traffic: 39000 },
      { hour: "17-20", traffic: 68000 },
      { hour: "20-23", traffic: 79000 }
    ]
  },
  {
    id: "seongsu-dong",
    name: "성수동 카페거리",
    svgPath: "M 290,50 L 390,50 L 390,150 L 290,150 Z",
    cx: 340,
    cy: 100,
    avgRevenue: 5120,
    growthRate: 24.1,
    survivalRate: 84.1,
    footTraffic: 89000,
    keySector: "카페 / 라이프스타일",
    recommendedFranchises: ["블루보틀", "아우어베이커리", "이디야커피"],
    description: "과거 준공업단지에서 최근 팝업스토어와 예술/문화 중심지로 급부상한 힙스터 상권입니다. 주말 트래픽 비중이 매우 높습니다.",
    demographics: [
      { age: "10대", ratio: 6.2 },
      { age: "20대", ratio: 45.1 },
      { age: "30대", ratio: 32.8 },
      { age: "40대", ratio: 10.4 },
      { age: "50대 이상", ratio: 5.5 }
    ],
    hourlyTraffic: [
      { hour: "08-11", traffic: 8000 },
      { hour: "11-14", traffic: 22000 },
      { hour: "14-17", traffic: 34000 },
      { hour: "17-20", traffic: 41000 },
      { hour: "20-23", traffic: 25000 }
    ]
  },
  {
    id: "yeouido-office",
    name: "여의도 직장가 상권",
    svgPath: "M 50,170 L 150,170 L 150,270 L 50,270 Z",
    cx: 100,
    cy: 220,
    avgRevenue: 7200,
    growthRate: 4.2,
    survivalRate: 89.0,
    footTraffic: 98000,
    keySector: "일식 / 고깃집",
    recommendedFranchises: ["하남돼지집", "이차돌", "연돈볼카츠"],
    description: "금융 및 정치 중심지로 주중 직장인 점심/회식 수요가 절대적인 상권입니다. 객단가가 매우 높으나 주말 공동화 현상이 뚜렷합니다.",
    demographics: [
      { age: "10대", ratio: 1.2 },
      { age: "20대", ratio: 22.4 },
      { age: "30대", ratio: 41.2 },
      { age: "40대", ratio: 24.8 },
      { age: "50대 이상", ratio: 10.4 }
    ],
    hourlyTraffic: [
      { hour: "08-11", traffic: 32000 },
      { hour: "11-14", traffic: 54000 },
      { hour: "14-17", traffic: 18000 },
      { hour: "17-20", traffic: 44000 },
      { hour: "20-23", traffic: 19000 }
    ]
  },
  {
    id: "gwanak-univ",
    name: "서울대입구 샤로수길",
    svgPath: "M 170,170 L 270,170 L 270,270 L 170,270 Z",
    cx: 220,
    cy: 220,
    avgRevenue: 3100,
    growthRate: 15.6,
    survivalRate: 72.3,
    footTraffic: 72000,
    keySector: "퓨전요리 / 아시안",
    recommendedFranchises: ["마라탕전문점", "서가앤쿡", "역전할머니맥주"],
    description: "1인가구 밀집 구역이자 가성비 좋은 골목 맛집들이 즐비한 대표적인 동네 상권입니다. 배달 시장 침투율이 매우 높습니다.",
    demographics: [
      { age: "10대", ratio: 9.8 },
      { age: "20대", ratio: 52.1 },
      { age: "30대", ratio: 24.5 },
      { age: "40대", ratio: 8.2 },
      { age: "50대 이상", ratio: 5.4 }
    ],
    hourlyTraffic: [
      { hour: "08-11", traffic: 9000 },
      { hour: "11-14", traffic: 19000 },
      { hour: "14-17", traffic: 14000 },
      { hour: "17-20", traffic: 36000 },
      { hour: "20-23", traffic: 48000 }
    ]
  },
  {
    id: "eunpyeong-residential",
    name: "은평 뉴타운 주거지",
    svgPath: "M 290,170 L 390,170 L 390,270 L 290,270 Z",
    cx: 340,
    cy: 220,
    avgRevenue: 2800,
    growthRate: 3.1,
    survivalRate: 91.2,
    footTraffic: 42000,
    keySector: "치킨 / 피자 / 베이커리",
    recommendedFranchises: ["파리바게뜨", "교촌치킨", "피자나라치킨공주"],
    description: "배후 대단지 아파트를 둔 전형적인 항아리 상권입니다. 가족 단위 외식 및 주말 배달 비중이 매우 높아 매출 안정성이 최고 수준입니다.",
    demographics: [
      { age: "10대", ratio: 22.4 },
      { age: "20대", ratio: 14.2 },
      { age: "30대", ratio: 25.8 },
      { age: "40대", ratio: 26.1 },
      { age: "50대 이상", ratio: 11.5 }
    ],
    hourlyTraffic: [
      { hour: "08-11", traffic: 7000 },
      { hour: "11-14", traffic: 12000 },
      { hour: "14-17", traffic: 15000 },
      { hour: "17-20", traffic: 28000 },
      { hour: "20-23", traffic: 16000 }
    ]
  }
];

export interface Article {
  id: string;
  title: string;
  category: string;
  readCount: number;
  date: string;
  excerpt: string;
}

export const curatedArticles: Article[] = [
  {
    id: "art-1",
    title: "2026 하반기 서울 골목상권 생존율 분석: 성수동 vs 샤로수길",
    category: "상권 분석 리포트",
    readCount: 14200,
    date: "2026-06-12",
    excerpt: "성수동의 임대료 급상승 속 젠트리피케이션 징후와 샤로수길의 1인 배달 거점화 트렌드를 집중 비교합니다."
  },
  {
    id: "art-2",
    title: "초보 창업자를 위한 프랜차이즈 가맹계약서 독소조항 구별법",
    category: "법률 / 계약 팁",
    readCount: 9800,
    date: "2026-06-08",
    excerpt: "필수 물품 품목 리스트 및 인테리어 강제 리뉴얼 조항 등 분쟁의 씨앗이 되는 핵심 조항 요약 가이드."
  },
  {
    id: "art-3",
    title: "금리 동결기 자영업자 우대 대출 상품 한도 및 심사 핵심 요인",
    category: "금융 지원 정보",
    readCount: 18500,
    date: "2026-06-02",
    excerpt: "소상공인시장진흥공단 및 신용보증재단 연계 상품의 자격 요건과 승인 확률을 높이는 사업계획서 작성 팁."
  }
];

export interface ChatMessage {
  sender: "user" | "agent";
  text: string;
  suggestions?: string[];
  reportAvailable?: boolean;
  targetDistrict?: string;
}

export const onboardingQuestions = [
  {
    id: 1,
    question: "창업을 생각하시는 예산 규모는 어느 정도인가요?",
    options: [
      { text: "3천만 원 이하 (소자본 창업)", val: "low" },
      { text: "3천만 원 ~ 8천만 원 (실속형 창업)", val: "mid" },
      { text: "8천만 원 ~ 1억 5천만 원 (안정 지향 창업)", val: "high" },
      { text: "1억 5천만 원 초과 (대형 매장 창업)", val: "premium" }
    ]
  },
  {
    id: 2,
    question: "원하시는 매장 운영 형태는 무엇인가요?",
    options: [
      { text: "배달 및 포장 전문 (인건비/임대료 최소화)", val: "delivery" },
      { text: "소규모 홀 테이블 + 포장 병행 (회전율 중심)", val: "hybrid" },
      { text: "넓고 쾌적한 프리미엄 매장 (공간 경험 제공)", val: "experience" }
    ]
  },
  {
    id: 3,
    question: "가장 거래하고 싶지 않거나 두려운 리스크 상황은?",
    options: [
      { text: "주말 휴일도 없이 365일 상시 노동해야 하는 상황", val: "no-rest" },
      { text: "진상 고객 및 악의적 리뷰 대응 스트레스", val: "bad-reviews" },
      { text: "초기 자금을 전부 날릴 수 있는 높은 폐업 리스크", val: "capital-loss" }
    ]
  },
  {
    id: 4,
    question: "선호하시는 창업 업종 분야는 무엇인가요?",
    options: [
      { text: "음료/카페 (낮은 진입장벽, 고회전)", val: "cafe" },
      { text: "한식/일식/외식 (단가가 높고 충성 고객층 뚜렷)", val: "restaurant" },
      { text: "주점/펍 (저녁 매출 극대화, 마진율 높음)", val: "pub" },
      { text: "기타 라이프스타일/판매업 (의류, 편의점 등)", val: "retail" }
    ]
  }
];

export const ragAnswers: Record<string, string> = {
  "성수동 카페거리 임대료": "성수동 카페거리 평당 임대료는 평균 18만 원에서 25만 원 수준으로, 강남역 이면도로에 버금가는 수준입니다. F&B의 경우 주말 팝업 연계 전략을 취하지 않으면 임대료 대비 손익분기점을 맞추기 어렵습니다.",
  "창업 자금 대출 절차": "소상공인시장진흥공단 직접대출의 경우 평균 연 3.5~4.2%대 이율로 최대 7천만 원까지 가능합니다. 보증부 대출은 경기신용보증재단 등 지역 재단에서 보증서를 발급받아 은행 시중 자금으로 신청하며 약 2~4주의 심사 기간이 소요됩니다.",
  "배달 전문점 생존 전략": "배달 중심 매장의 경우 보증금과 권리금이 적은 주거지 항아리 상권 골목 이면도로를 선택해야 고정비를 낮출 수 있습니다. 샤로수길 배후지나 은평뉴타운 같은 1인가구/가족 주거 지역이 적합하며, 생존율은 가맹 본사의 배달 마케팅 대행 여부에 따라 2배 이상 갈립니다."
};
