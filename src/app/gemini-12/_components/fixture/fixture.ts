export interface District {
  id: string;
  name: string;
  engName: string;
  revenue: number; // in ten thousand KRW (만 원)
  rent: number; // average monthly rent (만 원 per pyung)
  footTraffic: number; // daily average foot traffic
  saturationIndex: 'High' | 'Medium' | 'Low';
  competitionLevel: number; // 1 to 5 scale
  mainDemographic: string;
  description: string;
  svgPath: string; // for mock interactive SVG map layout
  recommendedSectors: string[];
}

export interface Franchise {
  id: string;
  name: string;
  sector: string;
  initialCost: number; // ten thousand KRW
  avgMonthlyRevenue: number; // ten thousand KRW
  royaltyRate: string;
  description: string;
}

export interface SurveyQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    tag: string; // User profile keyword mapping
    description: string;
  }[];
}

export interface SavedReport {
  id: string;
  title: string;
  date: string;
  districtName: string;
  sectorName: string;
  budget: number;
  suitabilityScore: number;
  agentSummary: string;
}

export const DISTRICTS: District[] = [
  {
    id: "seongsu",
    name: "성수동",
    engName: "Seongsu-dong",
    revenue: 4200,
    rent: 28,
    footTraffic: 68000,
    saturationIndex: "High",
    competitionLevel: 4.5,
    mainDemographic: "20-30대 직장인 및 힙스터",
    description: "트렌디한 카페와 팝업 스토어가 밀집해 젊은 층 집객이 매우 강하지만, 임대료가 가파르게 상승하는 지역입니다.",
    svgPath: "M 50 50 L 150 50 L 150 150 L 50 150 Z",
    recommendedSectors: ["카페", "일식", "수제버거"]
  },
  {
    id: "hongdae",
    name: "서교동 (홍대)",
    engName: "Seogyo-dong",
    revenue: 3800,
    rent: 22,
    footTraffic: 95000,
    saturationIndex: "High",
    competitionLevel: 4.8,
    mainDemographic: "10-20대 학생 및 외국인 관광객",
    description: "야간 및 주말 유동인구가 집중되는 서울 서부권 최대 상권으로, 트렌드 변화가 매우 빠른 편입니다.",
    svgPath: "M 150 50 L 250 50 L 250 150 L 150 150 Z",
    recommendedSectors: ["치킨/맥주", "보드게임카페", "의류/잡화"]
  },
  {
    id: "yeouido",
    name: "여의도동",
    engName: "Yeouido-dong",
    revenue: 5500,
    rent: 35,
    footTraffic: 82000,
    saturationIndex: "Medium",
    competitionLevel: 3.8,
    mainDemographic: "30-40대 고소득 직장인",
    description: "평일 점심 및 저녁 직장인 회식 수요가 극대화되는 오피스 상권이며 주말 공동화 현상이 뚜렷합니다.",
    svgPath: "M 50 150 L 150 150 L 150 250 L 50 250 Z",
    recommendedSectors: ["한식/고깃집", "샐러드/브런치", "커피전문점"]
  },
  {
    id: "gangnam",
    name: "역삼동 (강남역)",
    engName: "Yeoksam-dong",
    revenue: 6200,
    rent: 42,
    footTraffic: 120000,
    saturationIndex: "High",
    competitionLevel: 5.0,
    mainDemographic: "20-40대 직장인 및 학원가 수강생",
    description: "풍부한 유동인구와 높은 구매력을 갖춘 대한민국 최대 상권으로 높은 초기 자본금과 경쟁 압박이 존재합니다.",
    svgPath: "M 150 150 L 250 150 L 250 250 L 150 250 Z",
    recommendedSectors: ["일식/이자카야", "중식/마라탕", "스터디카페"]
  },
  {
    id: "guro",
    name: "구로디지털단지",
    engName: "Guro-dong",
    revenue: 3300,
    rent: 18,
    footTraffic: 72000,
    saturationIndex: "Medium",
    competitionLevel: 3.5,
    mainDemographic: "20-30대 IT 벤처 직장인",
    description: "실속형 가성비 외식 수요가 풍부하고, 중소규모 배달과 퇴근길 한잔을 타겟으로 하기 최적의 입지입니다.",
    svgPath: "M 50 250 L 150 250 L 150 350 L 50 350 Z",
    recommendedSectors: ["치킨/피자", "가성비 커피", "배달 전문 전문식당"]
  },
  {
    id: "itaewon",
    name: "이태원동",
    engName: "Itaewon-dong",
    revenue: 2900,
    rent: 20,
    footTraffic: 43000,
    saturationIndex: "Low",
    competitionLevel: 3.2,
    mainDemographic: "20-30대 이색 다국적 소비자",
    description: "다양한 문화와 개성 넘치는 매장이 많은 상권으로, 주말 야간 주류 매출이 전체의 큰 비중을 차지합니다.",
    svgPath: "M 150 250 L 250 250 L 250 350 L 150 350 Z",
    recommendedSectors: ["펍/바", "이국적 아시안푸드", "와인바"]
  }
];

export const FRANCHISES: Franchise[] = [
  {
    id: "mega-coffee",
    name: "메가MGC커피",
    sector: "카페",
    initialCost: 7500,
    avgMonthlyRevenue: 3200,
    royaltyRate: "월 15만 원",
    description: "압도적인 브랜드 인지도와 테이크아웃 회전율을 자랑하는 대표 저가 커피 프랜차이즈."
  },
  {
    id: "paiks-coffee",
    name: "빽다방",
    sector: "카페",
    initialCost: 8200,
    avgMonthlyRevenue: 2900,
    royaltyRate: "3.3%",
    description: "백종원 대표의 탄탄한 대중성과 레시피 안정성 기반의 가성비 식음료 강자."
  },
  {
    id: "kyochon",
    name: "교촌치킨",
    sector: "치킨/맥주",
    initialCost: 12000,
    avgMonthlyRevenue: 4800,
    royaltyRate: "3.0%",
    description: "높은 충성 고객층을 보유한 프리미엄 치킨 브랜드. 확실한 객단가가 보장됩니다."
  },
  {
    id: "bbq",
    name: "BBQ 치킨",
    sector: "치킨/맥주",
    initialCost: 11500,
    avgMonthlyRevenue: 4500,
    royaltyRate: "월 80만 원",
    description: "황금올리브의 강력한 시그니처와 넓은 배달 상권을 확보할 수 있는 브랜드."
  },
  {
    id: "hongkong-banjum",
    name: "홍콩반점 0410",
    sector: "중식/마라탕",
    initialCost: 14000,
    avgMonthlyRevenue: 5200,
    royaltyRate: "3.3%",
    description: "대중적인 짜장, 짬뽕, 탕수육 단일 메뉴 집중으로 주방 난이도를 대폭 낮춘 중식 프랜차이즈."
  },
  {
    id: "salad-days",
    name: "샐러디 (Salady)",
    sector: "샐러드/브런치",
    initialCost: 6800,
    avgMonthlyRevenue: 2500,
    royaltyRate: "4.0%",
    description: "건강식/다이어트 열풍으로 오피스 타운 2030 직장인 여성층에게 압도적인 선호도를 가지는 브랜드."
  },
  {
    id: "study-tok",
    name: "작심 스터디카페",
    sector: "스터디카페",
    initialCost: 18000,
    avgMonthlyRevenue: 1500,
    royaltyRate: "월 30만 원",
    description: "인건비 부담이 적은 무인 자동화 창업의 대표 주자. 높은 인테리어 초기 투자가 필요합니다."
  }
];

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 1,
    question: "창업을 할 때 가장 크게 피하고 싶거나 두려운 상황은 무엇인가요?",
    options: [
      { text: "높은 임대료와 고정비 지출로 매달 적자가 나는 상황", tag: "소자본/가성비 지향", description: "초기 비용과 고정비를 극한으로 아끼고 가성비를 우선시합니다." },
      { text: "수많은 진상 고객들을 직접 응대하며 정신적 스트레스를 받는 상황", tag: "비대면/무인 지향", description: "무인 점포나 키오스크, 배달 위주의 운영 방식을 선호합니다." },
      { text: "상권 변화나 트렌드가 너무 빨리 바뀌어서 금방 망하는 상황", tag: "안정성/중장기 지향", description: "반짝 유행보다는 꾸준한 오피스 상권이나 검증된 전통 브랜드를 원합니다." }
    ]
  },
  {
    id: 2,
    question: "원하시는 일과 삶의 균형(워라밸) 및 하루 근무 스타일은?",
    options: [
      { text: "바짝 일해서 고수익을 올릴 수 있다면 주말 야간 근무도 감수 가능", tag: "고수익/주말야간 타겟", description: "유동인구가 폭발하는 핫플레이스나 주류 판매업을 추천합니다." },
      { text: "평일 점심이나 한낮에 집중해서 일하고 저녁과 주말은 편히 쉬고 싶음", tag: "오피스/라이트 창업", description: "주말에는 직장인이 빠져나가는 오피스 상권의 브런치나 카페를 권장합니다." },
      { text: "시스템 구축 후 가끔 들러서 정산과 위생 점검만 하는 세미 오토 형태", tag: "오토/패시브 인컴", description: "스터디카페나 무인 편의점 등 오토 관리가 쉬운 업종을 선호합니다." }
    ]
  },
  {
    id: 3,
    question: "창업에 활용할 수 있는 가용 자본금(보증금 포함)은 어느 수준인가요?",
    options: [
      { text: "5천만 원 미만 (소자본 무점포 또는 초소형 배달전문)", tag: "초소자본", description: "임대료가 저렴하고 배달 반경이 넓은 입지가 적합합니다." },
      { text: "5천만 원 이상 ~ 1억 5천만 원 미만 (프랜차이즈 가맹점급)", tag: "중간자본", description: "주요 역세권 이면도로의 표준 매장 창업이 가능합니다." },
      { text: "1억 5천만 원 이상 (확실한 대로변 A급 상권 입점 가능)", tag: "고자본", description: "강남역, 여의도 등 핵심 업무 지구 메인 로드에 안정적으로 진입합니다." }
    ]
  }
];

export const SAVED_REPORTS: SavedReport[] = [
  {
    id: "rep-001",
    title: "성수동 카페거리 상권 정밀 분석 보고서",
    date: "2026-06-15",
    districtName: "성수동",
    sectorName: "카페",
    budget: 9500,
    suitabilityScore: 88,
    agentSummary: "성수동은 풍부한 2030 유동인구로 카페 창업 시 높은 매출을 기대할 수 있으나 임대료 상승률이 가파릅니다. 권리금이 다소 비싸더라도 이면도로 골목길의 감성 카페 컨셉을 추천합니다."
  },
  {
    id: "rep-002",
    title: "여의도 오피스가 가성비 커피창업 타당성 조사",
    date: "2026-06-12",
    districtName: "여의도동",
    sectorName: "카페",
    budget: 7000,
    suitabilityScore: 72,
    agentSummary: "여의도동은 평일 매출이 극도로 집중되는 전형적인 오피스 상권입니다. 주말 매출 공백을 극복하기 위해 평일 모닝 세트 및 테이크아웃 물량 위주 회전율 극대화 전략이 요구됩니다."
  }
];
