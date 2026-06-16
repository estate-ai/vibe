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
  population: number; // index score or raw count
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
  coordinate: { x: number; y: number; radius: number }; // for interactive SVG map rendering
}

export const districtsData: District[] = [
  {
    id: "mapo",
    name: "마포구 (홍대·합정)",
    engName: "Mapo-gu",
    description: "MZ세대와 트렌디한 청년층이 집중되는 서울 서부권 최대의 문화·상업 중심지입니다. 개성 넘치는 개인 카페와 인디 브랜드 매장, 퓨전 요리 전문점에 적합합니다. 주말 및 저녁 시간대에 유동인구가 집중되며 유행에 민감합니다.",
    survivalRate: 48.2,
    competitionScore: 8.5,
    avgRent: 150, // 15만원
    avgTicket: 16500,
    recommendedCategories: ["카페·디저트", "퓨전 양식", "감성 주점"],
    coordinate: { x: 140, y: 190, radius: 45 },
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
      { time: "아침 (08~11)", population: 22000 },
      { time: "점심 (11~14)", population: 45000 },
      { time: "오후 (14~17)", population: 58000 },
      { time: "저녁 (17~21)", population: 92000 },
      { time: "야간 (21~24)", population: 76000 },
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
    avgRent: 320, // 32만원
    avgTicket: 24000,
    recommendedCategories: ["오피스 한식", "프리미엄 카페", "일식 다이닝"],
    coordinate: { x: 340, y: 320, radius: 50 },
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
      { time: "아침 (08~11)", population: 85000 },
      { time: "점심 (11~14)", population: 120000 },
      { time: "오후 (14~17)", population: 78000 },
      { time: "저녁 (17~21)", population: 98000 },
      { time: "야간 (21~24)", population: 42000 },
    ],
    franchises: [
      { name: "스타벅스 (가맹불가/참고용)", category: "프리미엄 카페", minBudget: 500, survivalRate: 98.2, profitMargin: 15.0 },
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
    avgRent: 220, // 22만원
    avgTicket: 19000,
    recommendedCategories: ["카페·디저트", "베이커리", "이탈리안"],
    coordinate: { x: 360, y: 180, radius: 42 },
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
      { time: "아침 (08~11)", population: 38000 },
      { time: "점심 (11~14)", population: 64000 },
      { time: "오후 (14~17)", population: 59000 },
      { time: "저녁 (17~21)", population: 78000 },
      { time: "야간 (21~24)", population: 39000 },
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
    avgRent: 90, // 9만원
    avgTicket: 12500,
    recommendedCategories: ["치킨·피자", "분식·간편식", "도시락·배달"],
    coordinate: { x: 180, y: 360, radius: 45 },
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
      { time: "아침 (08~11)", population: 18000 },
      { time: "점심 (11~14)", population: 24000 },
      { time: "오후 (14~17)", population: 26000 },
      { time: "저녁 (17~21)", population: 49000 },
      { time: "야간 (21~24)", population: 61000 },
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
    avgRent: 180, // 18만원
    avgTicket: 18500,
    recommendedCategories: ["정갈한 한식", "브런치 카페", "일반 전통음식"],
    coordinate: { x: 260, y: 120, radius: 40 },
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
      { time: "아침 (08~11)", population: 28000 },
      { time: "점심 (11~14)", population: 56000 },
      { time: "오후 (14~17)", population: 48000 },
      { time: "저녁 (17~21)", population: 52000 },
      { time: "야간 (21~24)", population: 27000 },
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
    avgRent: 280, // 28만원
    avgTicket: 22000,
    recommendedCategories: ["오피스 한식", "고급 일식·중식", "디저트 카페"],
    coordinate: { x: 190, y: 270, radius: 43 },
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
      { time: "아침 (08~11)", population: 92000 },
      { time: "점심 (11~14)", population: 115000 },
      { time: "오후 (14~17)", population: 64000 },
      { time: "저녁 (17~21)", population: 88000 },
      { time: "야간 (21~24)", population: 22000 },
    ],
    franchises: [
      { name: "하남돼지집", category: "오피스 한식", minBudget: 160, survivalRate: 85.0, profitMargin: 20.8 },
      { name: "백소정", category: "고급 일식·중식", minBudget: 125, survivalRate: 87.2, profitMargin: 22.0 },
      { name: "공차", category: "디저트 카페", minBudget: 115, survivalRate: 80.4, profitMargin: 18.2 },
    ]
  }
];
