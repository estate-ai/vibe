import Link from "next/link";
import { Compass, Award, ArrowRight, BookOpen, Star, HelpCircle, Landmark } from "lucide-react";

export default function MainCurationPage() {
  const articles = [
    {
      title: "성수동 팝업스토어로 보는 2026 오프라인 브랜딩 트렌드",
      desc: "단순한 커피 판매를 넘어 브랜드의 정체성을 파는 공간 기획이 강북 상권에서 큰 성공을 거두는 원인에 대해 알아봅니다.",
      category: "공간 트렌드",
      readTime: "5분",
      views: "1,240회"
    },
    {
      title: "임대료가 싼 상권 vs 권리금이 없는 상권, 초보 창업가의 현명한 선택은?",
      desc: "고정 비용(임대료)과 매몰 비용(권리금)의 완벽한 밸런스를 잡고 손익 분기점을 앞당기는 재무 전략을 조언해 드립니다.",
      category: "재무 가이드",
      readTime: "8분",
      views: "2,150회"
    },
    {
      title: "1인 가구 밀집도가 극도로 높은 대학동·신림동 배달 점포 매출 추이 분석",
      desc: "코로나 이후 소폭 감소했던 배달 전용 매장들이 최근 경기 둔화와 1인 가구 야식 소비 성향이 맞물리며 급반등하는 지표를 밝힙니다.",
      category: "상권 정보",
      readTime: "6분",
      views: "890회"
    },
    {
      title: "프랜차이즈 가맹 계약 전 반드시 짚고 가야 할 핵심 독소조항 3가지",
      desc: "본사의 일방적인 원부자재 인상 조항 및 영업구역 보호 한도 약정을 사전 점검하여 분쟁 리스크를 원천 차단하십시오.",
      category: "법률 상식",
      readTime: "7분",
      views: "1,670회"
    }
  ];

  const trendingReports = [
    { district: "마포구 홍대입구", title: "크레이프 디저트 전문점 상권 보고서", compatibility: "94%" },
    { district: "강남구 신사역", title: "프리미엄 로스터리 에스프레소 카페", compatibility: "89%" },
    { district: "관악구 대학동", title: "가성비 분식·배달전문점 수익 시뮬레이션", compatibility: "97%" }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-10 flex flex-col gap-10">
      
      {/* Visual Hero Banner */}
      <div className="bg-gradient-to-br from-zinc-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-indigo-50 relative overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 -mb-10 w-60 h-60 rounded-full bg-indigo-600/10 blur-2xl" />

        <div className="max-w-2xl flex flex-col gap-4 relative z-10">
          <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase">
            G9 Commercial intelligence portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            데이터와 AI가 설계하는<br />나만의 창업 나침반
          </h1>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            나의 창업 예산과 업종 선호도를 5개 질문으로 진단하여 &apos;User Tower&apos; 성향을 정밀 분석하고, 서울 핵심 상권의 매출 및 유동인구 지표를 기반으로 최적의 매장 입지를 제안받으세요.
          </p>

          <div className="flex flex-wrap gap-3.5 mt-4">
            <Link
              href="/gemini-9/onboarding"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 text-sm font-bold text-white hover:bg-indigo-700 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md shadow-indigo-900/10"
            >
              1분 창업 성향 분석 시작
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/gemini-9/map"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-800/40 px-6 text-sm font-bold text-zinc-200 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              지도에서 바로 검색하기
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:border-zinc-300 transition-colors">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 mb-4.5">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-zinc-950">1단계. 창업 성향 분석</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              자본금 규모, 선호 운영 방식(직접 vs 오토), 회피하고 싶은 리스크 등을 입력해 나의 창업 페르소나를 도출합니다.
            </p>
          </div>
          <Link href="/gemini-9/onboarding" className="mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
            진행하러 가기
            <ChevronRightIcon />
          </Link>
        </div>

        <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:border-zinc-300 transition-colors">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 mb-4.5">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-zinc-950">2단계. 상권 매칭 지도</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              서울 주요 상권의 5년 생존율, 평균 월세 정보, 시간대 유동 인구를 인터랙티브 SVG 맵으로 탐색하고 AI 상담 에이전트와 대화해보세요.
            </p>
          </div>
          <Link href="/gemini-9/map" className="mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
            탐색하러 가기
            <ChevronRightIcon />
          </Link>
        </div>

        <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:border-zinc-300 transition-colors">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 mb-4.5">
              <Landmark className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-zinc-950">3단계. 금융 조회 & 인허가 케어</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              신용등급별 소상공인 대출 한도 계산, 의무 소방 화재보험료 월액 산출, 10단계 인허가 개업 체크리스트를 연동 관리하세요.
            </p>
          </div>
          <Link href="/gemini-9/mypage" className="mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
            관리하러 가기
            <ChevronRightIcon />
          </Link>
        </div>
      </div>

      {/* Main Grid: Articles vs Trending Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-t border-zinc-200 pt-8">
        
        {/* Curated Articles (Span 2) */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-indigo-600" />
            초보 창업가가 알아야 할 필독 지식 큐레이션
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {articles.map((art, idx) => (
              <div
                key={idx}
                className="bg-white border border-zinc-200 hover:border-zinc-300 rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
                    {art.category}
                  </span>
                  <h4 className="font-bold text-zinc-950 text-xs sm:text-sm mt-2.5 leading-snug line-clamp-2">
                    {art.title}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-2 line-clamp-3 leading-relaxed">
                    {art.desc}
                  </p>
                </div>

                <div className="flex justify-between items-center text-[10px] text-zinc-400 font-semibold border-t border-zinc-100 pt-3 mt-4">
                  <span>읽기 {art.readTime}</span>
                  <span>조회 {art.views}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Trending Reports (Span 1) */}
        <div className="flex flex-col gap-5">
          <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
            <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
            실시간 실시간 인기 리포트
          </h2>

          <div className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-sm flex flex-col gap-3.5">
            {trendingReports.map((tr, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 border border-zinc-150 rounded-2xl hover:bg-zinc-50 transition-colors"
              >
                <div>
                  <span className="text-[10px] font-bold text-zinc-400">{tr.district}</span>
                  <h4 className="font-bold text-zinc-950 text-xs sm:text-sm mt-0.5">{tr.title}</h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-zinc-400">성향 부합도</span>
                  <p className="text-xs font-black text-indigo-600 mt-0.5">{tr.compatibility}</p>
                </div>
              </div>
            ))}
            
            <div className="p-3 bg-zinc-50 rounded-2xl flex items-start gap-2 text-[10px] leading-relaxed text-zinc-500 font-semibold">
              <HelpCircle className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5" />
              <span>* 실시간 통계는 마포, 성동, 강남 상권을 조회한 예비 창업가들의 타겟 업종 분포 데이터를 집계해 매 시각 0분에 갱신됩니다.</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

// Icon helper
function ChevronRightIcon() {
  return <ArrowRight className="h-3.5 w-3.5 ml-0.5" />;
}
