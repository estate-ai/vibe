export interface DistrictStat {
  month: string;
  sales: number; // 단위: 만원
}

export interface AgeDistribution {
  range: string;
  ratio: number; // 단위: %
}

export interface GenderDistribution {
  gender: string;
  ratio: number; // 단위: %
}

export interface WeeklyTraffic {
  day: string;
  traffic: number; // 단위: 명
}

export interface HourlyTraffic {
  hour: string;
  traffic: number; // 단위: 명
}

export interface District {
  id: string;
  name: string;
  districtName: string;
  description: string;
  tags: string[];
  recommendedSectors: string[];
  franchises: string[]; // 프랜차이즈 ID 목록
  stats: {
    salesTrend: DistrictStat[];
    ageDistribution: AgeDistribution[];
    genderDistribution: GenderDistribution[];
    weeklyTraffic: WeeklyTraffic[];
    hourlyTraffic: HourlyTraffic[];
  };
  aiReport: string;
}

export const districtsData: District[] = [
  {
    id: "seogyo",
    name: "서교동",
    districtName: "마포구 서교동 (홍대입구)",
    description: "대한민국 대표 청년 문화 및 트렌드의 중심지입니다. 대학생과 직장인, 해외 관광객이 뒤섞여 20~30대 젊은 층의 소비 비중이 극도로 높습니다. 개성 넘치는 개인 매장과 트렌디한 F&B 브랜드의 격전지입니다.",
    tags: ["20대 중심", "트렌디 F&B", "관광객 밀집", "주말 집중형"],
    recommendedSectors: ["디저트/카페", "주점/요리주점", "퓨전 한식", "인생네컷/스튜디오"],
    franchises: ["mega-coffee", "baedduck", "life-four-cuts"],
    stats: {
      salesTrend: [
        { month: "12월", sales: 4200 },
        { month: "1월", sales: 3900 },
        { month: "2월", sales: 4100 },
        { month: "3월", sales: 4800 },
        { month: "4월", sales: 5100 },
        { month: "5월", sales: 5600 },
      ],
      ageDistribution: [
        { range: "10대", ratio: 12 },
        { range: "20대", ratio: 48 },
        { range: "30대", ratio: 24 },
        { range: "40대", ratio: 10 },
        { range: "50대 이상", ratio: 6 },
      ],
      genderDistribution: [
        { gender: "남성", ratio: 42 },
        { gender: "여성", ratio: 58 },
      ],
      weeklyTraffic: [
        { day: "월", traffic: 42000 },
        { day: "화", traffic: 45000 },
        { day: "수", traffic: 48000 },
        { day: "목", traffic: 52000 },
        { day: "금", traffic: 78000 },
        { day: "토", traffic: 92000 },
        { day: "일", traffic: 71000 },
      ],
      hourlyTraffic: [
        { hour: "09-12시", traffic: 12000 },
        { hour: "12-15시", traffic: 32000 },
        { hour: "15-18시", traffic: 45000 },
        { hour: "18-21시", traffic: 68000 },
        { hour: "21-00시", traffic: 54000 },
        { hour: "00-03시", traffic: 22000 },
      ],
    },
    aiReport: `
# 마포구 서교동 상권 정밀 분석 보고서

## 1. 상권 개요 및 핵심 요약
- **상권명**: 마포구 서교동 (홍대입구역 배후 상권)
- **주요 특징**: 트렌디한 F&B와 청년 중심 문화 소비의 메카
- **종합 매력도**: ★★★★☆ (4.5 / 5.0)

서교동 상권은 대한민국에서 가장 활발한 20대 유동인구를 보유하고 있으며, 문화 예술적 개성과 프랜차이즈 대형 매장이 공존하는 복합 상권입니다. 금요일 저녁부터 일요일까지 극단적으로 유동인구가 집중되는 주말 강세형 패턴을 보입니다.

---

## 2. 인구 통계 및 매출 특성
- **핵심 소비층**: 20대 여성 (전체 유동인구의 35% 이상 차지)
- **시간대별 집중도**: 18:00 ~ 24:00 야간 소비 매출 비중이 45%에 달함
- **경쟁 강도**: F&B 업종의 점포 밀집도가 서울 평균 대비 2.3배 높음, 생존율은 약 38% (3년 기준)로 치열한 경쟁 상황.

---

## 3. 추천 업종 및 창업 가이드
- **추천 업종 1: 트렌디 감성 디저트/카페**
  - SNS 바이럴이 가능한 독창적 비주얼 제품 필수.
- **추천 업종 2: 퓨전 요리주점**
  - 20대 타겟의 합리적인 가격대와 레트로/모던 감성을 결합한 하이브리드 공간 구성 추천.

---

## 4. 창업가 성향 맞춤 컨설팅
귀하의 **'소자본 배달 및 트렌디 지향'** 성향에 대입했을 때, 서교동 상권의 높은 권리금과 보증금은 상당한 진입 장벽입니다. 메인 스트리트 이면 도로(골목 상권)의 1.5층 혹은 지하 공간을 공략하여 고정 임대료를 낮추고, SNS 브랜딩을 통한 목적형 방문을 유도하는 '히든 샵(Hidden Shop)' 전략이 유효합니다.
    `
  },
  {
    id: "yeoksam",
    name: "역삼1동",
    districtName: "강남구 역삼1동 (테헤란로)",
    description: "대한민국 IT 벤처 및 대기업 금융 허브가 밀집한 상권입니다. 주중 오피스 워커들의 점심/저녁 회식 소비가 주를 이루는 주중 집중형 오피스 배후 상권입니다. 높은 구매력을 자랑하며, 단체석과 빠른 회전율이 강점인 F&B가 강세입니다.",
    tags: ["직장인 중심", "높은 객단가", "주중 집중형", "오피스 상권"],
    recommendedSectors: ["한식/고기구이", "커피전문점", "샐러드/간편식", "스크린골프/피트니스"],
    franchises: ["mega-coffee", "salad-day"],
    stats: {
      salesTrend: [
        { month: "12월", sales: 6500 },
        { month: "1월", sales: 5800 },
        { month: "2월", sales: 5500 },
        { month: "3월", sales: 6200 },
        { month: "4월", sales: 6800 },
        { month: "5월", sales: 7400 },
      ],
      ageDistribution: [
        { range: "10대", ratio: 2 },
        { range: "20대", ratio: 25 },
        { range: "30대", ratio: 42 },
        { range: "40대", ratio: 20 },
        { range: "50대 이상", ratio: 11 },
      ],
      genderDistribution: [
        { gender: "남성", ratio: 54 },
        { gender: "여성", ratio: 46 },
      ],
      weeklyTraffic: [
        { day: "월", traffic: 82000 },
        { day: "화", traffic: 89000 },
        { day: "수", traffic: 91000 },
        { day: "목", traffic: 93000 },
        { day: "금", traffic: 84000 },
        { day: "토", traffic: 24000 },
        { day: "일", traffic: 18000 },
      ],
      hourlyTraffic: [
        { hour: "09-12시", traffic: 38000 },
        { hour: "12-15시", traffic: 65000 },
        { hour: "15-18시", traffic: 29000 },
        { hour: "18-21시", traffic: 74000 },
        { hour: "21-00시", traffic: 39000 },
        { hour: "00-03시", traffic: 8000 },
      ],
    },
    aiReport: `
# 강남구 역삼1동 상권 정밀 분석 보고서

## 1. 상권 개요 및 핵심 요약
- **상권명**: 강남구 역삼1동 (테헤란로 오피스 빌딩가)
- **주요 특징**: 고소득 오피스 워커의 주중 소비 집중 상권
- **종합 매력도**: ★★★★☆ (4.3 / 5.0)

역삼1동은 대기업 본사와 벤처 IT 빌딩이 대량 밀집되어 유입 직장인의 구매력이 서울 최고 수준입니다. 주 5일 근무 패턴에 종속되어 토요일과 일요일은 매출이 평일 대비 70% 이상 하락하는 전형적인 오피스 공동화 상권의 면모를 가집니다.

---

## 2. 인구 통계 및 매출 특성
- **핵심 소비층**: 30대 및 40대 남성/여성 직장인 (소비의 65% 이상 차지)
- **시간대별 집중도**: 점심 시간대(11:30 ~ 13:30)와 저녁 퇴근 시간대(18:00 ~ 21:00)에 극단적인 피크 발생.
- **매출 특성**: 객단가가 서울 타 상권에 비해 1.5배 이상 높으나, 임대료 및 인건비 고정 지출이 막대함.

---

## 3. 추천 업종 및 창업 가이드
- **추천 업종 1: 프리미엄 샐러드 & 웰빙 다이닝**
  - 건강에 관심이 많고 시간에 쫓기는 젊은 직장인층을 겨냥한 오더-엔-고 매장.
- **추천 업종 2: 룸 타입 한식/고기 전문점**
  - 비즈니스 미팅과 회식 목적의 프라이빗한 프리미엄 공간.

---

## 4. 창업가 성향 맞춤 컨설팅
귀하의 **'오피스 공략 및 안정적 수입'** 성향에 비추어 볼 때, 주말 영업을 쉬고 평일에 모든 역량을 쏟는 주 5일 집중 운영 시스템이 매우 조화롭습니다. 단, 피크타임 테이블 회전율이 성패를 좌우하므로 사전 예약 시스템 및 키오스크를 통한 선주문 솔루션 도입이 필수적입니다.
    `
  },
  {
    id: "seongsu",
    name: "성수동2가",
    districtName: "성동구 성수동2가 (카페거리/연무장길)",
    description: "낡은 붉은 벽돌 공장지대에서 서울에서 가장 힙한 팝업 스토어와 예술 거리가 탄생한 지역입니다. 주중에는 오피스 및 아파트형 공장의 탄탄한 직장인 수요가, 주말에는 힙스터와 트렌드세터들이 몰려들어 연중무휴 매출이 유지됩니다.",
    tags: ["로컬 브랜딩", "팝업 성지", "주중/주말 균형", "2030 여성"],
    recommendedSectors: ["쇼룸/패션", "에스프레소 바", "베이커리", "이탈리안/양식"],
    franchises: ["mega-coffee", "salad-day"],
    stats: {
      salesTrend: [
        { month: "12월", sales: 5100 },
        { month: "1월", sales: 4800 },
        { month: "2월", sales: 5000 },
        { month: "3월", sales: 5700 },
        { month: "4월", sales: 6300 },
        { month: "5월", sales: 7100 },
      ],
      ageDistribution: [
        { range: "10대", ratio: 5 },
        { range: "20대", ratio: 41 },
        { range: "30대", ratio: 35 },
        { range: "40대", ratio: 12 },
        { range: "50대 이상", ratio: 7 },
      ],
      genderDistribution: [
        { gender: "남성", ratio: 38 },
        { gender: "여성", ratio: 62 },
      ],
      weeklyTraffic: [
        { day: "월", traffic: 52000 },
        { day: "화", traffic: 54000 },
        { day: "수", traffic: 57000 },
        { day: "목", traffic: 61000 },
        { day: "금", traffic: 68000 },
        { day: "토", traffic: 88000 },
        { day: "일", traffic: 81000 },
      ],
      hourlyTraffic: [
        { hour: "09-12시", traffic: 22000 },
        { hour: "12-15시", traffic: 48000 },
        { hour: "15-18시", traffic: 53000 },
        { hour: "18-21시", traffic: 61000 },
        { hour: "21-00시", traffic: 32000 },
        { hour: "00-03시", traffic: 8000 },
      ],
    },
    aiReport: `
# 성동구 성수동2가 상권 정밀 분석 보고서

## 1. 상권 개요 및 핵심 요약
- **상권명**: 성동구 성수동2가 (연무장길 & 카페거리)
- **주요 특징**: 공장 창고 개조 인테리어, 패션 팝업 및 로컬 문화 융합
- **종합 매력도**: ★★★★★ (4.8 / 5.0)

성수동은 현재 서울에서 가장 영향력 있는 문화 발신지이자 상권입니다. 대형 IT 기업 지식산업센터와 수제화 거리 시절의 노포, 신생 팝업스토어 및 개성 강한 카페들이 뒤섞여 주중 직장인과 주말 관광객 수요가 끊임없이 순환되는 초우량 상권 구조를 자랑합니다.

---

## 2. 인구 통계 및 매출 특성
- **핵심 소비층**: 20대 중반 ~ 30대 중반 여성 직장인 및 인플루언서군.
- **공간 특성**: 팝업스토어 성지로 상권 트렌드가 격주 단위로 변경됨.
- **부동산 시세**: 최근 3년간 서울 내 임대료 상승률 1위를 다툴 정도로 매장 입점 경쟁과 비용 부담이 매우 높음.

---

## 3. 추천 업종 및 창업 가이드
- **추천 업종 1: 에스프레소 바 및 특색 있는 베이커리**
  - 하이엔드 원두 브랜딩과 공간 디자인을 중시하는 힙스터 타겟팅.
- **추천 업종 2: 브랜드 감성이 깃든 셀렉트숍**
  - 라이프스타일 굿즈 및 오리지널 의류를 판매하는 플래그십 성격의 소형 샵.

---

## 4. 창업가 성향 맞춤 컨설팅
귀하의 **'브랜딩 중심의 차별화 창업'** 성향에 있어 성수동은 브랜드를 키워나가기에 최적의 무대입니다. 다만 높은 초기 권리금 문제를 극복하기 위해 성수동 북측 지식산업센터 배후지나 성수역 동편 주택가 개조 매장을 선제적으로 탐색하여 독점적 브랜드를 단단히 심고 시작하는 편이 비용 리스크를 줄일 수 있습니다.
    `
  },
  {
    id: "yeouido",
    name: "여의도동",
    districtName: "영등포구 여의도동 (IFC/더현대)",
    description: "대한민국의 금융 및 정치의 1번지입니다. 대규모 오피스 빌딩 숲과 함께 더현대서울, IFC몰 등 매머드급 복합 쇼핑몰이 위치하여 주말 가족 단위 쇼핑객과 주중 금융가 직장인이 상권의 매출을 견인합니다.",
    tags: ["금융가", "대형 쇼핑몰", "높은 소득", "주말 쇼핑"],
    recommendedSectors: ["고급 레스토랑", "카페/베이커리", "선물/패키지숍", "패션/편집숍"],
    franchises: ["mega-coffee", "salad-day"],
    stats: {
      salesTrend: [
        { month: "12월", sales: 7800 },
        { month: "1월", sales: 7100 },
        { month: "2월", sales: 6900 },
        { month: "3월", sales: 7500 },
        { month: "4월", sales: 8200 },
        { month: "5월", sales: 9100 },
      ],
      ageDistribution: [
        { range: "10대", ratio: 4 },
        { range: "20대", ratio: 21 },
        { range: "30대", ratio: 38 },
        { range: "40대", ratio: 25 },
        { range: "50대 이상", ratio: 12 },
      ],
      genderDistribution: [
        { gender: "남성", ratio: 48 },
        { gender: "여성", ratio: 52 },
      ],
      weeklyTraffic: [
        { day: "월", traffic: 71000 },
        { day: "화", traffic: 73000 },
        { day: "수", traffic: 75000 },
        { day: "목", traffic: 78000 },
        { day: "금", traffic: 81000 },
        { day: "토", traffic: 85000 },
        { day: "일", traffic: 79000 },
      ],
      hourlyTraffic: [
        { hour: "09-12시", traffic: 29000 },
        { hour: "12-15시", traffic: 68000 },
        { hour: "15-18시", traffic: 54000 },
        { hour: "18-21시", traffic: 72000 },
        { hour: "21-00시", traffic: 25000 },
        { hour: "00-03시", traffic: 5000 },
      ],
    },
    aiReport: `
# 영등포구 여의도동 상권 정밀 분석 보고서

## 1. 상권 개요 및 핵심 요약
- **상권명**: 영등포구 여의도동 (금융 빌딩가 및 복합 쇼핑몰 배후)
- **주요 특징**: 엘리트 고소득 금융인 수요와 대형 유통 시설 집객의 시너지
- **종합 매력도**: ★★★★☆ (4.4 / 5.0)

여의도동 상권은 과거 극심했던 오피스 주말 공동화를 '더현대서울'과 'IFC몰' 등 대형 쇼핑몰이 성공적으로 채우며 평일과 주말 소비가 균형을 이루는 광역 상권으로 발돋움했습니다. 높은 구매단가와 가족/연인 중심 소비가 공존하는 구조입니다.

---

## 2. 인구 통계 및 매출 특성
- **핵심 소비층**: 주중 3040 금융가 전문직 및 공무원군 / 주말 서울 전역에서 유입되는 2030 연인 및 가족 쇼핑객.
- **매출 특성**: 한강공원 봄꽃 축제 및 불꽃 축제 등 시즌별 유동인구 폭발 구간이 뚜렷하게 존재.
- **임대료 리스크**: 대형 빌딩 아케이드 입점 위주로 입점 수수료나 고정 임대 조건이 무겁고 보증 한도가 높음.

---

## 3. 추천 업종 및 창업 가이드
- **추천 업종 1: 모던 하이엔드 티 하우스 / 브런치 카페**
  - 주말 쇼핑객과 평일 직장인의 대화 및 미팅 비즈니스를 모두 충족하는 정제된 브랜드.
- **추천 업종 2: 다이닝 키친 및 고급 구이 전문점**
  - 대형 빌딩 아케이드 내에 접견이 가능한 룸 테이블 비중을 높인 매장 전략.

---

## 4. 창업가 성향 맞춤 컨설팅
귀하의 **'프리미엄 지향 및 시스템 안착'** 성향에 있어, 여의도는 진입 코스트가 높지만 일단 안정되면 시스템적으로 꾸준한 장기 매출이 담보되는 엘리트 코스 상권입니다. 로드샵(길거리 단독 점포) 창업보다 지식산업센터 지하상가나 신축 오피스 오피스 아케이드의 키 테넌트(Key Tenant) 입점을 권유드립니다.
    `
  },
  {
    id: "jongno",
    name: "종로1가",
    districtName: "종로구 종로1가 (광화문)",
    description: "대한민국의 전통적인 중심 업무 지구(CBD)로 대기업, 언론사, 관공서가 포진해 있습니다. 30대부터 50대까지 폭넓은 연령대의 화이트칼라 수요를 바탕으로 안정적인 영업 환경을 자랑하며, 청계천과 인사동이 인접해 문화 유동인구 또한 많습니다.",
    tags: ["전통 CBD", "중장년 고소득", "안정된 배후수요", "주중 중심"],
    recommendedSectors: ["전통 한식", "회식 전문점", "일식/스시 전문점", "베이커리 카페"],
    franchises: ["mega-coffee", "salad-day"],
    stats: {
      salesTrend: [
        { month: "12월", sales: 5800 },
        { month: "1월", sales: 5200 },
        { month: "2월", sales: 5000 },
        { month: "3월", sales: 5600 },
        { month: "4월", sales: 6100 },
        { month: "5월", sales: 6700 },
      ],
      ageDistribution: [
        { range: "10대", ratio: 3 },
        { range: "20대", ratio: 18 },
        { range: "30대", ratio: 35 },
        { range: "40대", ratio: 27 },
        { range: "50대 이상", ratio: 17 },
      ],
      genderDistribution: [
        { gender: "남성", ratio: 51 },
        { gender: "여성", ratio: 49 },
      ],
      weeklyTraffic: [
        { day: "월", traffic: 68000 },
        { day: "화", traffic: 71000 },
        { day: "수", traffic: 72000 },
        { day: "목", traffic: 74000 },
        { day: "금", traffic: 67000 },
        { day: "토", traffic: 41000 },
        { day: "일", traffic: 32000 },
      ],
      hourlyTraffic: [
        { hour: "09-12시", traffic: 32000 },
        { hour: "12-15시", traffic: 58000 },
        { hour: "15-18시", traffic: 26000 },
        { hour: "18-21시", traffic: 63000 },
        { hour: "21-00시", traffic: 29000 },
        { hour: "00-03시", traffic: 4000 },
      ],
    },
    aiReport: `
# 종로구 종로1가 상권 정밀 분석 보고서

## 1. 상권 개요 및 핵심 요약
- **상권명**: 종로구 종로1가 (광화문 사거리 배후 상권)
- **주요 특징**: 전통적 중대형 대기업 및 정부 관공서 화이트칼라 밀집 상권
- **종합 매력도**: ★★★★☆ (4.2 / 5.0)

종로1가는 대기업 본사, 행정기관, 대형 언론사 등이 밀집해 있어 구매 단가가 높은 견고한 직장인 수요가 배후에 존재합니다. 청계천 복원 및 광화문 광장 재단장으로 주말 문화 여가 목적의 일반 시민/외국인 유동인구도 서서히 증가 추세를 보입니다.

---

## 2. 인구 통계 및 매출 특성
- **핵심 소비층**: 30대 ~ 50대 남성 및 여성 사무직 근로자 (전체 매출의 70% 차지)
- **소비 트렌드**: 전통적인 단체 회식형 음식점의 비중이 타 지역 대비 매우 크며, 단골 고객 위주의 고관여 고단가 비즈니스 중심.
- **안정성**: 급격한 힙스터 트렌드 변화에 휘둘리지 않아 상권 변동 리스크가 적고 안정적 영업 기간이 긴 강점.

---

## 3. 추천 업종 및 창업 가이드
- **추천 업종 1: 프리미엄 비즈니스 일식 / 회식용 갈비 전문점**
  - 법인카드 소비 및 접대, 격식 있는 모임 목적을 완벽히 소화하는 중대형 매장.
- **추천 업종 2: 스페셜티 커피 및 베이커리 쇼룸**
  - 바쁜 아침과 점심 직장인들의 스낵킹(Snacking) 및 카페인 보충을 위한 하이엔드 테이크아웃 겸용 숍.

---

## 4. 창업가 성향 맞춤 컨설팅
귀하의 **'안정적 수익 및 전통 매장 관리'** 성향에 적합한 대표적 상권입니다. 임대 단가는 강남권만큼 높지만, 고정적인 법인 및 관공서 수요로 인해 객단가를 올릴 여지가 큽니다. 매장 인테리어의 고급화와 예약 동선 분리를 정교히 계획하여 '단골 충성도'를 확보하는 것이 가장 주효합니다.
    `
  }
];
