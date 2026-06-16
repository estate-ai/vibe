export interface OnboardingQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    points: {
      delivery: number; // 소자본 배달선호형
      trendy: number;   // MZ 타겟 트렌디형
      stable: number;   // 안정추구 대형 매장형
      auto: number;     // 오토 운영 직장인형
    };
  }[];
}

export interface UserTower {
  id: string;
  title: string;
  description: string;
  badgeColor: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  recommendedSectors: string[];
  recommendedBudgetRange: string;
  keyWords: string[];
}

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: 1,
    question: "창업을 결심한 가장 큰 이유는 무엇인가요?",
    options: [
      {
        text: "적은 자본으로 집에서 가깝거나 배달 전문으로 작게 시작하고 싶어서",
        points: { delivery: 3, trendy: 0, stable: 0, auto: 0 }
      },
      {
        text: "SNS에서 화제되는 이색적인 F&B 브랜드를 직접 운영해보고 싶어서",
        points: { delivery: 0, trendy: 3, stable: 1, auto: 0 }
      },
      {
        text: "은퇴 자금 등으로 확실하고 오랫동안 유지되는 사업을 일구고 싶어서",
        points: { delivery: 0, trendy: 0, stable: 3, auto: 1 }
      },
      {
        text: "직장을 다니며 부업 형태로(오토 매장) 추가 소득을 얻고 싶어서",
        points: { delivery: 1, trendy: 0, stable: 0, auto: 3 }
      }
    ]
  },
  {
    id: 2,
    question: "매장을 운영하면서 가장 직면하기 싫은 상황은?",
    options: [
      {
        text: "매달 나가는 너무 높은 상가 임대료와 높은 보증금 부담",
        points: { delivery: 2, trendy: 0, stable: 0, auto: 2 }
      },
      {
        text: "트렌드가 금방 식어서 인테리어 재공사를 하거나 메뉴를 계속 바꿔야 하는 상황",
        points: { delivery: 1, trendy: -1, stable: 3, auto: 1 }
      },
      {
        text: "인력 관리 스트레스(직원의 갑작스러운 결근이나 잦은 이탈)",
        points: { delivery: 2, trendy: 1, stable: 0, auto: 3 }
      },
      {
        text: "하루 온종일 매장에 묶여서 나만의 여가 시간이 단 1시간도 없는 생활",
        points: { delivery: 1, trendy: 2, stable: -1, auto: 3 }
      }
    ]
  },
  {
    id: 3,
    question: "원하시는 인테리어 및 매장 규모는?",
    options: [
      {
        text: "인테리어는 주방만 갖춰지면 OK! 10평 미만의 초소형 배달 전문 매장",
        points: { delivery: 4, trendy: 0, stable: -1, auto: 1 }
      },
      {
        text: "힙하고 사진이 잘 찍히는 유니크한 소규모 감성 매장 (15평 안팎)",
        points: { delivery: 0, trendy: 4, stable: 0, auto: 0 }
      },
      {
        text: "넓은 홀과 주차 공간을 갖추어 손님들이 오래 머무는 40평 이상의 대형 매장",
        points: { delivery: -2, trendy: 1, stable: 4, auto: 1 }
      },
      {
        text: "풀 오토 시스템으로 무인 키오스크와 스마트 가전으로 채워진 표준 매장",
        points: { delivery: 1, trendy: 0, stable: 1, auto: 4 }
      }
    ]
  },
  {
    id: 4,
    question: "준비할 수 있는 실질적인 예산(보증금+권리금+인프라 포함) 규모는?",
    options: [
      {
        text: "5천만원 미만 (매우 가볍고 신속한 출발)",
        points: { delivery: 4, trendy: 1, stable: -3, auto: 1 }
      },
      {
        text: "5천만원 ~ 1억 5천만원 (표준적인 소상공인 수준)",
        points: { delivery: 2, trendy: 3, stable: 1, auto: 2 }
      },
      {
        text: "1억 5천만원 ~ 3억원 (유명 프랜차이즈 및 대형 몰 입점)",
        points: { delivery: -1, trendy: 2, stable: 4, auto: 3 }
      },
      {
        text: "3억원 이상 (프리미엄 로드숍 혹은 대형 가든형 베이커리)",
        points: { delivery: -3, trendy: 1, stable: 5, auto: 2 }
      }
    ]
  },
  {
    id: 5,
    question: "타겟하고 싶으신 핵심 고객층은?",
    options: [
      {
        text: "원룸촌 및 아파트 단지의 간편 배달 소비층 (1인 가구, 직장인 야식)",
        points: { delivery: 3, trendy: 0, stable: 1, auto: 1 }
      },
      {
        text: "SNS를 활발히 사용하며 감성 소비를 지향하는 10~30대 젊은 층",
        points: { delivery: 0, trendy: 4, stable: 1, auto: 0 }
      },
      {
        text: "가족 단위 고객 혹은 주말 나들이를 즐기는 여유 있는 중장년층",
        points: { delivery: -1, trendy: 0, stable: 3, auto: 1 }
      },
      {
        text: "오피스 타운 근처 매일 고정적으로 방문하는 화이트칼라 직장인",
        points: { delivery: 1, trendy: 1, stable: 2, auto: 3 }
      }
    ]
  }
];

export const userTowers: Record<string, UserTower> = {
  delivery: {
    id: "delivery",
    title: "소자본 배달선호형 창업가",
    description: "임대료와 인프라 리스크를 최소화하고, 배달 및 테이크아웃 전용 주방 시스템으로 효율적인 1인 가구 공략형 비즈니스를 지향합니다.",
    badgeColor: "bg-amber-100 text-amber-800",
    bgColor: "bg-amber-50/50",
    borderColor: "border-amber-200",
    textColor: "text-amber-900",
    recommendedSectors: ["치킨·피자", "분식·간편식", "도시락·배달"],
    recommendedBudgetRange: "5천만원 ~ 9천만원",
    keyWords: ["가성비", "배달 전문", "소형 평수", "인건비 절감"]
  },
  trendy: {
    id: "trendy",
    title: "MZ 타겟 트렌디형 창업가",
    description: "독특한 감성, 유니크한 시그니처 메뉴, 포토존이 가득한 인테리어로 젊은 소비층의 취향을 조준하며 브랜드 중심의 가치를 실현하고자 합니다.",
    badgeColor: "bg-indigo-100 text-indigo-800",
    bgColor: "bg-indigo-50/50",
    borderColor: "border-indigo-200",
    textColor: "text-indigo-900",
    recommendedSectors: ["카페·디저트", "퓨전 양식", "감성 주점"],
    recommendedBudgetRange: "1억 ~ 1억 8천만원",
    keyWords: ["SNS 성지", "유니크 디자인", "MZ 타겟", "높은 회전율"]
  },
  stable: {
    id: "stable",
    title: "안정추구 대형 매장형 창업가",
    description: "확실하고 안정적인 입지에서 높은 자본금으로 시작하여 넓은 공간감, 주차장, 쾌적한 테이블을 배치하여 중장년 및 단체 손님을 주축으로 롱런을 설계합니다.",
    badgeColor: "bg-emerald-100 text-emerald-800",
    bgColor: "bg-emerald-50/50",
    borderColor: "border-emerald-200",
    textColor: "text-emerald-900",
    recommendedSectors: ["정갈한 한식", "베이커리 카페", "고급 일식·중식"],
    recommendedBudgetRange: "2억 5천만원 이상",
    keyWords: ["대형 매장", "주차 완비", "중장년층", "브랜드 신뢰"]
  },
  auto: {
    id: "auto",
    title: "오토 운영 직장인형 창업가",
    description: "스마트 시스템(키오스크, 무인 결제)과 표준화된 가맹점 교육 시스템을 활용하여 본업에 영향을 주지 않고 매니저 체제 하에 안정적으로 매장을 자동화하여 굴리고자 합니다.",
    badgeColor: "bg-purple-100 text-purple-800",
    bgColor: "bg-purple-50/50",
    borderColor: "border-purple-200",
    textColor: "text-purple-900",
    recommendedSectors: ["프랜차이즈 카페", "오피스 한식", "분식·간편식"],
    recommendedBudgetRange: "1억 2천만원 ~ 2억원",
    keyWords: ["무인 오토", "시스템 가맹", "안정적 마진", "부업형 창업"]
  }
};

export function determineUserTower(scores: { delivery: number; trendy: number; stable: number; auto: number }): UserTower {
  let highestKey = "delivery";
  let maxVal = -Infinity;

  (Object.keys(userTowers)).forEach((key) => {
    const val = scores[key as keyof typeof scores];
    if (val !== undefined && val > maxVal) {
      maxVal = val;
      highestKey = key;
    }
  });

  return userTowers[highestKey] || userTowers["delivery"];
}
