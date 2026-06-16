export interface CurationArticle {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  category: string;
  readTime: string;
}

export const mockCurations: CurationArticle[] = [
  {
    id: 'c1',
    title: '2026년 하반기 뜨는 배달 창업 아이템 5가지',
    summary: '1인 가구 증가에 맞춘 맞춤형 배달 아이템 분석. 소자본으로 시작할 수 있는 알짜 아이템을 소개합니다.',
    imageUrl: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=600',
    category: '트렌드 분석',
    readTime: '5분',
  },
  {
    id: 'c2',
    title: '성수동 카페 창업, 아직도 유효할까?',
    summary: '임대료 상승과 치열한 경쟁 속에서 성수동 상권의 현재와 미래를 심층 분석한 리포트.',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600',
    category: '상권 심층 분석',
    readTime: '8분',
  },
  {
    id: 'c3',
    title: '진상 손님 대처법 가이드',
    summary: '서비스업 종사자를 위한 상황별 대처 매뉴얼. 스트레스 없이 매장을 운영하는 노하우.',
    imageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=600',
    category: '운영 노하우',
    readTime: '6분',
  },
  {
    id: 'c4',
    title: '프랜차이즈 vs 개인 매장, 내게 맞는 선택은?',
    summary: '초기 비용, 운영 자유도, 안정성 측면에서 비교해보는 프랜차이즈와 개인 매장의 장단점.',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
    category: '창업 가이드',
    readTime: '10분',
  }
];
