export const curationPosts = [
  {
    title: "퇴근 후에도 버티는 상권을 고르는 3가지 신호",
    tag: "인기 글",
    summary:
      "유동인구가 많아도 업종과 시간대가 맞지 않으면 매출이 흔들립니다. 업종-상권 연결고리를 먼저 보세요.",
    meta: "7 min read",
  },
  {
    title: "예산 1.2억으로 시작할 때 체크할 현금 흐름",
    tag: "가이드",
    summary:
      "임대 보증금, 인테리어, 초기 재고, 마케팅까지 합친 실제 오픈 예산표를 간단히 만들어봤습니다.",
    meta: "리포트 템플릿",
  },
  {
    title: "배달 중심 창업가가 피해야 할 입지 패턴",
    tag: "분석",
    summary:
      "거주 밀집형인지, 오피스형인지에 따라 배달 반경과 야간 매출의 구조가 크게 달라집니다.",
    meta: "실전 팁",
  },
];

export const onboardingQuestions = [
  {
    question: "일하면서 가장 피하고 싶은 상황은?",
    options: ["민원 많은 골목", "불규칙한 손님", "야간 공실", "초기 비용 초과"],
  },
  {
    question: "주요 매출 방식은 어떤 쪽에 가깝나요?",
    options: ["배달 중심", "점심 회전", "저녁 체류형", "혼합형"],
  },
  {
    question: "업종 후보는 어느 범주에 가깝나요?",
    options: ["카페/디저트", "분식/간편식", "뷰티/서비스", "주류/야간"],
  },
  {
    question: "추천을 위해 가장 중요한 제약은?",
    options: ["월 임대료", "보행 유입", "주차", "경쟁 점포 수"],
  },
];

export const savedSignals = [
  "소자본 배달선호",
  "주말 체류형 선호",
  "민원 회피 우선",
  "회전율보다 안정성",
];

export const recommendedDistricts = [
  {
    id: "hongdae-backstreet",
    name: "홍대 뒷골목",
    score: 92,
    label: "트래픽-브랜드 적합",
    reason: "젊은 유동층과 야간 체류가 강해 가벼운 외식/주류 업종이 잘 맞습니다.",
  },
  {
    id: "sindaebang-south",
    name: "신대방 남측",
    score: 87,
    label: "안정 매출형",
    reason: "거주 밀집과 배달 반경이 좋아 초기 고정비를 관리하기 쉽습니다.",
  },
  {
    id: "yeoksam-office",
    name: "역삼 오피스권",
    score: 84,
    label: "점심 회전형",
    reason: "점심 피크가 뚜렷해 샌드위치, 분식, 테이크아웃 업종과 궁합이 좋습니다.",
  },
];

export const districts = [
  {
    id: "hongdae-backstreet",
    name: "홍대 뒷골목",
    area: "마포구",
    summary: "야간 체류와 소형 매장 밀도가 높아 실험적인 업종이 먼저 살아남는 곳",
    rent: "중상",
    footfall: "높음",
    fit: "주류, 디저트, 테이크아웃",
    risk: "민원, 회전 부담",
    industries: ["주류", "디저트", "카페", "간편식"],
    metrics: [
      { month: "1월", value: 62 },
      { month: "2월", value: 68 },
      { month: "3월", value: 76 },
      { month: "4월", value: 79 },
      { month: "5월", value: 84 },
      { month: "6월", value: 90 },
    ],
    composition: [
      { name: "유흥/체류", value: 38 },
      { name: "배달", value: 24 },
      { name: "관광", value: 21 },
      { name: "주거", value: 17 },
    ],
  },
  {
    id: "sindaebang-south",
    name: "신대방 남측",
    area: "동작구",
    summary: "주거 밀집과 배달 수요가 탄탄해 고정비를 통제하는 창업에 유리한 곳",
    rent: "중",
    footfall: "중상",
    fit: "배달, 반찬, 분식",
    risk: "브랜드 노출 약함",
    industries: ["배달", "분식", "반찬", "생활서비스"],
    metrics: [
      { month: "1월", value: 71 },
      { month: "2월", value: 73 },
      { month: "3월", value: 75 },
      { month: "4월", value: 77 },
      { month: "5월", value: 80 },
      { month: "6월", value: 82 },
    ],
    composition: [
      { name: "주거", value: 49 },
      { name: "배달", value: 29 },
      { name: "오피스", value: 12 },
      { name: "기타", value: 10 },
    ],
  },
  {
    id: "yeoksam-office",
    name: "역삼 오피스권",
    area: "강남구",
    summary: "점심 피크가 분명하고 직장인 수요가 예측 가능한 표준형 상권",
    rent: "높음",
    footfall: "높음",
    fit: "런치, 커피, 테이크아웃",
    risk: "임대료 압박",
    industries: ["커피", "샌드위치", "분식", "샐러드"],
    metrics: [
      { month: "1월", value: 65 },
      { month: "2월", value: 70 },
      { month: "3월", value: 74 },
      { month: "4월", value: 78 },
      { month: "5월", value: 82 },
      { month: "6월", value: 88 },
    ],
    composition: [
      { name: "오피스", value: 58 },
      { name: "주거", value: 18 },
      { name: "배달", value: 14 },
      { name: "유동", value: 10 },
    ],
  },
];

export const reportBullets = [
  "면적 대비 임대료는 허용 범위 안이지만, 초기 마케팅 예산이 추가로 필요합니다.",
  "점심 회전이 강한 곳보다 배달 반경이 넓은 곳에서 안정성이 높습니다.",
  "업종 후보 중 디저트와 커피는 적합도가 높고, 고주류는 민원 리스크를 주의해야 합니다.",
];

export const prepChecklist = [
  "사업자 등록 준비",
  "보증금 및 인테리어 견적서 비교",
  "배달 플랫폼 수수료 검토",
  "화재 보험과 원상복구 범위 확인",
];

