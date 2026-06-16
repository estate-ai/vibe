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
    title: "홍대 상수역 인근 디저트 크레이프 전문점 상권 및 경쟁력 분석 리포트",
    date: "2026-06-12",
    summary: "상수역 근처의 20대 유동인구가 금, 토요일 오후 5시 이후에 집중되며 평균 객단가 1만 6천 원을 형성합니다. 경쟁사 대비 인스타그래머블 비주얼과 크레이프 단일 메뉴의 속도 경쟁력을 살린다면 성비 6:4(여성 중심)의 탄탄한 매출을 견인할 수 있습니다. 초기 창업비 1억 3천만 원에 예상 BEP는 9개월입니다.",
    sector: "카페·디저트",
    targetBudget: "1억 3천만원",
    chatHistory: [
      { role: "user", content: "홍대 근처에서 크레페나 디저트 카페를 열면 경쟁도가 높을까?" },
      { role: "assistant", content: "홍대/합정 상권은 카페·디저트 분야 경쟁 강도가 8.5로 매우 높은 편입니다. 하지만 상세 연령층 분석을 보면 20대 여성 비중이 38%로 타 상권보다 훨씬 높습니다. 일반적인 아메리카노 테이크아웃 매장은 단가 싸움에서 어렵지만, 비주얼이 독특한 디저트 단일 아이템(예: 크레이프)은 인스타그램 검색 바이럴을 통해 타깃 고객의 방문 목적을 만들어내므로 추천합니다." }
    ]
  },
  {
    id: "rep-002",
    districtId: "gwanak",
    districtName: "관악구 (대학동·신림)",
    userType: "소자본 배달선호형",
    title: "신림동 고시촌 1인 타겟 국물 닭발 배달전문점 창업 타당성 분석",
    date: "2026-06-14",
    summary: "관악구 대학동 인근은 1인 가구가 전체 가구의 60%를 초과하며, 배달 평균 시간대가 오후 9시~오전 2시 사이에 집중됩니다. 저렴한 권리비(평균 1천만 원 미만)와 낮은 고정비로 시작하여 야간 야식 키워드를 선점하는 닭발/떡볶이 가성비 조합이 유리합니다. 예상 월 고정 비용은 임대료 90만 원을 포함해 220만 원 선입니다.",
    sector: "치킨·피자",
    targetBudget: "6천만원",
    chatHistory: [
      { role: "user", content: "보증금 포함 6천으로 야간 배달 닭발집 할 곳 있을까?" },
      { role: "assistant", content: "관악구 신림/대학동 상권은 평균 보증금과 월세가 서울에서 가장 저렴한 축에 속합니다. (평당 임대료 약 9만원). 자취생들이 선호하는 야간 배달 업종(야식)은 임대료가 비싼 1층 메인 로드숍이 아니어도 되므로 보증금 2000, 주방 설비 2500, 마케팅/초기 운영비 1500으로 6천만원 내 창업이 매우 적합합니다." }
    ]
  }
];
