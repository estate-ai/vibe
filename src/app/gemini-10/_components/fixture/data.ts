export interface Franchise {
  name: string;
  category: string;
  minBudget: number; // in million KRW
  survivalRate: number; // percentage
  profitMargin: number; // percentage
}

export interface MonthlySales {
  month: string;
  sales: number; // in ten thousand KRW
}

export interface Demographic {
  ageGroup: string;
  ratio: number; // percentage
}

export interface FloatingPopulation {
  time: string;
  population: number;
}

export interface District {
  id: string;
  name: string;
  engName: string;
  description: string;
  survivalRate: number; // 5-year survival rate %
  competitionScore: number; // 1-10
  avgRent: number; // in thousand KRW per pyeong (3.3m2)
  avgTicket: number; // average spending per order in KRW
  recommendedCategories: string[];
  salesTrend: MonthlySales[];
  demographics: Demographic[];
  genderRatio: { male: number; female: number };
  floatingPopulation: FloatingPopulation[];
  franchises: Franchise[];
  coordinate: { x: number; y: number; radius: number };
}

export const districtsData: District[] = [
  {
    id: "mapo",
    name: "마포구 (홍대·합정)",
    engName: "Mapo-gu",
    description: "MZ세대와 트렌디한 청년층이 집중되는 서울 서부권 최대의 문화·상업 중심지입니다. 개성 넘치는 개인 카페와 인디 브랜드 매장, 퓨전 요리 전문점에 적합합니다. 주말 및 저녁 시간대에 유동인구가 집중되며 유행에 민감합니다.",
    survivalRate: 48.2,
    competitionScore: 8.5,
    avgRent: 150,
    avgTicket: 16500,
    recommendedCategories: ["카페·디저트", "퓨전 양식", "감성 주점"],
    coordinate: { x: 140, y: 190, radius: 35 },
    salesTrend: [
      { month: "7월", sales: 4200 },
      { month: "8월", sales: 4350 },
      { month: "9월", sales: 3900 },
      { month: "10월", sales: 4100 },
      { month: "11월", sales: 4250 },
      { month: "12월", sales: 4800 },
      { month: "1월", sales: 4150 },
      { month: "2월", sales: 3950 },
      { month: "3월", sales: 4400 },
      { month: "4월", sales: 4600 },
      { month: "5월", sales: 4850 },
      { month: "6월", sales: 4700 },
    ],
    demographics: [
      { ageGroup: "20대 이하", ratio: 38 },
      { ageGroup: "30대", ratio: 27 },
      { ageGroup: "40대", ratio: 18 },
      { ageGroup: "50대 이상", ratio: 17 },
    ],
    genderRatio: { male: 46, female: 54 },
    floatingPopulation: [
      { time: "08~11", population: 22000 },
      { time: "11~14", population: 45000 },
      { time: "14~17", population: 58000 },
      { time: "17~21", population: 92000 },
      { time: "21~24", population: 76000 },
    ],
    franchises: [
      { name: "투썸플레이스", category: "카페·디저트", minBudget: 230, survivalRate: 72.1, profitMargin: 18.5 },
      { name: "메가커피", category: "카페·디저트", minBudget: 85, survivalRate: 88.4, profitMargin: 22.1 },
      { name: "역전할머니맥주", category: "감성 주점", minBudget: 120, survivalRate: 81.2, profitMargin: 24.5 },
      { name: "마라탕 전문점 A", category: "퓨전 양식", minBudget: 95, survivalRate: 65.0, profitMargin: 20.2 },
    ]
  },
  {
    id: "gangnam",
    name: "강남구 (신사·역삼)",
    engName: "Gangnam-gu",
    description: "대한민국 최대 규모의 오피스 타운과 고소득 주거지역이 융합된 핵심 상권입니다. 높은 임대료와 강한 경쟁이 특징이나, 높은 객단가와 안정적인 주중 직장인 점심/저녁 수요 확보가 가능합니다. 고급 다이닝 및 프랜차이즈 커피 전문점에 적합합니다.",
    survivalRate: 56.8,
    competitionScore: 9.8,
    avgRent: 320,
    avgTicket: 24000,
    recommendedCategories: ["오피스 한식", "프리미엄 카페", "일식 다이닝"],
    coordinate: { x: 340, y: 320, radius: 38 },
    salesTrend: [
      { month: "7월", sales: 7800 },
      { month: "8월", sales: 7500 },
      { month: "9월", sales: 7100 },
      { month: "10월", sales: 7900 },
      { month: "11월", sales: 8200 },
      { month: "12월", sales: 9100 },
      { month: "1월", sales: 7600 },
      { month: "2월", sales: 7200 },
      { month: "3월", sales: 8100 },
      { month: "4월", sales: 8400 },
      { month: "5월", sales: 8600 },
      { month: "6월", sales: 8300 },
    ],
    demographics: [
      { ageGroup: "20대 이하", ratio: 18 },
      { ageGroup: "30대", ratio: 42 },
      { ageGroup: "40대", ratio: 25 },
      { ageGroup: "50대 이상", ratio: 15 },
    ],
    genderRatio: { male: 51, female: 49 },
    floatingPopulation: [
      { time: "08~11", population: 85000 },
      { time: "11~14", population: 120000 },
      { time: "14~17", population: 78000 },
      { time: "17~21", population: 98000 },
      { time: "21~24", population: 42000 },
    ],
    franchises: [
      { name: "스타벅스 (가맹제한)", category: "프리미엄 카페", minBudget: 500, survivalRate: 98.2, profitMargin: 15.0 },
      { name: "이디야커피", category: "프리미엄 카페", minBudget: 110, survivalRate: 79.5, profitMargin: 17.2 },
      { name: "본죽&비빔밥", category: "오피스 한식", minBudget: 95, survivalRate: 89.1, profitMargin: 21.0 },
      { name: "돈까스 전문 B", category: "일식 다이닝", minBudget: 140, survivalRate: 76.4, profitMargin: 19.8 },
    ]
  },
  {
    id: "seongdong",
    name: "성동구 (성수동)",
    engName: "Seongdong-gu",
    description: "과거 공장지대에서 현재 가장 핫한 문화 예술 및 팝업 스토어의 성지로 탈바꿈한 상권입니다. 젊은 힙스터 및 직장인 IT 밸리 수요가 합쳐져 트렌디한 시그니처 베이커리, 디저트 샵, 쇼룸 형태의 요식업 창업에 매우 유리합니다.",
    survivalRate: 51.5,
    competitionScore: 7.9,
    avgRent: 220,
    avgTicket: 19000,
    recommendedCategories: ["카페·디저트", "베이커리", "이탈리안"],
    coordinate: { x: 360, y: 180, radius: 36 },
    salesTrend: [
      { month: "7월", sales: 5200 },
      { month: "8월", sales: 5400 },
      { month: "9월", sales: 4950 },
      { month: "10월", sales: 5600 },
      { month: "11월", sales: 5800 },
      { month: "12월", sales: 6400 },
      { month: "1월", sales: 5300 },
      { month: "2월", sales: 5100 },
      { month: "3월", sales: 6000 },
      { month: "4월", sales: 6300 },
      { month: "5월", sales: 6800 },
      { month: "6월", sales: 6600 },
    ],
    demographics: [
      { ageGroup: "20대 이하", ratio: 32 },
      { ageGroup: "30대", ratio: 38 },
      { ageGroup: "40대", ratio: 18 },
      { ageGroup: "50대 이상", ratio: 12 },
    ],
    genderRatio: { male: 42, female: 58 },
    floatingPopulation: [
      { time: "08~11", population: 38000 },
      { time: "11~14", population: 64000 },
      { time: "14~17", population: 59000 },
      { time: "17~21", population: 78000 },
      { time: "21~24", population: 39000 },
    ],
    franchises: [
      { name: "아티제", category: "베이커리", minBudget: 280, survivalRate: 84.6, profitMargin: 16.4 },
      { name: "빽다방", category: "카페·디저트", minBudget: 80, survivalRate: 91.0, profitMargin: 23.5 },
      { name: "홍콩반점", category: "이탈리안", minBudget: 130, survivalRate: 83.2, profitMargin: 20.1 },
    ]
  },
  {
    id: "gwanak",
    name: "관악구 (대학동·신림)",
    engName: "Gwanak-gu",
    description: "서울 내 1인 가구 비율이 가장 높은 지역으로, 가성비 위주의 요식업과 배달 전문 창업의 메카입니다. 임대료가 서울 평균 대비 매우 저렴하고, 불황 속에서도 꾸준한 자취생/학생 배달 수요가 존재합니다. 가성비 분식 및 치킨·피자 배달점에 제격입니다.",
    survivalRate: 42.1,
    competitionScore: 6.2,
    avgRent: 90,
    avgTicket: 12500,
    recommendedCategories: ["치킨·피자", "분식·간편식", "도시락·배달"],
    coordinate: { x: 180, y: 360, radius: 37 },
    salesTrend: [
      { month: "7월", sales: 2900 },
      { month: "8월", sales: 3000 },
      { month: "9월", sales: 2850 },
      { month: "10월", sales: 2950 },
      { month: "11월", sales: 3100 },
      { month: "12월", sales: 3300 },
      { month: "1월", sales: 3050 },
      { month: "2월", sales: 2900 },
      { month: "3월", sales: 3200 },
      { month: "4월", sales: 3250 },
      { month: "5월", sales: 3350 },
      { month: "6월", sales: 3150 },
    ],
    demographics: [
      { ageGroup: "20대 이하", ratio: 45 },
      { ageGroup: "30대", ratio: 29 },
      { ageGroup: "40대", ratio: 13 },
      { ageGroup: "50대 이상", ratio: 13 },
    ],
    genderRatio: { male: 53, female: 47 },
    floatingPopulation: [
      { time: "08~11", population: 18000 },
      { time: "11~14", population: 24000 },
      { time: "14~17", population: 26000 },
      { time: "17~21", population: 49000 },
      { time: "21~24", population: 61000 },
    ],
    franchises: [
      { name: "BHC치킨", category: "치킨·피자", minBudget: 90, survivalRate: 85.5, profitMargin: 21.3 },
      { name: "엽기떡볶이", category: "분식·간편식", minBudget: 110, survivalRate: 92.4, profitMargin: 23.0 },
      { name: "한솥도시락", category: "도시락·배달", minBudget: 75, survivalRate: 89.9, profitMargin: 25.4 },
    ]
  },
  {
    id: "jongno",
    name: "종로구 (인사동·혜화)",
    engName: "Jongno-gu",
    description: "전통 문화와 대학가(대학로) 문화가 결합된 역사 깊은 상권입니다. 중장년층과 외국인 관광객, 그리고 소극장 문화를 즐기는 20대의 방문 비중이 높습니다. 안정성이 뛰어나며, 한식 전문점 및 전통 찻집, 브런치 카페 창업이 활성화되어 있습니다.",
    survivalRate: 61.2,
    competitionScore: 7.0,
    avgRent: 180,
    avgTicket: 18500,
    recommendedCategories: ["정갈한 한식", "브런치 카페", "일반 전통음식"],
    coordinate: { x: 260, y: 120, radius: 35 },
    salesTrend: [
      { month: "7월", sales: 4800 },
      { month: "8월", sales: 4900 },
      { month: "9월", sales: 4650 },
      { month: "10월", sales: 5200 },
      { month: "11월", sales: 4800 },
      { month: "12월", sales: 5300 },
      { month: "1월", sales: 4500 },
      { month: "2월", sales: 4400 },
      { month: "3월", sales: 5100 },
      { month: "4월", sales: 5400 },
      { month: "5월", sales: 5900 },
      { month: "6월", sales: 5300 },
    ],
    demographics: [
      { ageGroup: "20대 이하", ratio: 24 },
      { ageGroup: "30대", ratio: 21 },
      { ageGroup: "40대", ratio: 27 },
      { ageGroup: "50대 이상", ratio: 28 },
    ],
    genderRatio: { male: 45, female: 55 },
    floatingPopulation: [
      { time: "08~11", population: 28000 },
      { time: "11~14", population: 56000 },
      { time: "14~17", population: 48000 },
      { time: "17~21", population: 52000 },
      { time: "21~24", population: 27000 },
    ],
    franchises: [
      { name: "채선당", category: "정갈한 한식", minBudget: 180, survivalRate: 82.3, profitMargin: 19.5 },
      { name: "파리바게뜨", category: "브런치 카페", minBudget: 320, survivalRate: 93.5, profitMargin: 16.0 },
    ]
  },
  {
    id: "yeongdeungpo",
    name: "영등포구 (여의도)",
    engName: "Yeongdeungpo-gu",
    description: "여의도 금융가와 오피스 빌딩이 포진한 최고 밀도의 주중 상권입니다. 주중(월~금) 점심 및 저녁 회식 수요가 압도적인 매출을 발생시키나, 주말 매출 하락폭이 큽니다. 비즈니스 미팅이 잦은 고급 중식/일식 및 직장인 해장 한식에 최적입니다.",
    survivalRate: 58.4,
    competitionScore: 9.0,
    avgRent: 280,
    avgTicket: 22000,
    recommendedCategories: ["오피스 한식", "고급 일식·중식", "디저트 카페"],
    coordinate: { x: 190, y: 270, radius: 38 },
    salesTrend: [
      { month: "7월", sales: 6500 },
      { month: "8월", sales: 6100 },
      { month: "9월", sales: 6200 },
      { month: "10월", sales: 6800 },
      { month: "11월", sales: 7100 },
      { month: "12월", sales: 8500 },
      { month: "1월", sales: 6400 },
      { month: "2월", sales: 6000 },
      { month: "3월", sales: 7200 },
      { month: "4월", sales: 7400 },
      { month: "5월", sales: 7600 },
      { month: "6월", sales: 7300 },
    ],
    demographics: [
      { ageGroup: "20대 이하", ratio: 15 },
      { ageGroup: "30대", ratio: 45 },
      { ageGroup: "40대", ratio: 28 },
      { ageGroup: "50대 이상", ratio: 12 },
    ],
    genderRatio: { male: 54, female: 46 },
    floatingPopulation: [
      { time: "08~11", population: 92000 },
      { time: "11~14", population: 115000 },
      { time: "14~17", population: 64000 },
      { time: "17~21", population: 88000 },
      { time: "21~24", population: 22000 },
    ],
    franchises: [
      { name: "하남돼지집", category: "오피스 한식", minBudget: 160, survivalRate: 85.0, profitMargin: 20.8 },
      { name: "백소정", category: "고급 일식·중식", minBudget: 125, survivalRate: 87.2, profitMargin: 22.0 },
      { name: "공차", category: "디저트 카페", minBudget: 115, survivalRate: 80.4, profitMargin: 18.2 },
    ]
  }
];

export interface OnboardingQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    points: {
      delivery: number;
      trendy: number;
      stable: number;
      auto: number;
    };
  }[];
}

export interface UserTower {
  id: string;
  title: string;
  description: string;
  badgeColor: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  recommendedSectors: string[];
  recommendedBudgetRange: string;
  keyWords: string[];
}

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: 1,
    question: "창업을 결심한 가장 큰 이유는 무엇인가요?",
    options: [
      {
        text: "적은 자본으로 집에서 가깝거나 배달 전문으로 작게 시작하고 싶어서",
        points: { delivery: 3, trendy: 0, stable: 0, auto: 0 }
      },
      {
        text: "SNS에서 화제되는 이색적인 F&B 브랜드를 직접 운영해보고 싶어서",
        points: { delivery: 0, trendy: 3, stable: 1, auto: 0 }
      },
      {
        text: "은퇴 자금 등으로 확실하고 오랫동안 유지되는 사업을 일구고 싶어서",
        points: { delivery: 0, trendy: 0, stable: 3, auto: 1 }
      },
      {
        text: "직장을 다니며 부업 형태로(오토 매장) 추가 소득을 얻고 싶어서",
        points: { delivery: 1, trendy: 0, stable: 0, auto: 3 }
      }
    ]
  },
  {
    id: 2,
    question: "매장을 운영하면서 가장 직면하기 싫은 상황은?",
    options: [
      {
        text: "매달 나가는 너무 높은 상가 임대료와 높은 보증금 부담",
        points: { delivery: 2, trendy: 0, stable: 0, auto: 2 }
      },
      {
        text: "트렌드가 금방 식어서 인테리어 재공사를 하거나 메뉴를 계속 바꿔야 하는 상황",
        points: { delivery: 1, trendy: -1, stable: 3, auto: 1 }
      },
      {
        text: "인력 관리 스트레스(직원의 갑작스러운 결근이나 잦은 이탈)",
        points: { delivery: 2, trendy: 1, stable: 0, auto: 3 }
      },
      {
        text: "하루 온종일 매장에 묶여서 나만의 여가 시간이 단 1시간도 없는 생활",
        points: { delivery: 1, trendy: 2, stable: -1, auto: 3 }
      }
    ]
  },
  {
    id: 3,
    question: "원하시는 인테리어 및 매장 규모는?",
    options: [
      {
        text: "인테리어는 주방만 갖춰지면 OK! 10평 미만의 초소형 배달 전문 매장",
        points: { delivery: 4, trendy: 0, stable: -1, auto: 1 }
      },
      {
        text: "힙하고 사진이 잘 찍히는 유니크한 소규모 감성 매장 (15평 안팎)",
        points: { delivery: 0, trendy: 4, stable: 0, auto: 0 }
      },
      {
        text: "넓은 홀과 주차 공간을 갖추어 손님들이 오래 머무는 40평 이상의 대형 매장",
        points: { delivery: -2, trendy: 1, stable: 4, auto: 1 }
      },
      {
        text: "풀 오토 시스템으로 무인 키오스크와 스마트 가전으로 채워진 표준 매장",
        points: { delivery: 1, trendy: 0, stable: 1, auto: 4 }
      }
    ]
  },
  {
    id: 4,
    question: "준비할 수 있는 실질적인 예산(보증금+권리금+설비 포함) 규모는?",
    options: [
      {
        text: "5천만원 미만 (가벼운 소규모 배달/테이크아웃 창업)",
        points: { delivery: 4, trendy: 1, stable: -3, auto: 1 }
      },
      {
        text: "5천만원 ~ 1억 5천만원 (평범한 골목 상권 수준)",
        points: { delivery: 2, trendy: 3, stable: 1, auto: 2 }
      },
      {
        text: "1억 5천만원 ~ 3억원 (유명 브랜드 프랜차이즈 가맹점)",
        points: { delivery: -1, trendy: 2, stable: 4, auto: 3 }
      },
      {
        text: "3억원 이상 (핵심 메인대로변 대형 평수 매장)",
        points: { delivery: -3, trendy: 1, stable: 5, auto: 2 }
      }
    ]
  },
  {
    id: 5,
    question: "타겟하고 싶으신 핵심 고객층은?",
    options: [
      {
        text: "자취지역 및 1인 가구 간편 배달 소비층",
        points: { delivery: 3, trendy: 0, stable: 1, auto: 1 }
      },
      {
        text: "트렌디하고 사진 찍는 것을 즐기는 1030 청년층",
        points: { delivery: 0, trendy: 4, stable: 1, auto: 0 }
      },
      {
        text: "가족 모임이나 여유를 누리는 중장년 및 단체층",
        points: { delivery: -1, trendy: 0, stable: 3, auto: 1 }
      },
      {
        text: "오피스 상권 주변의 고정 화이트칼라 직장인층",
        points: { delivery: 1, trendy: 1, stable: 2, auto: 3 }
      }
    ]
  }
];

export const userTowers: Record<string, UserTower> = {
  delivery: {
    id: "delivery",
    title: "소자본 배달선호형 창업가",
    description: "고정 비용인 보증금과 월 임대료 리스크를 최소화하고, 배달 및 테이크아웃 전용 주방을 갖춰 효율적으로 운영되는 1인 가구 맞춤형 창업 유형입니다.",
    badgeColor: "bg-zinc-100 text-zinc-900 border border-zinc-950",
    bgColor: "bg-white",
    borderColor: "border-zinc-950",
    textColor: "text-zinc-950",
    recommendedSectors: ["치킨·피자", "분식·간편식", "도시락·배달"],
    recommendedBudgetRange: "5천만원 ~ 9천만원",
    keyWords: ["가성비 지향", "배달 특화", "소규모 주방", "고정비 최소화"]
  },
  trendy: {
    id: "trendy",
    title: "MZ 타겟 트렌디형 창업가",
    description: "감성적인 가치와 비주얼 중심의 시그니처 메뉴, 포토존을 내세워 유니크한 소셜 트렌드를 이끄는 라이프스타일 지향적 창업 유형입니다.",
    badgeColor: "bg-blue-600 text-white border border-blue-600",
    bgColor: "bg-white",
    borderColor: "border-blue-600",
    textColor: "text-blue-600",
    recommendedSectors: ["카페·디저트", "퓨전 양식", "감성 주점"],
    recommendedBudgetRange: "1억 ~ 1억 8천만원",
    keyWords: ["SNS 바이럴", "독특한 테마", "2030 집중 타겟", "높은 객단가"]
  },
  stable: {
    id: "stable",
    title: "안정추구 대형 매장형 창업가",
    description: "가시성 높은 확실한 대로변 입지에서 안정적으로 시작하여 넓고 쾌적한 홀 테이블, 주차 인프라를 바탕으로 단체 및 중장년 고객의 장기적인 신뢰를 구축합니다.",
    badgeColor: "bg-zinc-950 text-white border border-zinc-950",
    bgColor: "bg-white",
    borderColor: "border-zinc-950",
    textColor: "text-zinc-950",
    recommendedSectors: ["정갈한 한식", "베이커리", "일반 전통음식"],
    recommendedBudgetRange: "2억 5천만원 이상",
    keyWords: ["대형 규모", "주차 공간 필축", "풍부한 유입", "높은 생존성"]
  },
  auto: {
    id: "auto",
    title: "오토 운영 직장인형 창업가",
    description: "본업의 시간 집중을 위해 키오스크, 스마트 무인 시스템 및 정립된 본사 매뉴얼을 도입하여 직접 상주하지 않고 파트타임 매니저 위주로 가동되는 복수 창업 유형입니다.",
    badgeColor: "bg-zinc-100 text-zinc-800 border border-zinc-300",
    bgColor: "bg-zinc-50",
    borderColor: "border-zinc-300",
    textColor: "text-zinc-800",
    recommendedSectors: ["디저트 카페", "오피스 한식", "분식·간편식"],
    recommendedBudgetRange: "1억 2천만원 ~ 2억원",
    keyWords: ["무인 키오스크", "자동화 운영", "체계적 가맹점", "사이드 소득"]
  }
};

export function determineUserTower(scores: { delivery: number; trendy: number; stable: number; auto: number }): UserTower {
  let highestKey = "delivery";
  let maxVal = -Infinity;

  (Object.keys(userTowers)).forEach((key) => {
    const val = scores[key as keyof typeof scores];
    if (val !== undefined && val > maxVal) {
      maxVal = val;
      highestKey = key;
    }
  });

  return userTowers[highestKey] || userTowers["delivery"];
}

export interface SavedReport {
  id: string;
  districtId: string;
  districtName: string;
  userType: string;
  title: string;
  date: string;
  summary: string;
  sector: string;
  targetBudget: string;
  chatHistory?: { role: "user" | "assistant"; content: string }[];
}

export const initialSavedReports: SavedReport[] = [
  {
    id: "rep-001",
    districtId: "mapo",
    districtName: "마포구 (홍대·합정)",
    userType: "MZ 타겟 트렌디형",
    title: "상수역 인근 디저트 전문점 크레이프 샵 상권 분석 및 경쟁력 보고서",
    date: "2026-06-12",
    summary: "홍대 상수 상권은 20대 유동 비율이 38%로 매우 높으며 주말 및 야간 집중성이 두드러집니다. 경쟁사 대비 인스타그램 공유성이 뛰어난 특화 디저트로 승부한다면 충분한 마진율을 올릴 수 있으며 손익분기 도달은 약 9개월 전후로 예상됩니다.",
    sector: "카페·디저트",
    targetBudget: "1억 3천만원",
    chatHistory: [
      { role: "user", content: "홍대 상수역 골목에서 1억 초반으로 디저트 전문점 창업하면 어떨까?" },
      { role: "assistant", content: "홍대/합정 상권은 임대료(평당 15만원선)가 상대적으로 높은 편이지만, 20대 이하 연령층 수요가 매우 강해 바이럴을 쉽게 일으킬 수 있습니다. 직각 모서리의 극미니멀 인테리어와 강렬한 시그니처 1개 아이템에 예산을 집중하는 것을 권장합니다." }
    ]
  },
  {
    id: "rep-002",
    districtId: "gwanak",
    districtName: "관악구 (대학동·신림)",
    userType: "소자본 배달선호형",
    title: "신림동 고시촌 인근 야간 전용 배달 닭발 전문점 창업 타당성 분석서",
    date: "2026-06-14",
    summary: "1인 가구 점유율 60%를 초과하는 관악구 특성에 근거하여 보증금 2천만 원 이하의 이면 도로 상가를 임차한 배달 전용 매장입니다. 고정 운영비가 낮고 배달 수요 피크가 21시~02시에 분포하여 소자본 창업에 매우 적격합니다.",
    sector: "치킨·피자",
    targetBudget: "6천만원",
    chatHistory: [
      { role: "user", content: "예산이 6천만원인데, 고정비를 줄이면서 배달 중심 닭발집 할 곳이 있을까?" },
      { role: "assistant", content: "관악구 신림/대학동은 월 임대료가 매우 저렴하며(평당 9만원선), 배달 앱 노출 효율이 높은 지역입니다. 메인 상가가 아닌 한 층 올라가거나 골목 안의 실용성 있는 주방 중심 매장을 잡으면 6천만원 선에서 훌륭하게 시작할 수 있습니다." }
    ]
  }
];
