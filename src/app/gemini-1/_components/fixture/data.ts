export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  date: string;
  likes: number;
}

export interface AgeDistribution {
  ageGroup: string;
  percentage: number;
}

export interface MonthlySales {
  month: string;
  sales: number; // in ten thousand KRW
}

export interface SectorSurvival {
  sector: string;
  rate: number; // percentage
  density: string; // 'High' | 'Medium' | 'Low'
}

export interface District {
  id: string;
  name: string;
  city: string;
  district: string; // gu
  recommendedSectors: string[];
  tags: string[];
  rentLevel: 'Low' | 'Medium' | 'High';
  avgRent: number; // per pyeong (3.3 m2) in ten thousand KRW
  avgStartCost: number; // in ten thousand KRW
  mainClientAge: string;
  salesTrend: MonthlySales[];
  ageDistribution: AgeDistribution[];
  sectorSurvivals: SectorSurvival[];
  description: string;
  franchiseRecommendations: string[]; // franchise ids
}

export interface Franchise {
  id: string;
  name: string;
  sector: string;
  logo: string;
  minCapital: number; // in ten thousand KRW
  franchiseFee: number; // in ten thousand KRW
  royalty: string;
  averageSales: number; // monthly, in ten thousand KRW
  contractPeriod: string;
  storeCount: number;
}

export const ARTICLES: Article[] = [
  {
    id: "a1",
    title: "성수동 상권 분석: 2030 팝업스토어 성지의 임대료와 생존 조건",
    excerpt: "성수동1가와 2가의 골목 상권 임대료 추이와 유동 인구 연령대별 매출 기여도를 정밀 분석합니다. 패션과 F&B 융합 매장의 생존 전략을 알아봅니다.",
    category: "상권분석",
    author: "김성수 연구원",
    readTime: "5분",
    date: "2026-06-12",
    likes: 124
  },
  {
    id: "a2",
    title: "소자본 배달 전문점 창업 시 주의해야 할 3가지 지표",
    excerpt: "배달 비중이 90% 이상인 F&B 매장 창업을 위해 임대료보다 중요한 깃발 광고비 효율, 라스트마일 배달 비용, 재주문율 시뮬레이션을 다룹니다.",
    category: "창업가이드",
    author: "박창업 소장",
    readTime: "7분",
    date: "2026-06-10",
    likes: 98
  },
  {
    id: "a3",
    title: "MZ세대가 지갑을 여는 공간의 비밀: F&B 브랜드 기획",
    excerpt: "단순히 맛있는 음식을 파는 것을 넘어, SNS 인스타그래머블한 인테리어와 브랜드 세계관이 상권 평균 매출에 미치는 영향을 데이터로 입증합니다.",
    category: "브랜딩",
    author: "이지혜 디렉터",
    readTime: "4분",
    date: "2026-06-08",
    likes: 156
  },
  {
    id: "a4",
    title: "2026년 하반기 서울 주요 행정동 오피스 상권 렌트프리 트렌드",
    excerpt: "강남역, 여의도, 광화문 등 대표 오피스 타운의 주말 공동화 현상 완화 방안과 1층 상가 렌트프리 및 권리금 시세를 비교 분석합니다.",
    category: "상권트렌드",
    author: "최재부 부동산 애널리스트",
    readTime: "6분",
    date: "2026-06-05",
    likes: 83
  }
];

export const FRANCHISES: Franchise[] = [
  {
    id: "f1",
    name: "메가엠지씨커피",
    sector: "카페/디저트",
    logo: "☕",
    minCapital: 7500,
    franchiseFee: 1100,
    royalty: "월 16.5만원",
    averageSales: 2800,
    contractPeriod: "2년",
    storeCount: 2900
  },
  {
    id: "f2",
    name: "비에이치씨(BHC)",
    sector: "치킨/호프",
    logo: "🍗",
    minCapital: 9000,
    franchiseFee: 1500,
    royalty: "공급가 대비 %",
    averageSales: 4100,
    contractPeriod: "2년",
    storeCount: 2000
  },
  {
    id: "f3",
    name: "엽기떡볶이",
    sector: "분식/야식",
    logo: "🌶️",
    minCapital: 8500,
    franchiseFee: 1000,
    royalty: "월 22만원",
    averageSales: 3500,
    contractPeriod: "3년",
    storeCount: 600
  },
  {
    id: "f4",
    name: "역전할머니맥주",
    sector: "요리주점",
    logo: "🍺",
    minCapital: 12000,
    franchiseFee: 1650,
    royalty: "매출액의 2%",
    averageSales: 4800,
    contractPeriod: "2년",
    storeCount: 900
  },
  {
    id: "f5",
    name: "파리바게뜨",
    sector: "제과제빵",
    logo: "🍞",
    minCapital: 25000,
    franchiseFee: 2200,
    royalty: "없음 (마진 구조)",
    averageSales: 6200,
    contractPeriod: "3년",
    storeCount: 3400
  },
  {
    id: "f6",
    name: "포토이즘 박스",
    sector: "무인사진관",
    logo: "📸",
    minCapital: 6000,
    franchiseFee: 550,
    royalty: "매출액의 8%",
    averageSales: 1500,
    contractPeriod: "2년",
    storeCount: 500
  }
];

export const DISTRICTS: District[] = [
  {
    id: "d1",
    name: "역삼1동",
    city: "서울특별시",
    district: "강남구",
    recommendedSectors: ["카페/디저트", "치킨/호프", "양식/한식"],
    tags: ["직장인 밀집", "주중 고매출", "높은 임대료", "치열한 경쟁"],
    rentLevel: "High",
    avgRent: 22,
    avgStartCost: 18000,
    mainClientAge: "30대",
    salesTrend: [
      { month: "1월", sales: 4200 },
      { month: "2월", sales: 4100 },
      { month: "3월", sales: 4600 },
      { month: "4월", sales: 4800 },
      { month: "5월", sales: 5200 },
      { month: "6월", sales: 5400 }
    ],
    ageDistribution: [
      { ageGroup: "20대 이하", percentage: 15 },
      { ageGroup: "30대", percentage: 45 },
      { ageGroup: "40대", percentage: 25 },
      { ageGroup: "50대", percentage: 10 },
      { ageGroup: "60대 이상", percentage: 5 }
    ],
    sectorSurvivals: [
      { sector: "카페/디저트", rate: 68, density: "High" },
      { sector: "치킨/호프", rate: 55, density: "High" },
      { sector: "분식/야식", rate: 60, density: "Medium" },
      { sector: "요리주점", rate: 72, density: "High" },
      { sector: "제과제빵", rate: 80, density: "Medium" }
    ],
    description: "테헤란로 중심의 대규모 오피스 밀집 지역입니다. 주중 직장인 유입이 압도적이며 단가가 높고 직장인 점심/회식 수요가 꾸준하나, 임대료와 권리금이 매우 높고 주말 매출 공동화 현상이 뚜렷하므로 철저한 주중 집중 운영 전략이 필요합니다.",
    franchiseRecommendations: ["f1", "f4", "f5"]
  },
  {
    id: "d2",
    name: "성수1가동",
    city: "서울특별시",
    district: "성동구",
    recommendedSectors: ["카페/디저트", "무인사진관", "양식/한식"],
    tags: ["MZ세대 핫플", "주말 고매출", "성장 상권", "브랜딩 필수"],
    rentLevel: "High",
    avgRent: 18,
    avgStartCost: 14000,
    mainClientAge: "20대",
    salesTrend: [
      { month: "1월", sales: 3100 },
      { month: "2월", sales: 3300 },
      { month: "3월", sales: 3900 },
      { month: "4월", sales: 4500 },
      { month: "5월", sales: 5100 },
      { month: "6월", sales: 5300 }
    ],
    ageDistribution: [
      { ageGroup: "20대 이하", percentage: 50 },
      { ageGroup: "30대", percentage: 30 },
      { ageGroup: "40대", percentage: 10 },
      { ageGroup: "50대", percentage: 7 },
      { ageGroup: "60대 이상", percentage: 3 }
    ],
    sectorSurvivals: [
      { sector: "카페/디저트", rate: 78, density: "High" },
      { sector: "치킨/호프", rate: 45, density: "Low" },
      { sector: "분식/야식", rate: 65, density: "Medium" },
      { sector: "무인사진관", rate: 82, density: "High" },
      { sector: "요리주점", rate: 70, density: "Medium" }
    ],
    description: "트렌디한 팝업스토어와 디자이너 샵, 카페거리가 융합된 문화 상권입니다. 20대 유동인구가 주말과 주중 저녁 시간에 대거 몰리며, 일반 요식업보다는 공간 브랜딩과 시각적 개성이 뚜렷한 리테일 및 컨셉 카페의 성공 확률이 현저히 높습니다.",
    franchiseRecommendations: ["f1", "f6"]
  },
  {
    id: "d3",
    name: "여의동",
    city: "서울특별시",
    district: "영등포구",
    recommendedSectors: ["양식/한식", "카페/디저트", "제과제빵"],
    tags: ["금융가", "높은 구매력", "주말 공동화 심각", "계절 요인 큼"],
    rentLevel: "High",
    avgRent: 20,
    avgStartCost: 16000,
    mainClientAge: "30대",
    salesTrend: [
      { month: "1월", sales: 3800 },
      { month: "2월", sales: 3700 },
      { month: "3월", sales: 4400 },
      { month: "4월", sales: 5800 }, // 벚꽃 시즌 특수
      { month: "5월", sales: 4900 },
      { month: "6월", sales: 4600 }
    ],
    ageDistribution: [
      { ageGroup: "20대 이하", percentage: 12 },
      { ageGroup: "30대", percentage: 42 },
      { ageGroup: "40대", percentage: 31 },
      { ageGroup: "50대", percentage: 12 },
      { ageGroup: "60대 이상", percentage: 3 }
    ],
    sectorSurvivals: [
      { sector: "카페/디저트", rate: 62, density: "High" },
      { sector: "치킨/호프", rate: 58, density: "Medium" },
      { sector: "분식/야식", rate: 50, density: "Low" },
      { sector: "제과제빵", rate: 75, density: "Medium" }
    ],
    description: "대한민국 대표 금융 허브입니다. 여의도 한강공원과 더현대서울 등 랜드마크 집객 효과로 주말 유입이 늘어났으나, 여전히 주말 오피스 골목은 휴점하는 매장이 많습니다. 고객층의 소득 수준과 테이블 단가가 높아 프리미엄 다이닝 업종이 강세입니다.",
    franchiseRecommendations: ["f5"]
  },
  {
    id: "d4",
    name: "상계2동",
    city: "서울특별시",
    district: "노원구",
    recommendedSectors: ["분식/야식", "치킨/호프", "제과제빵"],
    tags: ["주거지 배후", "안정적 매출", "학생 인구 많음", "배달 강세"],
    rentLevel: "Medium",
    avgRent: 11,
    avgStartCost: 8500,
    mainClientAge: "40대",
    salesTrend: [
      { month: "1월", sales: 2900 },
      { month: "2월", sales: 2800 },
      { month: "3월", sales: 2950 },
      { month: "4월", sales: 3000 },
      { month: "5월", sales: 3100 },
      { month: "6월", sales: 3050 }
    ],
    ageDistribution: [
      { ageGroup: "20대 이하", percentage: 22 },
      { ageGroup: "30대", percentage: 15 },
      { ageGroup: "40대", percentage: 28 },
      { ageGroup: "50대", percentage: 20 },
      { ageGroup: "60대 이상", percentage: 15 }
    ],
    sectorSurvivals: [
      { sector: "카페/디저트", rate: 70, density: "Medium" },
      { sector: "치킨/호프", rate: 75, density: "High" },
      { sector: "분식/야식", rate: 81, density: "Medium" },
      { sector: "제과제빵", rate: 88, density: "Medium" }
    ],
    description: "대규모 아파트 단지와 학원가가 밀집한 주거 중심형 상권입니다. 계절이나 경기 변화에 따른 매출 변동폭이 가장 적고 주 7일 안정적인 수요가 유지됩니다. 가성비 높은 가족 단위 요식업이나 분식, 배달 전문 야식 브랜드의 생존율이 매우 높은 것이 특징입니다.",
    franchiseRecommendations: ["f2", "f3", "f5"]
  },
  {
    id: "d5",
    name: "신촌동",
    city: "서울특별시",
    district: "서대문구",
    recommendedSectors: ["요리주점", "치킨/호프", "무인사진관"],
    tags: ["대학가 상권", "방학 비수기", "가성비 선호", "야간 상권 활성화"],
    rentLevel: "Medium",
    avgRent: 13,
    avgStartCost: 9500,
    mainClientAge: "20대",
    salesTrend: [
      { month: "1월", sales: 2100 }, // 방학 비수기
      { month: "2월", sales: 2200 },
      { month: "3월", sales: 3500 }, // 개학 특수
      { month: "4월", sales: 3300 },
      { month: "5월", sales: 3600 },
      { month: "6월", sales: 2900 }
    ],
    ageDistribution: [
      { ageGroup: "20대 이하", percentage: 65 },
      { ageGroup: "30대", percentage: 15 },
      { ageGroup: "40대", percentage: 8 },
      { ageGroup: "50대", percentage: 7 },
      { ageGroup: "60대 이상", percentage: 5 }
    ],
    sectorSurvivals: [
      { sector: "카페/디저트", rate: 64, density: "High" },
      { sector: "치킨/호프", rate: 60, density: "High" },
      { sector: "분식/야식", rate: 72, density: "Medium" },
      { sector: "요리주점", rate: 75, density: "High" },
      { sector: "무인사진관", rate: 78, density: "High" }
    ],
    description: "연세대, 이화여대, 서강대 등 명문 사학이 모인 연합 대학가 상권입니다. 방학 기간(1-2월, 7-8월)에는 일시적으로 매출 감소세가 두드러지나 개강 시기 주점 및 가성비 밥집의 폭발적인 성장이 일어납니다. 저렴한 객단가 설정과 감성 마케팅이 조화를 이루어야 생존합니다.",
    franchiseRecommendations: ["f2", "f4", "f6"]
  },
  {
    id: "d6",
    name: "한남동",
    city: "서울특별시",
    district: "용산구",
    recommendedSectors: ["양식/한식", "카페/디저트"],
    tags: ["럭셔리&트렌드", "높은 단가", "외국인 선호", "주말 집중"],
    rentLevel: "High",
    avgRent: 24,
    avgStartCost: 20000,
    mainClientAge: "20대",
    salesTrend: [
      { month: "1월", sales: 4500 },
      { month: "2월", sales: 4600 },
      { month: "3월", sales: 5100 },
      { month: "4월", sales: 5500 },
      { month: "5월", sales: 6200 },
      { month: "6월", sales: 6500 }
    ],
    ageDistribution: [
      { ageGroup: "20대 이하", percentage: 38 },
      { ageGroup: "30대", percentage: 35 },
      { ageGroup: "40대", percentage: 15 },
      { ageGroup: "50대", percentage: 8 },
      { ageGroup: "60대 이상", percentage: 4 }
    ],
    sectorSurvivals: [
      { sector: "카페/디저트", rate: 74, density: "High" },
      { sector: "요리주점", rate: 69, density: "Medium" },
      { sector: "분식/야식", rate: 45, density: "Low" }
    ],
    description: "고급 주거지와 유니크한 편집숍, 갤러리 등이 어우러진 고급 문화 상권입니다. 한남동 카페거리와 독서당로 중심의 미식 골목은 연예인, 인플루언서 및 고소득 젊은층이 즐겨 찾습니다. 권리금이 매우 높으며, 예술적 가치를 담은 기획력이 필수적입니다.",
    franchiseRecommendations: ["f5"]
  }
];

export const MOCK_RAG_ANSWERS: Record<string, string> = {
  "성수동": "성수동(성수1가동 기준)은 MZ세대 유입 비율이 50%에 달하는 젊고 활기찬 상권입니다. 카페/디저트와 무인사진관 분야의 생존율이 각각 78%, 82%로 서울 최고 수준입니다. 추천 프랜차이즈로는 포토이즘 박스, 메가엠지씨커피가 잘 매칭되며, 창업 자본금 약 1억 4천만 원대에서 개성이 강조된 매장 컨셉을 잡는 것이 필수적입니다.",
  "역삼동": "역삼1동은 직장인 밀집 상권으로 주중 고매출이 가능하지만 임대료 수준이 매우 높습니다. 30대 비중이 45%로 가장 높으며, 주점(역전할머니맥주)과 베이커리(파리바게뜨)가 안정적입니다. 단, 주말 공동화 현상을 대비해 주 5일 고밀도 영업 전략이 추천됩니다.",
  "예산": "자본금이 1억 원 이하인 소자본 창업인 경우, 서울 노원구 상계2동과 같은 안정적인 주거 배후 상권이 유리합니다. 상계2동은 평균 보증금 및 창업 비용이 8,500만 원 선으로 낮으며, 가족 및 학생 배후 수요가 든든하여 배달 전문 F&B 브랜드인 엽기떡볶이나 BHC 치킨 창업 시 위험률을 대폭 줄일 수 있습니다.",
  "치킨": "치킨 상권 분석 결과, 주거지 배후 상권인 상계2동에서 치킨/호프 업종 생존율이 75%로 가장 높게 나타납니다. 신촌동(대학가)과 역삼1동(오피스)은 생존율이 55~60% 선으로 경쟁 강도가 높으며 광고 홍보비 부담이 큽니다. 가맹 추천 브랜드는 BHC 치킨입니다.",
  "카페": "성수1가동과 한남동이 프리미엄/감성 카페 창업에 최고의 성향 부합도를 보입니다. 2030 유동 인구 비중이 70% 이상이며 디저트 및 공간 경험 소비 성향이 높기 때문입니다. 반면 고회전 가성비 테이크아웃 카페를 고려한다면 역삼1동 테헤란로 빌딩 숲 인근에 메가엠지씨커피 창업을 제안합니다.",
  "default": "문의하신 키워드에 근거한 상권 분석 결과, 현재 2030 유동 인구가 탄탄한 성수동1가(생존율 78%)와 직장인 수요가 강세인 역삼1동(평균월매출 5,400만원 선)이 대표 추천지로 꼽힙니다. 원하시는 예산 한도와 주요 창업 분야를 추가해 주시면 맞춤형 AI 리포트 설계가 가능합니다."
};

export function getRagResponse(query: string): string {
  const normalized = query.toLowerCase();
  for (const key of Object.keys(MOCK_RAG_ANSWERS)) {
    if (normalized.includes(key)) {
      return MOCK_RAG_ANSWERS[key];
    }
  }
  return MOCK_RAG_ANSWERS["default"];
}
