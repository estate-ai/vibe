export interface OnboardingQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    value: string; // Used to determine persona
    icon?: string;
  }[];
}

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: 'q1',
    question: '창업 시 가장 피하고 싶은 상황은 무엇인가요?',
    options: [
      { label: '초기 자본이 너무 많이 드는 것', value: 'low_budget', icon: '💰' },
      { label: '진상 손님을 직접 대면하는 것', value: 'delivery', icon: '😡' },
      { label: '주말이나 공휴일에도 쉬지 못하는 것', value: 'office', icon: '📅' },
      { label: '유행이 지나서 금방 망하는 것', value: 'stable', icon: '📉' },
    ],
  },
  {
    id: 'q2',
    question: '가장 선호하는 운영 방식은?',
    options: [
      { label: '배달 위주로 주방에만 집중', value: 'delivery', icon: '🛵' },
      { label: '직원들에게 맡기고 오토 매장 운영', value: 'auto', icon: '🤖' },
      { label: '손님과 소통하며 단골 장사', value: 'offline', icon: '🗣️' },
      { label: '깔끔한 오피스 상권에서 점심 장사', value: 'office', icon: '🏢' },
    ],
  },
  {
    id: 'q3',
    question: '생각하고 있는 초기 창업 예산은 어느 정도인가요?',
    options: [
      { label: '5천만원 이하 (소자본)', value: 'low_budget', icon: '🪙' },
      { label: '5천만원 ~ 1억원', value: 'mid_budget', icon: '💵' },
      { label: '1억원 ~ 2억원', value: 'high_budget', icon: '💸' },
      { label: '2억원 이상 (여유 있음)', value: 'max_budget', icon: '💎' },
    ],
  }
];

export const personas = {
  delivery_low_budget: {
    title: '소자본 배달선호 창업가',
    description: '손님 대면 스트레스를 줄이고 적은 자본으로 시작할 수 있는 배달 전문점이나 1인 가구 밀집 지역이 적합합니다.',
    recommendedTags: ['1인가구', '배달선호', '가성비'],
  },
  office_stable: {
    title: '워라밸 중시 오피스 창업가',
    description: '주말 휴무가 보장되고 안정적인 점심 수요가 있는 오피스 상권이 적합합니다.',
    recommendedTags: ['오피스', '평일위주', '점심피크'],
  },
  mz_hotplace: {
    title: '트렌드 세터 창업가',
    description: '유행에 민감하고 소비력이 높은 MZ세대를 타겟으로 하는 카페거리나 핫플레이스가 적합합니다.',
    recommendedTags: ['MZ세대', '핫플레이스', '고소비'],
  }
};
