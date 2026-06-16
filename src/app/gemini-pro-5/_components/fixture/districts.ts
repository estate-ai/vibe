export interface District {
  id: string;
  name: string;
  description: string;
  coordinates: { x: number; y: number }; // Relative coordinates for mock map (0-100)
  metrics: {
    monthlySales: number; // in ten thousands (만원)
    floatingPopulation: number;
    competition: 'High' | 'Medium' | 'Low';
    growthRate: number; // percentage
  };
  topFranchises: string[];
  tags: string[];
}

export const mockDistricts: District[] = [
  {
    id: 'd1',
    name: '역삼역 오피스 상권',
    description: '직장인 유동인구가 매우 많으며 점심 및 회식 수요가 높은 지역입니다.',
    coordinates: { x: 30, y: 40 },
    metrics: {
      monthlySales: 8500,
      floatingPopulation: 125000,
      competition: 'High',
      growthRate: 2.5,
    },
    topFranchises: ['스타벅스', '파리바게뜨', '샐러디'],
    tags: ['오피스', '고소득', '점심피크'],
  },
  {
    id: 'd2',
    name: '성수동 카페거리',
    description: 'MZ세대 방문이 잦으며 주말 유동인구가 폭발적으로 증가하는 상권입니다.',
    coordinates: { x: 70, y: 30 },
    metrics: {
      monthlySales: 6200,
      floatingPopulation: 85000,
      competition: 'Medium',
      growthRate: 15.2,
    },
    topFranchises: ['노티드', '블루보틀', '포토이즘'],
    tags: ['MZ세대', '핫플레이스', '주말피크'],
  },
  {
    id: 'd3',
    name: '신림역 1인가구 밀집지역',
    description: '1인 가구 비율이 압도적으로 높아 배달 수요가 극대화된 지역입니다.',
    coordinates: { x: 20, y: 70 },
    metrics: {
      monthlySales: 4500,
      floatingPopulation: 95000,
      competition: 'High',
      growthRate: 5.1,
    },
    topFranchises: ['맥도날드', '맘스터치', '배달전문점'],
    tags: ['1인가구', '배달선호', '가성비'],
  },
  {
    id: 'd4',
    name: '판교 테크노밸리',
    description: 'IT 직장인이 주를 이루며, 소비 수준이 높고 트렌드에 민감한 상권입니다.',
    coordinates: { x: 60, y: 80 },
    metrics: {
      monthlySales: 9200,
      floatingPopulation: 60000,
      competition: 'Medium',
      growthRate: 8.4,
    },
    topFranchises: ['서브웨이', '버거킹', '바르다김선생'],
    tags: ['IT기업', '고소비', '평일위주'],
  },
  {
    id: 'd5',
    name: '홍대입구역 젊음의 거리',
    description: '대학생 및 20대 유동인구가 중심이며 심야 상권이 발달해 있습니다.',
    coordinates: { x: 25, y: 25 },
    metrics: {
      monthlySales: 7800,
      floatingPopulation: 150000,
      competition: 'High',
      growthRate: 1.2,
    },
    topFranchises: ['올리브영', '역전할머니맥주', '빽다방'],
    tags: ['20대', '심야상권', '엔터테인먼트'],
  }
];
