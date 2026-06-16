# GEMINI-11 지능형 상권 매핑 & 창업 플래너 대시보드

이 프로젝트는 `PLANNING.md` 및 `AGENTS.md` 지침에 따라 구축된 지능형 상권 분석 및 모의 예비 창업 지원 대시보드입니다.

---

## 🎨 디자인 시스템 및 기획 요구사항 준수 사항

1. **불필요한 그라데이션 금지 (No Gradients)**
   - 모든 색상은 플랫(Flat)한 모노톤 컬러 및 단색 포인트 컬러만 활용하여 시각적 혼선을 제거하고 정교한 설계도면 느낌의 엔지니어링 미니멀리즘 테마를 확보하였습니다.
2. **불필요한 Rounded 모서리 배제 (Sharp Geometric Aesthetic)**
   - 극단적인 미니멀리즘을 위해 테두리 모서리는 모두 날카로운 직각(`rounded-none` 또는 `rounded-sm`)으로 통일하여 격자 및 프레임 형태의 현대적 테크니컬 대시보드 감성을 제공합니다.
3. **포인트 컬러 활성화 (Accent Colors)**
   - 전체적으로 차분한 오프화이트/블랙 레이아웃 베이스에 강렬한 일렉트릭 블루(Electric Blue)와 세이프티 오렌지(Safety Orange)를 전략적 UI 활성 상태, 데이터 차트 메인 흐름, 그리고 핵심 콜 투 액션(CTA) 버튼에 집중 부여했습니다.
4. **몰입형 지도 UI (Immersive Map UI)**
   - `/map` 페이지에서는 화면 전체 뷰포트를 채우는 벡터 SVG 커스텀 맵 캔버스를 구축하였습니다. 사용자가 서울시 주요 행정동 폴리곤을 마우스로 호버 및 클릭함에 따라 즉각적으로 레이아웃과 데이터 위젯(연령대, 시간대 유동인구 차트)이 연계 변경되어 실제 상업 GIS 분석 도구를 사용하는 듯한 최상의 입동 경험을 제공합니다.

---

## 📂 폴더 및 페이지 구조

모든 리소스는 `src/app/gemini-11` 내부에서 독립적으로 기능하도록 설계되었습니다.

- `/src/app/gemini-11/`
  - `page.tsx`: 큐레이션 자료 및 핵심 서비스 진입 채널을 표시하는 메인 랜딩 페이지.
  - `layout.tsx`: G11 전용 상단 미니멀 네비게이션 헤더 및 하단 상태 바 래퍼.
  - `README.md`: 프로젝트 명세서.
  - `onboarding/page.tsx`: 예산, 형태, 기피 리스크 문항을 통해 'User Tower' 성향을 결정하고 맞춤 추천 상권/업종을 도출하는 진단 페이지.
  - `map/page.tsx`: SVG 기반 몰입형 지도 및 RAG AI 상담원 채팅창, Recharts 통계 차트 일체형 워크스페이스.
  - `report/page.tsx`: 리포트 출력(Print) 모드 및 상세 매출 추이 면적 차트를 탑재한 종합 컨설팅 보고서 페이지.
  - `mypage/page.tsx`: 저장한 보고서 보관 및 창업 준비 마일스톤 체크리스트, 소상공인 대출 한도 조회, 화재 보험료 시뮬레이션 위젯 집약 페이지.
  - `_components/`
    - `ui/index.tsx`: 직각 테두리(`border-2 border-black rounded-none`)의 공통 UI 라이브러리 (Button, Card, Input, Badge, Tabs 등).
    - `fixture/data.ts`: 행정동 지표 데이터, FAQ RAG 프리셋 및 가상 뉴스 아티클 데이터셋.

---

## 🛠️ 적용 기술 및 스펙

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS v4, Lucide Icons
- **Animation**: Framer Motion
- **Data Visualization**: Recharts (AreaChart, BarChart, LineChart)
