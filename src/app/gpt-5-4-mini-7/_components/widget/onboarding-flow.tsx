import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { onboardingQuestions, recommendedDistricts, savedSignals } from "../fixture/data";

export function OnboardingFlow() {
  return (
    <div className="space-y-6">
      <Card className="bg-white">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <Badge tone="warm">User Tower</Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              가벼운 질문으로 성향을 만들고, 바로 추천 상권으로 연결합니다.
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-zinc-600">
              온보딩은 설문 자체보다 업종-상권 매칭에 필요한 신호를 정리하는 데
              목적이 있습니다. 질문은 짧고, 결과는 키워드형으로 읽히게 설계했습니다.
            </p>
          </div>
          <div className="space-y-3 rounded-3xl border border-zinc-200 bg-[#fbf7f0] p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-zinc-700">진행률</span>
              <span className="text-zinc-500">3 / 4</span>
            </div>
            <Progress value={78} />
            <p className="text-sm leading-6 text-zinc-600">
              현재 유저 타워: <span className="font-semibold text-zinc-900">소자본 배달선호</span>
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="space-y-4">
          <CardTitle>가벼운 설문</CardTitle>
          <div className="space-y-4">
            {onboardingQuestions.map((item, index) => (
              <div key={item.question} className="rounded-2xl border border-zinc-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{index + 1}. {item.question}</p>
                  <Badge tone="outline">필수</Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.options.map((option) => (
                    <span
                      key={option}
                      className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <CardTitle>결과 미리보기</CardTitle>
          <div className="space-y-4">
            <div className="rounded-2xl border border-zinc-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Persona
              </p>
              <p className="mt-2 text-lg font-semibold">소자본 배달선호 창업가</p>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                임대료와 고정비를 민감하게 보며, 회전율보다 안정적인 수요를 선호합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Signals
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {savedSignals.map((signal) => (
                  <Badge key={signal} tone="warm">
                    {signal}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                추천 상권
              </p>
              <div className="mt-3 space-y-3">
                {recommendedDistricts.map((district) => (
                  <Link
                    key={district.id}
                    href={`/gpt-5-4-mini-7/district/${district.id}`}
                    className="block rounded-2xl border border-zinc-200 px-4 py-3 transition hover:bg-zinc-50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium">{district.name}</p>
                      <Badge tone="green">{district.score}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-zinc-600">{district.label}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Button className="w-full" asChild>
            <Link href="/gpt-5-4-mini-7/map">추천 상권으로 이동</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}
