export interface FeedItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  views: number;
  likes: number;
  date: string;
  author: string;
}

export const feedData: FeedItem[] = [
  {
    id: "article-1",
    title: "2026년 하반기 서울 창업 트렌드: '스몰 럭셔리'와 '무인화'의 결합",
    category: "창업 트렌드",
    summary: "고물가 시대 속 소자본 창업가들이 살아남는 법. 1인 운영이 가능하면서도 프리미엄 원재료와 브랜드 경험을 제공해 객단가를 높이는 '하이브리드 무인 매장'이 뜨고 있습니다.",
    readTime: "5분",
    views: 1240,
    likes: 382,
    date: "2026-06-15",
    author: "김민재 창업 트렌드 분석가"
  },
  {
    id: "article-2",
    title: "성수동 연무장길 평일 매출이 주말을 넘는 이유: 지식산업센터의 숨은 경제",
    category: "상권 세밀 분석",
    summary: "주말 팝업스토어 성지로 알려진 성수동. 하지만 실제 지속적인 높은 영업 이익률을 내는 알짜 매장들은 평일 지식산업센터 직장인들을 겨냥한 아케이드 입점 매장들이었습니다.",
    readTime: "7분",
    views: 942,
    likes: 241,
    date: "2026-06-12",
    author: "이지영 오피스상권 분석 실장"
  },
  {
    id: "article-3",
    title: "초보 창업자를 위한 프랜차이즈 가맹계약서 독소조항 3가지 가이드",
    category: "법률/가이드",
    summary: "인테리어 강제 리뉴얼 주기 확인법, 영업지역 침해 보호 기준 설정법, 원부자재 강제 구입 품목의 마진율 비교 등 가맹 계약 전 반드시 점검해야 할 핵심 팁.",
    readTime: "4분",
    views: 2010,
    likes: 589,
    date: "2026-06-10",
    author: "박성호 가맹거래사"
  },
  {
    id: "article-4",
    title: "골목상권 vs 복합쇼핑몰 아케이드, 내 예산에 맞는 최적의 입지 선택법",
    category: "입지 컨설팅",
    summary: "예산 5천만 원에서 1억 원 사이의 창업자가 고민하는 선택 기로. 로드샵의 권리금 부담과 대형 아케이드의 수수료 매장 장단점을 자금 회수 기간 시뮬레이션과 함께 풀어봅니다.",
    readTime: "6분",
    views: 1560,
    likes: 412,
    date: "2026-06-08",
    author: "최윤석 입지분석 전문위원"
  }
];
