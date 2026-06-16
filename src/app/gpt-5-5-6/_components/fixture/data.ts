export type District = {
  id: string;
  name: string;
  area: string;
  match: number;
  rent: string;
  budget: string;
  survival: number;
  footTraffic: string;
  sales: string;
  density: string;
  audience: string;
  headline: string;
  keywords: string[];
  coordinates: { x: number; y: number };
  categories: {
    name: string;
    survival: number;
    density: number;
    growth: number;
  }[];
  franchises: {
    name: string;
    category: string;
    fit: number;
    cost: string;
    note: string;
  }[];
};

export const districts: District[] = [
  {
    id: "gangnam-station",
    name: "강남역 11번 출구",
    area: "서울 강남구 역삼1동",
    match: 94,
    rent: "월 780만",
    budget: "2.4억 이상",
    survival: 68,
    footTraffic: "18.4만/일",
    sales: "전년 대비 +12.8%",
    density: "동종 142개",
    audience: "20-34 직장인, 야간 유동",
    headline: "고회전 테이크아웃과 야간 매출을 동시에 노릴 수 있는 역세권",
    keywords: ["테이크아웃", "프리미엄 커피", "야간 매출", "직장인"],
    coordinates: { x: 56, y: 44 },
    categories: [
      { name: "커피", survival: 72, density: 86, growth: 14 },
      { name: "샐러드", survival: 66, density: 48, growth: 18 },
      { name: "분식", survival: 61, density: 72, growth: 7 },
      { name: "디저트", survival: 58, density: 69, growth: 11 },
    ],
    franchises: [
      {
        name: "브루스테이션",
        category: "스페셜티 커피",
        fit: 92,
        cost: "2.1억",
        note: "출근 피크와 점심 이후 회전율이 높음",
      },
      {
        name: "그린볼 키친",
        category: "샐러드",
        fit: 86,
        cost: "1.8억",
        note: "헬스장과 오피스 밀집 구간에서 반복 구매 강함",
      },
      {
        name: "나이트타코",
        category: "간편식",
        fit: 81,
        cost: "1.6억",
        note: "야간 배달과 포장 수요가 안정적",
      },
    ],
  },
  {
    id: "seongsu-cafe",
    name: "성수 카페거리",
    area: "서울 성동구 성수2가3동",
    match: 89,
    rent: "월 520만",
    budget: "1.7억 이상",
    survival: 64,
    footTraffic: "9.8만/일",
    sales: "전년 대비 +16.1%",
    density: "동종 96개",
    audience: "25-39 여성, 주말 체류",
    headline: "브랜드 경험과 SNS 확산을 만들기 좋은 목적지형 상권",
    keywords: ["디저트", "팝업", "브랜드 경험", "주말"],
    coordinates: { x: 70, y: 31 },
    categories: [
      { name: "디저트", survival: 69, density: 74, growth: 21 },
      { name: "편집숍", survival: 62, density: 55, growth: 16 },
      { name: "브런치", survival: 65, density: 63, growth: 13 },
      { name: "커피", survival: 60, density: 91, growth: 9 },
    ],
    franchises: [
      {
        name: "모노베이크",
        category: "디저트",
        fit: 90,
        cost: "1.5억",
        note: "사진 공유형 메뉴와 협업 팝업에 강점",
      },
      {
        name: "어반브런치",
        category: "브런치",
        fit: 84,
        cost: "1.9억",
        note: "주말 객단가가 높고 대기 수요가 있음",
      },
      {
        name: "피크스무디",
        category: "음료",
        fit: 79,
        cost: "1.2억",
        note: "카페 과밀 구간에서 차별화 가능",
      },
    ],
  },
  {
    id: "mangwon-market",
    name: "망원시장 생활권",
    area: "서울 마포구 망원1동",
    match: 86,
    rent: "월 310만",
    budget: "9천만 이상",
    survival: 73,
    footTraffic: "6.1만/일",
    sales: "전년 대비 +7.4%",
    density: "동종 58개",
    audience: "1-2인 가구, 동네 재방문",
    headline: "임대 리스크가 낮고 단골 기반을 만들기 좋은 생활 밀착 상권",
    keywords: ["소자본", "단골", "동네형", "배달"],
    coordinates: { x: 31, y: 42 },
    categories: [
      { name: "반찬", survival: 78, density: 51, growth: 8 },
      { name: "분식", survival: 74, density: 60, growth: 6 },
      { name: "커피", survival: 67, density: 54, growth: 10 },
      { name: "생활서비스", survival: 71, density: 45, growth: 5 },
    ],
    franchises: [
      {
        name: "오늘반찬",
        category: "반찬",
        fit: 91,
        cost: "8천만",
        note: "저녁 장보기 동선과 정기 구독 운영에 적합",
      },
      {
        name: "동네커피집",
        category: "커피",
        fit: 82,
        cost: "7천만",
        note: "객단가는 낮지만 재방문율이 높음",
      },
      {
        name: "포장분식연구소",
        category: "분식",
        fit: 80,
        cost: "9천만",
        note: "시장 방문객과 배달 수요를 동시에 커버",
      },
    ],
  },
  {
    id: "songdo-office",
    name: "송도 센트럴 업무지구",
    area: "인천 연수구 송도1동",
    match: 82,
    rent: "월 430만",
    budget: "1.3억 이상",
    survival: 66,
    footTraffic: "7.4만/일",
    sales: "전년 대비 +9.9%",
    density: "동종 71개",
    audience: "가족 거주, 국제업무단지 직장인",
    headline: "평일 점심과 주말 가족 소비가 함께 흐르는 복합 상권",
    keywords: ["가족", "점심", "교육", "프랜차이즈"],
    coordinates: { x: 44, y: 67 },
    categories: [
      { name: "키즈", survival: 70, density: 36, growth: 15 },
      { name: "외식", survival: 64, density: 69, growth: 9 },
      { name: "커피", survival: 68, density: 62, growth: 8 },
      { name: "교육", survival: 76, density: 44, growth: 12 },
    ],
    franchises: [
      {
        name: "패밀리누들",
        category: "외식",
        fit: 84,
        cost: "1.4억",
        note: "가족 단위 좌석 회전과 주말 매출이 안정적",
      },
      {
        name: "리틀랩",
        category: "키즈 교육",
        fit: 83,
        cost: "1.1억",
        note: "신도시 학부모 수요와 맞음",
      },
      {
        name: "데일리브루",
        category: "커피",
        fit: 76,
        cost: "1억",
        note: "오피스 점심 피크 대응이 핵심",
      },
    ],
  },
];

export const posts = [
  {
    title: "초보 사장이 계약 전에 보는 임대료 방어선",
    tag: "자금",
    readTime: "6분",
    summary: "권리금, 보증금, 예상 매출을 한 번에 비교하는 체크리스트",
  },
  {
    title: "업종이 먼저일까, 상권이 먼저일까",
    tag: "전략",
    readTime: "8분",
    summary: "상권-프랜차이즈 연결고리를 생존률과 밀집도로 읽는 법",
  },
  {
    title: "야간 매출을 믿어도 되는 골목의 신호",
    tag: "운영",
    readTime: "5분",
    summary: "평일 밤 유동, 배달 반경, 대중교통 막차 데이터를 같이 보기",
  },
];

export const onboardingQuestions = [
  {
    id: "stress",
    title: "일하면서 가장 피하고 싶은 상황은?",
    options: ["긴 대기 줄", "늦은 밤 민원", "재고 폐기", "고객 응대 피로"],
  },
  {
    id: "rhythm",
    title: "내가 잘 버틸 수 있는 운영 리듬은?",
    options: ["짧고 빠른 회전", "예약 중심", "동네 단골 관리", "주말 집중"],
  },
  {
    id: "capital",
    title: "초기 투자 감각에 가까운 것은?",
    options: ["9천만 이하", "1억대", "2억대", "성장성 우선"],
  },
  {
    id: "customer",
    title: "가장 잘 이해할 수 있는 손님은?",
    options: ["직장인", "1-2인 가구", "가족", "트렌드 탐색층"],
  },
];

export const reportSections = [
  "상권 요약과 입지 가설",
  "업종별 생존률 및 밀집도 비교",
  "추천 프랜차이즈와 예상 비용",
  "운영 리스크와 30일 검증 플랜",
];

export const savedReports = [
  { title: "강남역 테이크아웃 커피 검토", status: "공유 가능", date: "2026.06.16" },
  { title: "망원시장 소자본 반찬가게", status: "초안", date: "2026.06.14" },
  { title: "성수 디저트 팝업 후보지", status: "검토중", date: "2026.06.09" },
];
