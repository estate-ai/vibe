import Link from "next/link";
import { ArrowLeft, FileText, Store } from "lucide-react";
import { districts } from "../../_components/fixture/data";
import { LinkButton } from "../../_components/ui/button";
import { MarketCharts } from "../../_components/widget/market-charts";

export default function DistrictDetailPage() {
  const district = districts[0];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 pb-24 sm:px-6">
      <Link
        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-950"
        href="/gpt-5-5-6/map"
      >
        <ArrowLeft aria-hidden="true" size={17} />
        지도 돌아가기
      </Link>
      <section className="mt-5 rounded-lg border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div>
            <p className="text-sm font-bold text-emerald-700">{district.area}</p>
            <h1 className="mt-2 text-3xl font-black tracking-normal sm:text-5xl">{district.name}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600">{district.headline}</p>
          </div>
          <LinkButton href="/gpt-5-5-6/report" tone="accent">
            <FileText aria-hidden="true" size={17} />
            리포트 생성
          </LinkButton>
        </div>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["추천 점수", `${district.match}점`],
            ["일 유동", district.footTraffic],
            ["임대료", district.rent],
            ["매출 흐름", district.sales],
            ["핵심 고객", district.audience],
          ].map(([label, value]) => (
            <div className="rounded-md bg-zinc-50 p-3" key={label}>
              <dt className="text-xs font-bold text-zinc-500">{label}</dt>
              <dd className="mt-1 text-sm font-black">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-5">
        <MarketCharts district={district} />
      </div>

      <section className="mt-5 rounded-lg border border-zinc-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <Store aria-hidden="true" className="text-blue-700" size={20} />
          <h2 className="text-lg font-black">추천 프랜차이즈</h2>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {district.franchises.map((franchise) => (
            <article className="rounded-lg border border-zinc-200 p-4" key={franchise.name}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-zinc-500">{franchise.category}</p>
                  <h3 className="mt-1 text-lg font-black">{franchise.name}</h3>
                </div>
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-black text-blue-700">
                  {franchise.fit}점
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-600">{franchise.note}</p>
              <p className="mt-4 text-sm font-bold">예상 개설비 {franchise.cost}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
