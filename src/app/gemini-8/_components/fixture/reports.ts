export interface CommercialDistrict {
  id: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
  salesVolume: string; // e.g. "4,200만원"
  salesChange: "up" | "down" | "stable";
  floatingPop: string; // e.g. "12.4만명"
  survivalRate: number; // e.g. 78.5 (percent)
  mainDemographic: string; // e.g. "20대 여성"
  densityScore: "high" | "medium" | "low"; // 경쟁 밀도
  recommendedSectors: string[];
  rentCost: string; // e.g. "평당 18만원"
  growthIndex: number; // 1 to 100
}

export interface Franchise {
  id: string;
  name: string;
  category: string;
  minBudget: string; // e.g. "8,500만원"
  avgRevenue: string; // e.g. "3,200만원"
  royalty: string; // e.g. "3%"
  storeCount: number;
  score: number; // user tower matching score 1-100
  description: string;
}

export interface CuratedPost {
  id: string;
  title: string;
  category: "trend" | "guide" | "success" | "policy";
  summary: string;
  author: string;
  readTime: string;
  date: string;
  likes: number;
}

export const mockDistricts: CommercialDistrict[] = [
  {
    id: "gangnam",
    name: "강남역 서초대로",
    lat: 120,
    lng: 150,
    description: "직장인 유동인구가 압도적인 국내 최대의 오피스 상권입니다. 주중 점심 시간대 식음료 매출 비중이 매우 높습니다.",
    salesVolume: "6,800만원",
    salesChange: "up",
    floatingPop: "24.5만명",
    survivalRate: 82.1,
    mainDemographic: "30대 직장인 남/여",
    densityScore: "high",
    recommendedSectors: ["한식/일식 식당", "오피스형 카페", "선술집"],
    rentCost: "평당 28만원",
    growthIndex: 88,
  },
  {
    id: "hongdae",
    name: "홍대입구 걷고싶은거리",
    lat: 70,
    lng: 100,
    description: "10대와 20대 젊은 층과 외국인 관광객이 주축인 패션, 서브컬처, 다이닝 융합 상권입니다. 주말 및 저녁 시간대 매출이 집중됩니다.",
    salesVolume: "4,900만원",
    salesChange: "up",
    floatingPop: "18.2만명",
    survivalRate: 74.3,
    mainDemographic: "20대 학생/외국인",
    densityScore: "high",
    recommendedSectors: ["디저트/베이커리", "이색 테마 카페", "퓨전 주점"],
    rentCost: "평당 22만원",
    growthIndex: 91,
  },
  {
    id: "seongsu",
    name: "성수동 카페거리",
    lat: 160,
    lng: 90,
    description: "공장 지대에서 힙스터 문화 예술 공간으로 탈바꿈한 핫플레이스입니다. 젊은 직장인과 연인 중심의 주말 데이트 상권입니다.",
    salesVolume: "5,400만원",
    salesChange: "up",
    floatingPop: "14.8만명",
    survivalRate: 79.5,
    mainDemographic: "20-30대 트렌드세터",
    densityScore: "medium",
    recommendedSectors: ["스페셜티 카페", "브런치/이탈리안", "쇼룸/디자인숍"],
    rentCost: "평당 25만원",
    growthIndex: 95,
  },
  {
    id: "yeouido",
    name: "여의도 국제금융로",
    lat: 90,
    lng: 130,
    description: "금융기관과 대기업 본사가 밀집한 전형적인 고소득 직장인 상권입니다. 금요일 저녁 및 주말에는 공동화 현상이 있습니다.",
    salesVolume: "7,200만원",
    salesChange: "stable",
    floatingPop: "16.1만명",
    survivalRate: 85.0,
    mainDemographic: "30-40대 전문직 직장인",
    densityScore: "medium",
    recommendedSectors: ["프리미엄 한식/일식", "고급 디저트", "샐러드/웰빙푸드"],
    rentCost: "평당 26만원",
    growthIndex: 78,
  },
  {
    id: "eunpyeong",
    name: "은평 뉴타운 주거지",
    lat: 80,
    lng: 50,
    description: "대단지 아파트 배후 세대를 둔 주거밀착형 상권입니다. 가족 단위 외식과 생활 편의시설 수요가 꾸준하며 유행을 덜 탑니다.",
    salesVolume: "3,100만원",
    salesChange: "stable",
    floatingPop: "6.8만명",
    survivalRate: 88.2,
    mainDemographic: "30-50대 주부 및 가족",
    densityScore: "low",
    recommendedSectors: ["치킨/피자 전문점", "가족 다이닝/분식", "동네 제과점"],
    rentCost: "평당 11만원",
    growthIndex: 65,
  },
  {
    id: "sinchon",
    name: "신촌/이대 대학가",
    lat: 85,
    lng: 95,
    description: "여러 대학이 밀집한 서울의 대표적 대학가이나, 최근 젠트리피케이션과 상권 재편으로 가성비 식음료 및 스터디 공간 수요 중심입니다.",
    salesVolume: "3,500만원",
    salesChange: "down",
    floatingPop: "11.2万명",
    survivalRate: 69.8,
    mainDemographic: "20대 초반 대학생",
    densityScore: "medium",
    recommendedSectors: ["초저가 테이크아웃 커피", "무인 스터디카페", "퓨전 덮밥"],
    rentCost: "평당 16만원",
    growthIndex: 55,
  }
];

export const mockFranchises: Franchise[] = [
  {
    id: "mega-coffee",
    name: "메가MGC커피",
    category: "테이크아웃 커피",
    minBudget: "7,800만원",
    avgRevenue: "3,500만원",
    royalty: "월 15만원",
    storeCount: 2850,
    score: 95,
    description: "초저가 대용량 음료 트렌드의 리더. 소자본 1인 창업 및 테이크아웃 중심 입지에 최적화되어 있습니다.",
  },
  {
    id: "paris-baguette",
    name: "파리바게뜨",
    category: "베이커리/제과",
    minBudget: "2억 5,000만원",
    avgRevenue: "6,200만원",
    royalty: "3%",
    storeCount: 3400,
    score: 72,
    description: "높은 브랜드 인지도와 안정적인 본사 물류 시스템. 고자본 안정 지향 패밀리 창업에 적합합니다.",
  },
  {
    id: "bhc",
    name: "bhc치킨",
    category: "치킨/배달 전문",
    minBudget: "8,500만원",
    avgRevenue: "4,100만원",
    royalty: "없음 (마진율 방식)",
    storeCount: 2000,
    score: 88,
    description: "배달 및 포장 수요 극대화 모델. 주거밀착 상권이나 소규모 점포 창업 시 뛰어난 효율성을 자랑합니다.",
  },
  {
    id: "subway",
    name: "써브웨이",
    category: "샌드위치/웰빙",
    minBudget: "1억 8,000만원",
    avgRevenue: "4,800만원",
    royalty: "8%",
    storeCount: 560,
    score: 80,
    description: "건강한 한 끼 트렌드로 2030 오피스 직장인 타겟 상권(강남, 여의도 등)에서 높은 매출을 올리고 있습니다.",
  },
  {
    id: "gs25",
    name: "GS25",
    category: "편의점",
    minBudget: "5,000만원",
    avgRevenue: "5,100만원",
    royalty: "수익 배분 방식 (30%~)",
    storeCount: 17000,
    score: 64,
    description: "24시간 안정적인 본사 지원 관리 체계. 상권 분석 후 유동인구 길목에 배치하여 고정 수요를 창출합니다.",
  },
  {
    id: "back-dabang",
    name: "빽다방",
    category: "테이크아웃 커피",
    minBudget: "8,200만원",
    avgRevenue: "3,100만원",
    royalty: "연 330만원",
    storeCount: 1450,
    score: 92,
    description: "백종원 대표 브랜드 파워를 바탕으로 대중적인 메뉴 구성과 강력한 가성비로 두터운 마니아층을 보유하고 있습니다.",
  }
];

export const mockPosts: CuratedPost[] = [
  {
    id: "post-1",
    title: "2026년 상반기 서울 주요 상권 임대료 트렌드와 젠트리피케이션 경보 지역",
    category: "trend",
    summary: "성수동과 한남동의 급격한 임대료 상승 원인을 분석하고, 신흥 블루칩 상권으로 떠오르는 용산 뒤편과 신당동의 유동인구 추이를 살펴봅니다.",
    author: "김소정 소상공인분석위원",
    readTime: "5분",
    date: "2026.06.12",
    likes: 142,
  },
  {
    id: "post-2",
    title: "소자본 배달 전문점 창업 시 반드시 피해야 할 상가 구조와 필수 허가 사항",
    category: "guide",
    summary: "하수도 용량, 전기 증설 비용, 소방 안전 관리 필증 등 배달 전문점이 임대 계약 전에 확인하지 않으면 수천만 원의 매몰 비용이 발생하는 요소들을 정리했습니다.",
    author: "박진우 창업컨설턴트",
    readTime: "7분",
    date: "2026.06.10",
    likes: 98,
  },
  {
    id: "post-3",
    title: "성공 사례: 다니던 대기업 퇴사 후, 여의도 샌드위치 매장으로 월 순수익 1,500만 원 달성한 비결",
    category: "success",
    summary: "단골 고객 300명을 확보하는 모바일 스탬프 마케팅 도입 과정과 오피스 상권의 치명적인 약점인 '주말 공동화'를 단체 주문 및 단체 케이터링으로 극복한 스토리를 전합니다.",
    author: "이지영 대표 (써브웨이 여의도점)",
    readTime: "6분",
    date: "2026.06.05",
    likes: 215,
  },
  {
    id: "post-4",
    title: "정부 지원: 2026년도 소상공인 성장 촉진 자금 및 연 2%대 저금리 정책대출 완벽 정리",
    category: "policy",
    summary: "중소벤처기업부에서 발표한 신규 소상공인 대출 가이드를 알기 쉽게 요약했습니다. 대상 요건과 우대 금리를 받아내는 온라인 신청 꿀팁을 전수합니다.",
    author: "이동하 정책금융 전문기자",
    readTime: "4분",
    date: "2026.05.28",
    likes: 310,
  }
];

export const onboardingQuestions = [
  {
    id: 1,
    question: "창업을 위해 생각하시는 예산 규모는 어느 정도인가요?",
    options: [
      { text: "5,000만원 이하 (초소자본 / 1인 창업)", val: "low" },
      { text: "5,000만원 ~ 1.5억원 (중소자본 / 테이크아웃 / 일반 식음료)", val: "mid" },
      { text: "1.5억원 이상 (고자본 / 대형 점포 / 안정적인 프랜차이즈)", val: "high" }
    ]
  },
  {
    id: 2,
    question: "가장 선호하시는 매장 운영 형태는 무엇인가요?",
    options: [
      { text: "배달 및 포장 중심 (매장 평수 최소화, 임대료 부담 절감)", val: "delivery" },
      { text: "홀 테이블 및 서비스 중심 (고객 경험 극대화, 높은 마진율)", val: "hall" },
      { text: "하이브리드 또는 유동인구 길목 무인 매장 (인건비 최소화)", val: "unmanned" }
    ]
  },
  {
    id: 3,
    question: "일하시는 중에 가장 피하고 싶거나 스트레스받을 것 같은 상황은?",
    options: [
      { text: "진상 고객 응대 및 복잡한 홀 서비스 노동", val: "bad_customer" },
      { text: "눈만 뜨면 오르는 고정 월세와 건물주의 간섭", val: "high_rent" },
      { text: "매달 나가는 아르바이트 직원 구인난과 인건비 폭탄", val: "staff_issue" }
    ]
  },
  {
    id: 4,
    question: "어떤 성향의 상권에서 사업을 키워가고 싶으신가요?",
    options: [
      { text: "조금 비싸더라도 확실한 고소득 직장인이 모이는 오피스 빌딩가", val: "office" },
      { text: "트렌디하고 주말 데이트 연인들이 몰려드는 감성 핫플레이스", val: "hotplace" },
      { text: "매출은 낮아도 변동이 거의 없는 대단지 아파트 배후 주거지 상권", val: "resident" }
    ]
  }
];

export const mockChecklists = [
  { id: "chk-1", task: "희망 사업 업종 인허가 조건 확인 (위생교육, 영업신고 등)", checked: true },
  { id: "chk-2", task: "타겟 상권 후보군 임대 현황 및 공실률 실사", checked: false },
  { id: "chk-3", task: "소상공인 정책자금 신청 자격 조회 (연 2~3% 우대금리)", checked: false },
  { id: "chk-4", task: "점포 임대차 계약서 작성 시 특약사항 검토 (권리금 보호 등)", checked: false },
  { id: "chk-5", task: "화재 보험 및 의무 영업배상책임보험 견적 비교", checked: false },
  { id: "chk-6", task: "프랜차이즈 본사 정보공개서 분석 및 가맹 계약 체결", checked: false },
];
