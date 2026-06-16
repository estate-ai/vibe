# 상권나침반 — sonnet-4

> **AI 기반 상권 분석 및 창업 지원 서비스**

## 프로젝트 소개

상권나침반은 창업을 준비하는 사람들이 데이터 기반으로 최적의 상권을 찾을 수 있도록 돕는 AI 상권 분석 서비스입니다. PLANNING.md에 정의된 사용자 플로우를 충실히 구현했으며, 실제 서비스와 유사한 UX를 제공합니다.

## 페이지 구성

| 경로 | 설명 |
|------|------|
| `/sonnet-4` | 메인 홈 — 큐레이션 아티클 + 추천 상권 TOP3 |
| `/sonnet-4/onboarding` | 성향 설문 (5가지 질문) → AI 페르소나 분석 → 상권 추천 |
| `/sonnet-4/map` | 시뮬레이션 지도 — 상권 핀 + 필터링 + AI 에이전트 패널 |
| `/sonnet-4/district/[id]` | 상권 상세 — 임대료 추이 차트, 업종 분석, 리스크 진단 |
| `/sonnet-4/report/[id]` | AI 리포트 생성 — 채팅 기반 맞춤 보고서 작성 |
| `/sonnet-4/mypage` | 개인 페이지 — 리포트 관리, 창업 캘린더, 준비 체크리스트, 대출 정보 |

## 주요 기능

### 1. 성향 분석 온보딩
- 5가지 질문(기피 손님 유형, 근무 패턴, 비즈니스 모델, 예산, 타겟 고객)
- 답변 조합으로 6가지 페르소나 중 매칭 (소자본 배달선호형, MZ 감성 팝업형, 안정중시 로컬형 등)
- 페르소나 기반 TOP 3 상권 추천

### 2. 지도 기반 상권 탐색
- 서울 주요 상권 6곳 핀 표시 (성수동, 망원동, 홍대, 문래동, 이태원, 노량진)
- 종합 점수별 색상 구분 핀
- 검색/필터 사이드바 + 상권 상세 정보 패널
- 우측 AI 에이전트 접이식 패널 (PLANNING.md 2안 방식)

### 3. 상권 상세 분석
- 최근 5개년 임대료 변동 추이 (Recharts LineChart)
- 업종별 월평균 매출 (Recharts BarChart)
- 유동인구 연령 구성 (Recharts PieChart)
- 입지 리스크 3종 진단 (임대료 과부하, 경쟁 밀도, 계절성)
- 추천 프랜차이즈 목록
- AI 상담 에이전트 (인라인)

### 4. AI 리포트 생성
- 채팅 인터페이스로 상권 분석 대화
- "리포트 생성" 입력 시 구조화된 마크다운 리포트 생성
- 저장 기능 (UI 구현)

### 5. 개인 페이지
- 생성한 리포트 목록 관리
- 창업 캘린더 (이벤트 타입별 색상 구분)
- 창업 준비 체크리스트 (카테고리별, 진행률 표시)
- 소상공인 정책금융 4종 안내

## 기술 스택

- **Framework**: Next.js (App Router)
- **언어**: TypeScript
- **스타일**: Tailwind CSS
- **차트**: Recharts
- **아이콘**: 인라인 SVG (외부 의존성 최소화)

## 디자인 원칙

- 라이트 모드 전용
- 불필요한 그라데이션 배제
- 일관된 blue-600 accent color
- gray-50 배경 + white 카드 패턴
- 모든 interactive 요소에 hover transition 적용

## 폴더 구조

```
sonnet-4/
├── _components/
│   ├── fixture/
│   │   └── data.ts          # 상권, 기사, 리포트 더미 데이터
│   ├── ui/
│   │   ├── Button.tsx        # 공통 버튼
│   │   ├── Card.tsx          # 카드 컴포넌트
│   │   ├── Charts.tsx        # Recharts 차트 3종
│   │   ├── Indicators.tsx    # RiskBar, ScoreBadge, Tag
│   │   └── Navbar.tsx        # 상단 내비게이션
│   └── widget/
│       ├── AiAgentWidget.tsx # AI 채팅 에이전트
│       └── DistrictCard.tsx  # 상권 카드
├── district/[id]/page.tsx    # 상권 상세
├── map/page.tsx              # 지도
├── mypage/page.tsx           # 개인 페이지
├── onboarding/page.tsx       # 성향 설문
├── report/[id]/page.tsx      # AI 리포트
├── layout.tsx
└── page.tsx                  # 메인 홈
```

## 데이터

모든 데이터는 `_components/fixture/data.ts`에 정의된 더미 데이터입니다. 실제 외부 API 없이 실사용과 유사한 UX를 구현했습니다.

---

Made with Claude Sonnet 4 ✨
