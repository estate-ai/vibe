export interface FranchiseCost {
  franchiseFee: number; // 가맹비 (만원)
  educationFee: number; // 교육비 (만원)
  deposit: number; // 보증금 (만원)
  interiorFee: number; // 인테리어비 (만원, 10평 기준)
  etcFee: number; // 기타 설비/기기 (만원)
  total: number; // 총 합계 (만원, 점포 임차료 제외)
}

export interface Franchise {
  id: string;
  name: string;
  sector: string;
  logoText: string;
  themeColor: string;
  cost: FranchiseCost;
  averageRevenue: number; // 평균 월 매출 (만원)
  marginRatio: number; // 예상 마진율 (%)
  minArea: string; // 권장 최소 평수 (평)
  description: string;
}

export const franchisesData: Franchise[] = [
  {
    id: "mega-coffee",
    name: "메가MGC커피",
    sector: "디저트/카페",
    logoText: "MEGA",
    themeColor: "#F39C12", // 노란색 계열
    cost: {
      franchiseFee: 550,
      educationFee: 330,
      deposit: 200,
      interiorFee: 1650, // 10평 기준
      etcFee: 3170, // 기기 장비 등
      total: 5900,
    },
    averageRevenue: 2850,
    marginRatio: 32,
    minArea: "10평",
    description: "대한민국 대표 메가 히트 저가 커피 브랜드로, 균일한 맛과 압도적인 인지도, 안정적인 원재료 공급망 및 높은 주문 건수가 장점입니다."
  },
  {
    id: "baedduck",
    name: "배떡 (배달떡볶이)",
    sector: "요리/분식",
    logoText: "BaeD",
    themeColor: "#E74C3C", // 빨간색 계열
    cost: {
      franchiseFee: 440,
      educationFee: 220,
      deposit: 100,
      interiorFee: 1100, // 8평 배달 전문 기준
      etcFee: 1980,
      total: 3840,
    },
    averageRevenue: 2100,
    marginRatio: 35,
    minArea: "8평",
    description: "로제떡볶이 신드롬의 주역으로, 소형 평수에서 배달과 포장 위주로 운영되어 임차료 부담이 매우 낮고 1인 창업 및 소자본 운영에 최적화되어 있습니다."
  },
  {
    id: "life-four-cuts",
    name: "인생네컷",
    sector: "무인/스튜디오",
    logoText: "LIFE",
    themeColor: "#9B59B6", // 보라색 계열
    cost: {
      franchiseFee: 1100,
      educationFee: 0,
      deposit: 500,
      interiorFee: 2200, // 15평 기준
      etcFee: 3900, // 포토부스 기계 3대 도입 기준
      total: 7700,
    },
    averageRevenue: 1800,
    marginRatio: 65,
    minArea: "15평",
    description: "별도 인력 상주가 필요 없는 완전 무인 시스템. 마진율이 무려 65%에 달해 부업 및 오토 매장 창업을 희망하는 직장인 선호도 1위 브랜드입니다."
  },
  {
    id: "salad-day",
    name: "샐러드데이즈",
    sector: "샐러드/웰빙",
    logoText: "SDay",
    themeColor: "#2ECC71", // 초록색 계열
    cost: {
      franchiseFee: 770,
      educationFee: 330,
      deposit: 300,
      interiorFee: 1870, // 12평 기준
      etcFee: 2630,
      total: 5900,
    },
    averageRevenue: 2450,
    marginRatio: 30,
    minArea: "12평",
    description: "건강 소비 트렌드를 저격한 샐러드 및 샌드위치 전문점. 직장인 중심 오피스 상권에서 강력한 파워를 내며 주중 아침/점심 고정 단골 확보에 용이합니다."
  }
];
