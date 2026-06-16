"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import Link from "next/link";
import { districts } from "../../_components/fixture/data";
import { RiskBar, ScoreBadge, Tag } from "../../_components/ui/Indicators";
import Card, { CardHeader } from "../../_components/ui/Card";
import {
  RentTrendChart,
  BusinessTypeChart,
  PopulationPieChart,
} from "../../_components/ui/Charts";
import AiAgentWidget from "../../_components/widget/AiAgentWidget";

export default function DistrictDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const district = districts.find((d) => d.id === id);
  if (!district) notFound();

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500">
        <Link href="/sonnet-4" className="hover:text-gray-700">
          홈
        </Link>
        <span>/</span>
        <Link href="/sonnet-4/map" className="hover:text-gray-700">
          지도
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{district.name}</span>
      </nav>

      {/* Header */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{district.name}</h1>
              <ScoreBadge score={district.score} size="lg" />
            </div>
            <p className="text-gray-500">{district.region}</p>
            <div className="flex gap-1.5 mt-3 flex-wrap">
              {district.tags.map((t) => (
                <Tag key={t} label={t} color="blue" />
              ))}
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Link
              href={`/sonnet-4/report/${district.id}`}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              AI 리포트 생성
            </Link>
          </div>
        </div>

        <p className="text-gray-600 mt-4 leading-relaxed">{district.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {[
            { label: "평당 임대료", value: `${district.avgRentPer3_3}만원`, sub: "기준: 3.3㎡" },
            {
              label: "월 유동인구",
              value: `${(district.monthlyFootfall / 10000).toFixed(0)}만명`,
              sub: "월평균",
            },
            { label: "3년 생존율", value: `${district.survivalRate}%`, sub: "서울 평균 58%" },
            {
              label: "종합 점수",
              value: `${district.score}점`,
              sub: "100점 만점",
            },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Rent trend chart */}
          <Card>
            <CardHeader
              title="최근 5개년 상업 임대료 변동 추이"
              subtitle="연도별 평균 임대 지출 성장률 (평당 기준)"
            />
            <RentTrendChart data={district.rentTrend} />
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Business type chart */}
            <Card>
              <CardHeader
                title="업종별 월평균 매출"
                subtitle="만원 단위"
              />
              <BusinessTypeChart data={district.businessTypes} />
            </Card>

            {/* Population pie */}
            <Card>
              <CardHeader title="유동인구 연령 구성" subtitle="%" />
              <PopulationPieChart data={district.population} />
            </Card>
          </div>

          {/* Business types table */}
          <Card>
            <CardHeader
              title="업종 분포 및 평균 매출 추정"
              subtitle={`반경 500m 기준`}
            />
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 font-medium text-gray-500">업종</th>
                    <th className="text-right py-2 font-medium text-gray-500">업소 수</th>
                    <th className="text-right py-2 font-medium text-gray-500">
                      월평균 매출
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {district.businessTypes.map((bt) => (
                    <tr key={bt.name} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 font-medium text-gray-800">{bt.name}</td>
                      <td className="text-right py-3 text-gray-600">{bt.count}개</td>
                      <td className="text-right py-3 font-semibold text-gray-900">
                        {bt.avgSales.toLocaleString()}만원
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right: Risk + Franchises + AI */}
        <div className="space-y-6">
          {/* Risk diagnosis */}
          <Card>
            <CardHeader title="⚠️ 입지 리스크 종합 진단" />
            <div className="space-y-4">
              <RiskBar label="임대료 과부하 위험" value={district.rentRisk} />
              <RiskBar label="동종업 경쟁 밀도" value={district.competitionDensity} />
              <RiskBar label="계절성/기후 민감도" value={district.seasonality} />
            </div>
            <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-xs font-medium text-gray-500 mb-1">분석관 한줄 총평</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                {district.rentRisk >= 75
                  ? `팝업스토어 및 유통가 배후 밀집으로 유동인구 안정성은 최상이나, 최근 젠트리피케이션으로 인한 연평균 10% 수준의 임대료 수직 상승이 주요 창업 장벽입니다.`
                  : district.rentRisk >= 50
                    ? `적당한 임대료와 중간 수준의 경쟁으로 안정적인 운영이 가능합니다. 차별화된 서비스로 단골 고객층을 확보하는 전략이 유효합니다.`
                    : `임대료 부담이 적고 경쟁이 낮아 초기 창업자에게 유리한 환경입니다. 꾸준한 마케팅으로 인지도를 쌓아가는 장기 전략을 권장합니다.`}
              </p>
            </div>
          </Card>

          {/* Recommended franchises */}
          <Card>
            <CardHeader title="🏪 추천 프랜차이즈" subtitle="상권 특성에 맞는 브랜드" />
            <div className="space-y-2">
              {district.recommendedFranchises.map((f, idx) => (
                <div
                  key={f}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors cursor-pointer"
                >
                  <span className="w-6 h-6 bg-blue-100 text-blue-700 text-xs font-bold rounded-full flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="font-medium text-gray-800 text-sm">{f}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* AI Agent mini */}
          <Card padding="none">
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">AI</span>
                </div>
                <p className="font-semibold text-gray-900 text-sm">AI 상담 에이전트</p>
              </div>
            </div>
            <div className="h-64">
              <AiAgentWidget initialContext={district.name} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
