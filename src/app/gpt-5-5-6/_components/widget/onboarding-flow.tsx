"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { districts, onboardingQuestions } from "../fixture/data";
import { Button, LinkButton } from "../ui/button";

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const current = onboardingQuestions[step];
  const done = step >= onboardingQuestions.length;
  const persona = useMemo(() => {
    const values = Object.values(answers);
    if (values.includes("9천만 이하") || values.includes("동네 단골 관리")) {
      return "소자본 생활밀착 창업가";
    }
    if (values.includes("트렌드 탐색층") || values.includes("주말 집중")) {
      return "브랜드 경험형 창업가";
    }
    return "고회전 역세권 창업가";
  }, [answers]);

  if (done) {
    return (
      <main className="mx-auto min-h-[calc(100vh-4rem)] w-full max-w-6xl px-4 py-8 pb-24 sm:px-6 lg:py-12">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.4fr]">
          <section className="rounded-lg border border-zinc-200 bg-white p-6">
            <span className="inline-flex items-center gap-2 rounded-md bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
              <Sparkles aria-hidden="true" size={16} />
              유저 타워 생성 완료
            </span>
            <h1 className="mt-6 text-3xl font-black tracking-normal sm:text-4xl">{persona}</h1>
            <p className="mt-4 leading-7 text-zinc-600">
              답변을 바탕으로 예산 압박, 응대 피로, 회전율 선호도를 분리해 상권 타워와 매칭했습니다.
              추천 결과는 지도에서 다시 조정할 수 있습니다.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">운영 성향</dt>
                <dd className="mt-1 font-bold">회전율 우선</dd>
              </div>
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">리스크 민감도</dt>
                <dd className="mt-1 font-bold">중간</dd>
              </div>
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">추천 업종</dt>
                <dd className="mt-1 font-bold">커피, 샐러드</dd>
              </div>
              <div className="rounded-md bg-zinc-50 p-3">
                <dt className="text-zinc-500">검증 기간</dt>
                <dd className="mt-1 font-bold">30일</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/gpt-5-5-6/map" tone="accent">
                지도로 추천 보기
                <ArrowRight aria-hidden="true" size={17} />
              </LinkButton>
              <Button
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                }}
                tone="line"
              >
                다시 분석
              </Button>
            </div>
          </section>
          <section className="grid gap-4">
            {districts.slice(0, 3).map((district, index) => (
              <article className="rounded-lg border border-zinc-200 bg-white p-5" key={district.id}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-emerald-700">추천 {index + 1}</p>
                    <h2 className="mt-1 text-xl font-black">{district.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">{district.headline}</p>
                  </div>
                  <span className="rounded-md bg-zinc-950 px-3 py-1 text-sm font-black text-white">
                    {district.match}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {district.keywords.map((keyword) => (
                    <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-bold" key={keyword}>
                      {keyword}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] w-full max-w-5xl px-4 py-8 pb-24 sm:px-6 lg:py-12">
      <section className="rounded-lg border border-zinc-200 bg-white p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-emerald-700">
              질문 {step + 1} / {onboardingQuestions.length}
            </p>
            <h1 className="mt-2 text-2xl font-black tracking-normal sm:text-4xl">{current.title}</h1>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 sm:w-56">
            <div
              className="h-full rounded-full bg-zinc-950 transition-all"
              style={{ width: `${((step + 1) / onboardingQuestions.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {current.options.map((option) => {
            const active = answers[current.id] === option;
            return (
              <button
                className={[
                  "flex min-h-24 items-center justify-between gap-4 rounded-lg border p-4 text-left transition-colors",
                  active
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50",
                ].join(" ")}
                key={option}
                onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: option }))}
              >
                <span className="text-lg font-bold">{option}</span>
                {active ? <CheckCircle2 aria-hidden="true" size={22} /> : null}
              </button>
            );
          })}
        </div>
        <div className="mt-8 flex items-center justify-between gap-3">
          <Button disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))} tone="line">
            <ArrowLeft aria-hidden="true" size={17} />
            이전
          </Button>
          <Button
            disabled={!answers[current.id]}
            onClick={() => setStep((value) => value + 1)}
            tone={answers[current.id] ? "dark" : "line"}
          >
            다음
            <ArrowRight aria-hidden="true" size={17} />
          </Button>
        </div>
      </section>
      <div className="mt-5 text-center text-sm text-zinc-500">
        <Link className="font-semibold text-zinc-900 underline underline-offset-4" href="/gpt-5-5-6/map">
          설문 없이 지도에서 바로 찾기
        </Link>
      </div>
    </main>
  );
}
