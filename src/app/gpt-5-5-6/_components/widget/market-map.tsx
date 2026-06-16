"use client";

import Link from "next/link";
import { ArrowRight, Bot, Building2, Filter, LocateFixed, Search, Store } from "lucide-react";
import { useMemo, useState } from "react";
import { districts } from "../fixture/data";
import { Button, LinkButton } from "../ui/button";

const budgets = ["9천만 이하", "1억대", "2억대", "성장성 우선"];
const targets = ["직장인", "1-2인 가구", "가족", "트렌드 탐색층"];

export function MarketMap() {
  const [selectedId, setSelectedId] = useState(districts[0].id);
  const [budget, setBudget] = useState("2억대");
  const [target, setTarget] = useState("직장인");
  const selected = useMemo(
    () => districts.find((district) => district.id === selectedId) ?? districts[0],
    [selectedId],
  );

  return (
    <main className="min-h-[calc(100vh-4rem)] pb-16 md:pb-0">
      <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-[360px_minmax(0,1fr)_340px]">
        <aside className="border-b border-zinc-200 bg-white p-4 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">상권 찾기</h1>
              <p className="mt-1 text-sm text-zinc-500">길찾기처럼 조건을 넣고 후보지를 좁힙니다.</p>
            </div>
            <span className="grid size-10 place-items-center rounded-md bg-zinc-100">
              <Filter aria-hidden="true" size={20} />
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <label className="block">
              <span className="text-sm font-semibold">예상 투자금</span>
              <select
                className="mt-2 h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-zinc-950"
                onChange={(event) => setBudget(event.target.value)}
                value={budget}
              >
                {budgets.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold">핵심 타겟</span>
              <select
                className="mt-2 h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-zinc-950"
                onChange={(event) => setTarget(event.target.value)}
                value={target}
              >
                {targets.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold">업종 키워드</span>
              <div className="mt-2 flex h-11 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3">
                <Search aria-hidden="true" className="text-zinc-400" size={18} />
                <input
                  className="min-w-0 flex-1 text-sm outline-none"
                  defaultValue="테이크아웃 커피, 샐러드"
                />
              </div>
            </label>
            <Button className="w-full" tone="accent">
              <LocateFixed aria-hidden="true" size={18} />
              조건으로 다시 추천
            </Button>
          </div>

          <div className="mt-6 space-y-3">
            {districts.map((district) => (
              <button
                className={[
                  "w-full rounded-lg border p-3 text-left transition-colors",
                  selectedId === district.id
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50",
                ].join(" ")}
                key={district.id}
                onClick={() => setSelectedId(district.id)}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-bold">{district.name}</span>
                  <span
                    className={[
                      "rounded-md px-2 py-1 text-xs font-bold",
                      selectedId === district.id ? "bg-white/15" : "bg-emerald-50 text-emerald-700",
                    ].join(" ")}
                  >
                    {district.match}
                  </span>
                </span>
                <span
                  className={[
                    "mt-1 block text-sm",
                    selectedId === district.id ? "text-zinc-300" : "text-zinc-500",
                  ].join(" ")}
                >
                  {district.area}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="relative min-h-[560px] overflow-hidden bg-[#dde7dd]">
          <div className="absolute inset-0">
            <div className="absolute left-[10%] top-[18%] h-[1px] w-[90%] rotate-12 bg-white/80" />
            <div className="absolute left-[4%] top-[54%] h-[1px] w-[105%] -rotate-6 bg-white/90" />
            <div className="absolute left-[38%] top-0 h-full w-[1px] rotate-6 bg-white/80" />
            <div className="absolute left-[66%] top-0 h-full w-[1px] -rotate-12 bg-white/70" />
            <div className="absolute left-[8%] top-[62%] h-24 w-48 rounded-full bg-[#c5d7cd]" />
            <div className="absolute right-[12%] top-[20%] h-28 w-56 rounded-full bg-[#cbd9e3]" />
            <div className="absolute bottom-[12%] right-[22%] h-24 w-40 rounded-full bg-[#d9d2bc]" />
          </div>
          <div className="absolute left-4 top-4 rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
            <p className="text-xs font-bold text-zinc-500">추천 조건</p>
            <p className="mt-1 text-sm font-semibold">
              {budget} · {target}
            </p>
          </div>
          {districts.map((district) => (
            <button
              aria-label={`${district.name} 선택`}
              className={[
                "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white shadow-lg transition-transform hover:scale-105",
                selectedId === district.id ? "size-16 bg-zinc-950 text-white" : "size-12 bg-white text-zinc-950",
              ].join(" ")}
              key={district.id}
              onClick={() => setSelectedId(district.id)}
              style={{ left: `${district.coordinates.x}%`, top: `${district.coordinates.y}%` }}
            >
              <span className="text-sm font-black">{district.match}</span>
            </button>
          ))}
          <div className="absolute bottom-4 left-4 right-4 max-w-xl rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-emerald-700">AI 추천 1순위</p>
                <h2 className="mt-1 text-2xl font-black">{selected.name}</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{selected.headline}</p>
              </div>
              <Store aria-hidden="true" className="shrink-0 text-zinc-400" size={26} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {selected.keywords.map((keyword) => (
                <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-bold" key={keyword}>
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </section>

        <aside className="border-t border-zinc-200 bg-white p-4 lg:border-l lg:border-t-0">
          <div className="rounded-lg border border-zinc-200 p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-md bg-blue-50 text-blue-700">
                <Building2 aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="font-bold">{selected.name}</h2>
                <p className="text-sm text-zinc-500">{selected.area}</p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">유동</dt>
                <dd className="mt-1 font-bold">{selected.footTraffic}</dd>
              </div>
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">임대료</dt>
                <dd className="mt-1 font-bold">{selected.rent}</dd>
              </div>
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">생존률</dt>
                <dd className="mt-1 font-bold">{selected.survival}%</dd>
              </div>
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">동종</dt>
                <dd className="mt-1 font-bold">{selected.density}</dd>
              </div>
            </dl>
            <LinkButton className="mt-4 w-full" href="/gpt-5-5-6/district/gangnam-station">
              상권 상세 보기
              <ArrowRight aria-hidden="true" size={17} />
            </LinkButton>
          </div>

          <div className="mt-4 rounded-lg border border-zinc-200 p-4">
            <div className="flex items-center gap-2">
              <Bot aria-hidden="true" className="text-emerald-700" size={20} />
              <h2 className="font-bold">AI 에이전트</h2>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <p className="rounded-lg bg-zinc-100 p-3 leading-6 text-zinc-700">
                {selected.name}은 {selected.audience} 중심입니다. 업종은{" "}
                {selected.categories[0].name}을 먼저 검토하고, 임대료 방어선은 월 매출 17% 이하로 두세요.
              </p>
              <p className="rounded-lg bg-emerald-50 p-3 leading-6 text-emerald-900">
                다음 질문: 포장 매출과 홀 매출 중 어느 쪽을 더 크게 보고 있나요?
              </p>
            </div>
            <Link
              className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-zinc-200 text-sm font-semibold hover:bg-zinc-50"
              href="/gpt-5-5-6/report"
            >
              리포트로 이어가기
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
