export interface District {
  id: string;
  name: string;
  engName: string;
  description: string;
  budgetRange: 'low' | 'medium' | 'high';
  budgetMin: number; // in ten thousand KRW (e.g., 5000 = 50M KRW)
  targetDemographics: string[];
  bestSectors: string[];
  monthlySales: number; // in ten thousand KRW
  operatingDensity: number; // stores per 10,000 sqm
  survivalRate: number; // 3-year survival rate percentage
  coordinates: { x: number; y: number };
  growthTrend: number; // percentage change vs last Q
}

export interface Franchise {
  id: string;
  name: string;
  category: string;
  startupCost: number; // in ten thousand KRW
  description: string;
  minSpace: number; // sqm
  monthlyTargetProfit: number; // in ten thousand KRW
  matchingDistricts: string[];
}

export interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  author: string;
  date: string;
  readTime: string;
}

export const DISTRICTS: District[] = [
  {
    id: 'd1',
    name: '성수동',
    engName: 'Seongsu-dong',
    description: '붉은 벽돌과 공장을 개조한 카페들이 어우러진 힙스터 성지. 2030 젊은 층과 크리에이터들의 유입이 강해 팝업스토어 및 카페 창업에 최적입니다.',
    budgetRange: 'high',
    budgetMin: 15000,
    targetDemographics: ['20대', '30대', '트렌드세터'],
    bestSectors: ['카페/디저트', '패션/소품', '다이닝'],
    monthlySales: 4800,
    operatingDensity: 120,
    survivalRate: 64.5,
    coordinates: { x: 550, y: 320 },
    growthTrend: 12.8,
  },
  {
    id: 'd2',
    name: '한남동',
    engName: 'Hannam-dong',
    description: '고급 주택가와 갤러리, 고급 편집숍이 모여있는 고소득 배후수요층 지역. 단가가 높고 객단가가 보장되는 고급 다이닝 및 스페셜티 카페 수요가 큽니다.',
    budgetRange: 'high',
    budgetMin: 20000,
    targetDemographics: ['30대', '40대', '고소득층'],
    bestSectors: ['다이닝', '카페/디저트', '와인바'],
    monthlySales: 6200,
    operatingDensity: 75,
    survivalRate: 72.1,
    coordinates: { x: 480, y: 370 },
    growthTrend: 8.4,
  },
  {
    id: 'd3',
    name: '신림동',
    engName: 'Sillim-dong',
    description: '1인 가구 및 청년층 비율이 전국 최고 수준인 대표적인 원룸 밀집 구역. 저예산으로 가성비가 높은 배달전문점, 무인 키오스크 매장이 유망합니다.',
    budgetRange: 'low',
    budgetMin: 4000,
    targetDemographics: ['1인 가구', '대학생', '사회초년생'],
    bestSectors: ['배달전문', '간이음식', '무인매장'],
    monthlySales: 2400,
    operatingDensity: 190,
    survivalRate: 48.2,
    coordinates: { x: 280, y: 450 },
    growthTrend: 3.1,
  },
  {
    id: 'd4',
    name: '여의도동',
    engName: 'Yeouido-dong',
    description: '금융 및 정치의 중심지로 주중 직장인 점심 수요가 막강합니다. 주말 공백이 크지만 주중 높은 테이블 회전율과 확실한 한식/커피 프랜차이즈가 대세입니다.',
    budgetRange: 'high',
    budgetMin: 18000,
    targetDemographics: ['직장인', '30대', '50대'],
    bestSectors: ['다이닝', '한식/양식', '테이크아웃 커피'],
    monthlySales: 7100,
    operatingDensity: 98,
    survivalRate: 68.9,
    coordinates: { x: 340, y: 330 },
    growthTrend: 4.5,
  },
  {
    id: 'd5',
    name: '홍대/서교동',
    engName: 'Seogyo-dong',
    description: '대형 상권으로 대학생과 글로벌 관광객이 상시 붐비는 야간/문화 중심지. 트렌디한 포차, 주류, 이색 카페 및 오락 문화 시설 수요가 높습니다.',
    budgetRange: 'medium',
    budgetMin: 10000,
    targetDemographics: ['대학생', '외국인 관광객', '20대'],
    bestSectors: ['주점/포차', '카페/디저트', '뷰티/네일'],
    monthlySales: 4100,
    operatingDensity: 160,
    survivalRate: 53.7,
    coordinates: { x: 220, y: 240 },
    growthTrend: 9.7,
  },
  {
    id: 'd6',
    name: '대치동',
    engName: 'Daechi-dong',
    description: '전국 최대 학원가 밀집 지역으로 학부모와 학생이 주 타겟입니다. 가벼운 분식, 샌드위치, 스터디카페, 패밀리 다이닝이 강세를 이룹니다.',
    budgetRange: 'medium',
    budgetMin: 12000,
    targetDemographics: ['학부모', '청소년', '가족단위'],
    bestSectors: ['분식/스낵', '스터디카페', '학원/교육'],
    monthlySales: 5300,
    operatingDensity: 110,
    survivalRate: 71.0,
    coordinates: { x: 580, y: 440 },
    growthTrend: 2.3,
  }
];

export const FRANCHISES: Franchise[] = [
  {
    id: 'f1',
    name: '블루보틀 커피',
    category: '카페/디저트',
    startupCost: 35000,
    description: '스페셜티 브루잉 전문 브랜드로, 모던하고 젠한 인테리어와 고급 원두를 지향합니다. 프리미엄 소비 성향이 강한 상권에 적합합니다.',
    minSpace: 99,
    monthlyTargetProfit: 1200,
    matchingDistricts: ['성수동', '한남동', '여의도동'],
  },
  {
    id: 'f2',
    name: '메가커피',
    category: '테이크아웃 커피',
    startupCost: 7500,
    description: '대용량과 합리적인 가격으로 압도적인 회전 속도를 자랑하는 가성비 커피 No.1 브랜드. 유동인구가 집중되는 오피스가나 원룸촌에 유리합니다.',
    minSpace: 33,
    monthlyTargetProfit: 450,
    matchingDistricts: ['신림동', '여의도동', '홍대/서교동'],
  },
  {
    id: 'f3',
    name: '엽기떡볶이',
    category: '분식/스낵',
    startupCost: 9500,
    description: '매운 떡볶이의 절대 강자로, 확실한 매니아층과 높은 배달 비중을 가지고 있습니다. 배달 인프라와 10대~30대 거주 비율이 높은 곳에 최적입니다.',
    minSpace: 45,
    monthlyTargetProfit: 550,
    matchingDistricts: ['신림동', '대치동', '홍대/서교동'],
  },
  {
    id: 'f4',
    name: '올리브영',
    category: '뷰티/네일',
    startupCost: 28000,
    description: '국내 1위 헬스&뷰티 스토어로 강력한 트래픽 유입력을 가지고 있으며, 여성을 비롯한 2030 영타겟 상권에 집객 능력을 발휘합니다.',
    minSpace: 120,
    monthlyTargetProfit: 1800,
    matchingDistricts: ['성수동', '홍대/서교동', '여의도동'],
  },
  {
    id: 'f5',
    name: '역전할머니맥주',
    category: '주점/포차',
    startupCost: 11000,
    description: '살얼음 맥주와 가성비 안주로 큰 인기를 끄는 주류 프랜차이즈. 대학생과 젊은 직장인 유동인구가 붐비는 핵심 번화가 및 먹자골목에 추천합니다.',
    minSpace: 66,
    monthlyTargetProfit: 800,
    matchingDistricts: ['홍대/서교동', '신림동', '성수동'],
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'a1',
    title: '성수동 팝업스토어 열풍과 임대료 상승 속 생존법',
    category: '상권 동향',
    summary: '패션/뷰티 브랜드의 성지로 떠오른 성수동. 치솟는 월세 부담 속에서 장기 생존을 위한 틈새 평수 창업과 매칭 전략 분석.',
    author: '김상권 소장',
    date: '2026.06.12',
    readTime: '5분'
  },
  {
    id: 'a2',
    title: '배달 수수료 개편 시대, 배달 전문 상권의 변화 트렌드',
    category: '창업 팁',
    summary: '신림, 봉천 등 전통적 배달 강세 지역의 생존 전략. 매장 공유 주방 활용 및 로컬 직접 배달 확대로 수익률 5% 올리는 비결.',
    author: '박창업 컨설턴트',
    date: '2026.06.10',
    readTime: '4분'
  },
  {
    id: 'a3',
    title: '오피스 상권 여의도 vs 주거 상권 대치동 매출 구조 심층 비교',
    category: '데이터 분석',
    summary: '요일별 매출 흐름과 고객 단가의 차이점을 대조하여, 동일 예산 대비 영업이익 극대화에 유리한 비즈니스 모델 발굴하기.',
    author: '이지혜 분석관',
    date: '2026.06.05',
    readTime: '7분'
  }
];

export const CHAT_RESPONSES: Record<string, string> = {
  default: `안녕하세요! 창업 준비를 돕는 AI 에이전트입니다. 무엇이든 물어보세요!
예: "성수동의 월 평균 매출은 얼마인가요?", "예산 1억 원으로 창업하기 좋은 상권은?", "신림동과 대치동을 비교해줘."`,
  budget: `보유하신 창업 예산에 적합한 추천 상권입니다:
- **1억 이하 (소자본):** **신림동**을 추천합니다. 배달 중심 또는 1인 무인 창업이 활성화되어 소자본 창업에 용이합니다.
- **1억 ~ 2억 (중자본):** **홍대/서교동** 및 **대치동**이 유리합니다. 배후 고객층이 확실하여 리스크 관리에 용이합니다.
- **2억 이상 (고자본):** **성수동** 및 **한남동**, **여의도동**의 메인 입지 진입이 가능합니다. 매출 규모가 크고 성장세가 높습니다.`,
  seongsu: `**성수동 상권 정밀 분석:**
- **월 평균 매출:** 약 4,800만 원 (전년 대비 12.8% 증가, 성장 트렌드 매우 강함)
- **추천 카테고리:** 감성 카페/디저트, 트렌디 소품샵, 내추럴 와인 다이닝
- **특징:** 젊은 유동인구가 많아 트렌드 변화에 민감하며, 인테리어 디자인과 독창적인 컨셉이 성공의 핵심 요소입니다.`,
  hannam: `**한남동 상권 정밀 분석:**
- **월 평균 매출:** 약 6,200만 원 (높은 객단가로 평균 매출액 수준 최상권)
- **추천 카테고리:** 파인 다이닝, 스페셜티 커피 바, 편집 디자인 매장
- **특징:** 고소득 주거 배후 수요 및 고급 지향 고객층이 많아 마진율 확보가 우수하지만, 초기 보증금 및 권리금 부담이 큽니다.`,
  sillim: `**신림동 상권 정밀 분석:**
- **월 평균 매출:** 약 2,400만 원 (매장 회전 속도 및 배달 비중 높음)
- **추천 카테고리:** 분식/야식 배달 전문점, 저가 테이크아웃 커피, 무인 편의점/인형뽑기
- **특징:** 1인 가구 비율이 매우 높아 생활 밀착형 가성비 품목이 안정적입니다. 단, 경쟁 강도가 높아 마케팅 관리가 필수적입니다.`,
  yeouido: `**여의도동 상권 정밀 분석:**
- **월 평균 매출:** 약 7,100만 원 (평일 주중 매출이 80% 이상을 차지)
- **추천 카테고리:** 직장인 대상 점심 밥집, 테이크아웃 커피 전문점, 피트니스/테라피
- **특징:** 오피스 특수 상권으로 점심시간 폭발적인 수요가 있으나 주말 영업 공백을 극복할 보완책이 필요합니다.`
};

export function getAIResponse(query: string): string {
  const lowercaseQuery = query.toLowerCase();
  if (lowercaseQuery.includes('예산') || lowercaseQuery.includes('돈') || lowercaseQuery.includes('억')) {
    return CHAT_RESPONSES.budget;
  }
  if (lowercaseQuery.includes('성수')) {
    return CHAT_RESPONSES.seongsu;
  }
  if (lowercaseQuery.includes('한남')) {
    return CHAT_RESPONSES.hannam;
  }
  if (lowercaseQuery.includes('신림')) {
    return CHAT_RESPONSES.sillim;
  }
  if (lowercaseQuery.includes('여의도')) {
    return CHAT_RESPONSES.yeouido;
  }
  return `"${query}"에 대한 상권 분석 내용입니다. 
추천 행정동 중 해당 쿼리에 매칭되는 **${DISTRICTS[0].name}**과 **${DISTRICTS[1].name}** 상권에 최근 업종 활성도가 높은 편입니다.
추가적인 예산대나 선호 업종(예: 카페, 요식업)을 알려주시면 더욱 정교하게 매칭해 드리겠습니다.`;
}
