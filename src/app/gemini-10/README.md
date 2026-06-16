# GEMINI-10 MINIMALIST DISTRICT FINDER & ANALYTICS

`gemini-10`은 Next.js 16과 React 19 기반의 정밀 상권 매칭 및 AI 분석 지원 서비스입니다.

## 1. 디자인 철학 및 테마
사용자의 요청에 맞추어 **극도의 미니멀리즘(Pure Minimalism)**과 **에디토리얼 타이포그래피(Swiss Tech Grid Style)**을 적용했습니다.

- **Zero Gradients**: 그라데이션을 전혀 사용하지 않고 플랫한 컬러 테크닉으로 견고함을 유도합니다.
- **Zero Unnecessary Rounding**: `rounded-none`(100% 직각)과 `rounded-sm` 수준의 곡률만을 채택하여 구조적인 안정성과 프로페셔널한 느낌을 강조합니다.
- **Electric Cobalt Blue Highlight**: 차갑고 시크한 화이트/그레이 백그라운드 위에서 `#2563eb` 색상을 핵심 액션과 포인터 상태에 적용하여 직관적인 피드백을 제공합니다.
- **High-Contrast Borders**: 두꺼운 테두리(`border-2 border-zinc-950`)와 얇은 경계선을 적재적소에 배치하여 구조가 한눈에 들어오는 그리드를 설계했습니다.

## 2. 제공 기능
1. **INDEX**: 프로젝트 소개 및 주요 창업 리포트 칼럼 큐레이션 제공.
2. **ONBOARDING**: 5개 다지선다 질문을 거쳐 본인의 자금력, 성향, 타겟 연령을 매핑하여 4가지 유형의 `User Tower` 형성. 결과에 따라 지도 검색 탭에 파라미터 자동 연동.
3. **MAP SEARCH**: 서울 주요 6대 핵심 행정동 상권(마포, 강남, 성동, 관악, 종로, 영등포)의 인터랙티브 SVG 맵 제공 및 임대료/생존율 기반 맞춤형 필터링.
4. **AI CONSULT**: 해당 상권의 경쟁 환경과 월세 인상 리스크를 실시간 피드백하는 채팅 모듈 연동.
5. **AI REPORT**: SWOT 분석 및 자본금 배정 비율 테이블이 포함된 상세 분석 보고서 제공. 브라우저 인쇄 모달을 최적화하여 인쇄(Print PDF) 기능 지원.
6. **MY WORKSPACE**: 보관함 기능, 창업 체크리스트, 예산 심사 및 화재보험 산출기 탑재.

## 3. 폴더 구조
```
src/app/gemini-10/
├── README.md
├── layout.tsx
├── page.tsx
├── main/
│   └── page.tsx
├── onboarding/
│   └── page.tsx
├── map/
│   └── page.tsx
├── report/
│   └── page.tsx
├── mypage/
│   └── page.tsx
└── _components/
    ├── fixture/
    │   └── data.ts        # 온보딩 질문, 상권 시뮬레이션 데이터, 보관함 초기값
    └── widget/
        ├── Header.tsx     # Swiss grid 레이아웃 네비게이션 헤더
        ├── OnboardingWidget.tsx
        ├── MapWidget.tsx
        ├── DistrictDetailWidget.tsx
        ├── AIAgentWidget.tsx
        ├── ReportWidget.tsx
        └── MyPageWidget.tsx
```
