'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  
  
} from 'recharts';
import { ArrowLeft, Printer, FileText, ShieldAlert, Sparkles } from 'lucide-react';
import { DISTRICTS, District, FRANCHISES } from '../_components/fixture/mockData';
import { Button } from '../_components/ui/Button';

// Mock report data trends based on selected district
const generateTrendsData = (districtName: string) => {
  const baseSales = districtName === '한남동' ? 6000 : districtName === '여의도동' ? 7000 : districtName === '성수동' ? 4500 : districtName === '대치동' ? 5200 : 2500;
  
  return [
    { month: '25.07', sales: baseSales - 120, growth: 1.2 },
    { month: '25.08', sales: baseSales - 80, growth: 1.5 },
    { month: '25.09', sales: baseSales + 40, growth: 2.1 },
    { month: '25.10', sales: baseSales - 30, growth: 1.8 },
    { month: '25.11', sales: baseSales + 110, growth: 2.5 },
    { month: '25.12', sales: baseSales + 300, growth: 3.4 }, // Winter peak
    { month: '26.01', sales: baseSales + 150, growth: 2.9 },
    { month: '26.02', sales: baseSales + 80, growth: 2.6 },
    { month: '26.03', sales: baseSales + 190, growth: 3.1 },
    { month: '26.04', sales: baseSales + 240, growth: 3.8 },
    { month: '26.05', sales: baseSales + 400, growth: 4.5 }, // Spring peak
    { month: '26.06', sales: baseSales + 480, growth: 4.8 },
  ];
};

const generateDemographicsData = (districtName: string) => {
  if (districtName === '성수동' || districtName === '홍대/서교동') {
    return [
      { age: '10대', percentage: 12, salesRate: 15 },
      { age: '20대', percentage: 42, salesRate: 48 }, // Young dominant
      { age: '30대', percentage: 28, salesRate: 25 },
      { age: '40대', percentage: 11, salesRate: 8 },
      { age: '50대이상', percentage: 7, salesRate: 4 },
    ];
  }
  if (districtName === '한남동') {
    return [
      { age: '10대', percentage: 4, salesRate: 2 },
      { age: '20대', percentage: 31, salesRate: 35 },
      { age: '30대', percentage: 38, salesRate: 40 }, // 30s dominant
      { age: '40대', percentage: 18, salesRate: 17 },
      { age: '50대이상', percentage: 9, salesRate: 6 },
    ];
  }
  if (districtName === '여의도동') {
    return [
      { age: '10대', percentage: 2, salesRate: 1 },
      { age: '20대', percentage: 22, salesRate: 24 },
      { age: '30대', percentage: 40, salesRate: 42 }, // Prime workforce
      { age: '40대', percentage: 24, salesRate: 23 },
      { age: '50대이상', percentage: 12, salesRate: 10 },
    ];
  }
  if (districtName === '대치동') {
    return [
      { age: '10대', percentage: 26, salesRate: 22 }, // Students
      { age: '20대', percentage: 14, salesRate: 12 },
      { age: '30대', percentage: 18, salesRate: 16 },
      { age: '40대', percentage: 32, salesRate: 40 }, // Parents purchasing
      { age: '50대이상', percentage: 10, salesRate: 10 },
    ];
  }
  // Sillim-dong / default
  return [
    { age: '10대', percentage: 8, salesRate: 6 },
    { age: '20대', percentage: 48, salesRate: 52 }, // 20s 1-person households dominant
    { age: '30대', percentage: 25, salesRate: 26 },
    { age: '40대', percentage: 11, salesRate: 10 },
    { age: '50대이상', percentage: 8, salesRate: 6 },
  ];
};

function ReportPageContent() {
  const searchParams = useSearchParams();
  const qDistrict = searchParams.get("district");
  const [district, setDistrict] = useState<District | null>(() => {
    if (qDistrict) {
      return DISTRICTS.find((d) => d.id === qDistrict) || DISTRICTS[0];
    }
    return DISTRICTS[0];
  });

  if (!district) return null;

  const trendData = generateTrendsData(district.name);
  const demographicData = generateDemographicsData(district.name);

  const matchingFranchises = FRANCHISES.filter((f) =>
    f.matchingDistricts.includes(district.name)
  );

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="flex-1 bg-zinc-50 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {/* Navigation & Controls header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 pb-4">
          <Link
            href="/gemini-13/map"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-indigo-600 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> 상권지도로 돌아가기
          </Link>
          <div className="flex items-center gap-2">
            <select
              value={district.id}
              onChange={(e) => {
                const found = DISTRICTS.find((d) => d.id === e.target.value);
                if (found) setDistrict(found);
              }}
              className="px-3 py-1.5 text-xs border border-zinc-200 rounded-md bg-white text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-600 focus:border-indigo-600"
            >
              {DISTRICTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} 분석서
                </option>
              ))}
            </select>
            <Button variant="outline" size="sm" onClick={handlePrint} className="flex items-center gap-1.5 bg-white text-xs">
              <Printer className="w-3.5 h-3.5" /> 인쇄 / PDF 저장
            </Button>
          </div>
        </div>

        {/* The Paper Document */}
        <article className="bg-white border border-zinc-200/80 p-8 sm:p-12 rounded-xl flex flex-col gap-10 shadow-sm print:border-none print:shadow-none print:p-0">
          
          {/* Document Header */}
          <header className="flex justify-between items-start border-b-2 border-zinc-900 pb-6">
            <div className="flex flex-col gap-1 text-left">
              <div className="flex items-center gap-2 text-xs text-indigo-600 font-bold tracking-wider uppercase">
                <FileText className="w-4 h-4" />
                <span>COMMERCIAL REGION ANALYSIS REPORT</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight mt-1">
                서울시 {district.name} 행정동 분석서
              </h1>
              <p className="text-xs text-zinc-400 mt-0.5">분석 시각: 2026년 06월 16일 | AI 에이전트: Gemini-13 v1.0</p>
            </div>
            <div className="text-right flex flex-col items-end">
              <span className="text-xs font-bold text-zinc-400 font-mono tracking-widest uppercase">GRADE</span>
              <span className="text-2xl font-black text-indigo-600 font-mono">A+</span>
            </div>
          </header>

          {/* I. Executive Summary */}
          <section className="flex flex-col gap-4 text-left">
            <h2 className="text-xs font-extrabold text-zinc-900 uppercase tracking-widest border-l-4 border-indigo-600 pl-3">
              I. 종합 분석 요약 (Executive Summary)
            </h2>
            <div className="bg-zinc-50 p-5 rounded-lg border border-zinc-150 flex flex-col gap-4">
              <p className="text-xs text-zinc-600 leading-relaxed">
                해당 지역인 <span className="font-semibold text-zinc-900">{district.name}</span> 상권은 서울의 주요 상업/사무/문화 집적 지구로서, 
                최근 분기 매출 성장률 <span className="font-semibold text-indigo-600">+{district.growthTrend}%</span>로 견조한 상승세를 보이고 있습니다.
                {district.name === '성수동' && ' 2030 영타겟 비중이 타 권역에 비해 압도적이며, 팝업 및 감성 F&B 브랜드 입지로서 브랜드 인지도 제고와 매출 견인을 동시에 충족할 수 있습니다.'}
                {district.name === '한남동' && ' 객단가가 매우 높은 고급 다이닝 및 스페셜티 브랜드의 안착이 쉽고 배후 고소득 주거지역의 확실한 소득 탄력성을 가집니다.'}
                {district.name === '신림동' && ' 전형적인 소자본 밀착 상권으로 배달 및 무인 자동화 창업의 효율성이 극대화되며, 가격 경쟁력 및 신속성이 경쟁의 핵심입니다.'}
                {district.name === '여의도동' && ' 주중 직장인 특수 상권으로 높은 임대료 수준을 강력한 주중 매출로 방어하나, 주말 집객 결손을 보완할 서브 서비스 모델이 필요합니다.'}
                {district.name === '대치동' && ' 학부모 및 학생 타겟 F&B 및 교육 밀착 서비스 수요가 공고하여, 꾸준한 테이블 회전과 고정적인 학기별 매출 기반을 보장합니다.'}
              </p>
              <div className="grid grid-cols-3 gap-4 border-t border-zinc-200/60 pt-4 mt-1">
                <div>
                  <span className="text-[10px] text-zinc-400 font-semibold block uppercase">평균 월매출</span>
                  <span className="text-sm font-extrabold text-zinc-900 font-mono mt-0.5 inline-block">{district.monthlySales.toLocaleString()}만원</span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 font-semibold block uppercase">영업 점포 밀도</span>
                  <span className="text-sm font-extrabold text-zinc-900 font-mono mt-0.5 inline-block">{district.operatingDensity}개/만㎡</span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 font-semibold block uppercase">3개년 생존율</span>
                  <span className="text-sm font-extrabold text-zinc-900 font-mono mt-0.5 inline-block">{district.survivalRate}%</span>
                </div>
              </div>
            </div>
          </section>

          {/* II. Charts & Numerical Visualizations */}
          <section className="flex flex-col gap-6 text-left">
            <h2 className="text-xs font-extrabold text-zinc-900 uppercase tracking-widest border-l-4 border-indigo-600 pl-3">
              II. 매출 및 인구 통계 분석 (Visual Analytics)
            </h2>
            
            {/* Chart 1: 12-Month Sales Trend */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-semibold text-zinc-800 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                최근 12개월 월별 매출액 추이 (단위: 만 원)
              </h3>
              <div className="w-full h-64 border border-zinc-200 rounded-lg p-3 bg-white">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f4" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#a1a1aa" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#a1a1aa" />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line
                      name="평균 매출액"
                      type="monotone"
                      dataKey="sales"
                      stroke="#4f46e5"
                      strokeWidth={2.5}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Demographic Sales Distribution */}
            <div className="grid md:grid-cols-2 gap-6 mt-2">
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-semibold text-zinc-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                  연령대별 인구 분포 vs 실제 결제 기여도 (%)
                </h3>
                <div className="w-full h-60 border border-zinc-200 rounded-lg p-3 bg-white">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={demographicData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f4" />
                      <XAxis dataKey="age" tick={{ fontSize: 10 }} stroke="#a1a1aa" />
                      <YAxis tick={{ fontSize: 10 }} stroke="#a1a1aa" />
                      <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar name="상주 인구비율" dataKey="percentage" fill="#cbd5e1" radius={[2, 2, 0, 0]} />
                      <Bar name="매출 결제비율" dataKey="salesRate" fill="#4f46e5" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* District Profile Factors Card */}
              <div className="border border-zinc-200 rounded-lg p-5 bg-zinc-50/50 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">핵심 타겟 프로파일링</h4>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {district.targetDemographics.map((dem, idx) => (
                      <span key={idx} className="text-xs bg-white border border-zinc-200 text-zinc-800 font-semibold px-2.5 py-1 rounded-sm">
                        {dem}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">권장 업종 카테고리</h4>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {district.bestSectors.map((sec, idx) => (
                      <span key={idx} className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold px-2.5 py-1 rounded-sm">
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-zinc-200/60 pt-4 text-xs text-zinc-500 leading-relaxed">
                  결제 비중이 높은 핵심 연령대와 권장 업종 매칭 시너지가 <span className="font-bold text-zinc-800">89.4%</span>의 창업 부합 지표를 형성하고 있습니다.
                </div>
              </div>
            </div>
          </section>

          {/* III. Franchise Matchmaker & Capital Analysis */}
          <section className="flex flex-col gap-4 text-left">
            <h2 className="text-xs font-extrabold text-zinc-900 uppercase tracking-widest border-l-4 border-indigo-600 pl-3">
              III. 추천 프랜차이즈 및 예산 검토 (Financial Feasibility)
            </h2>
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-600 font-semibold">
                    <th className="p-3">추천 브랜드</th>
                    <th className="p-3">업종 분류</th>
                    <th className="p-3 text-right">가맹비 (평균)</th>
                    <th className="p-3 text-right">최소 평수</th>
                    <th className="p-3 text-right">상권 매칭률</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  {matchingFranchises.map((franchise) => (
                    <tr key={franchise.id} className="hover:bg-zinc-50/50">
                      <td className="p-3 font-semibold text-zinc-900">{franchise.name}</td>
                      <td className="p-3">{franchise.category}</td>
                      <td className="p-3 text-right font-mono">{(franchise.startupCost / 10000).toFixed(1)}억 원</td>
                      <td className="p-3 text-right font-mono">{franchise.minSpace}㎡</td>
                      <td className="p-3 text-right font-semibold text-indigo-600">최상 (Very Good)</td>
                    </tr>
                  ))}
                  {matchingFranchises.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-zinc-400 font-medium">
                        이 상권에 대한 특별 매칭 프랜차이즈가 없습니다. AI 에이전트에 문의하세요.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* IV. AI Agent Strategic Advisory */}
          <section className="flex flex-col gap-4 text-left">
            <h2 className="text-xs font-extrabold text-zinc-900 uppercase tracking-widest border-l-4 border-indigo-600 pl-3">
              IV. AI 창업 전략 권고안 (Strategic Advice)
            </h2>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 border border-zinc-200 rounded-lg p-5 bg-white flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                  <Sparkles className="w-4 h-4" />
                  <span>기회 요인 (Opportunities)</span>
                </div>
                <ul className="text-xs text-zinc-500 flex flex-col gap-1.5 list-disc pl-4 mt-2">
                  <li>평균 매출액 성장세 및 권역 전체 활성화 지표 안정적 유지</li>
                  <li>배후 직장인 및 영타겟 유입 지속으로 고단가 매출 유치 용이</li>
                  <li>모바일 검색 및 소셜 바이럴 친화도가 매우 높아 마케팅 성과 높음</li>
                </ul>
              </div>

              <div className="flex-1 border border-zinc-200 rounded-lg p-5 bg-white flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600">
                  <ShieldAlert className="w-4 h-4" />
                  <span>위험 요인 (Threats)</span>
                </div>
                <ul className="text-xs text-zinc-500 flex flex-col gap-1.5 list-disc pl-4 mt-2">
                  <li>높은 보증금 및 월 권리금 인플레이션 압박으로 초기 BEP 달성 부담</li>
                  <li>동종 업계 밀도 ({district.operatingDensity}개/만㎡)로 인한 치열한 고객 유치 경쟁</li>
                  <li>주말 특성 혹은 계절적 유동 요인으로 인한 요일별 매출 편차 발생 우려</li>
                </ul>
              </div>
            </div>
          </section>
          
          <footer className="border-t border-zinc-200 pt-6 flex justify-between items-center text-[10px] text-zinc-400">
            <span>본 보고서는 AI 분석 결과물로서 법적 책임을 지지 않습니다.</span>
            <span>VIBE DISTRICT RESEARCH LAB</span>
          </footer>
        </article>
      </div>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="p-8 text-zinc-500 font-sans">보고서를 생성하고 가공하는 중...</div>}>
      <ReportPageContent />
    </Suspense>
  );
}
