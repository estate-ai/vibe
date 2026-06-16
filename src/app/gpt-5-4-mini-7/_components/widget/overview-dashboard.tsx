import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardDescription, CardTitle } from "../ui/card";
import { curationPosts, recommendedDistricts } from "../fixture/data";

export function OverviewDashboard() {
  return (
    <div className="space-y-6">
      <Card className="bg-[#fffaf2]">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Badge tone="warm">Discovery Hub</Badge>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              상권 탐색, 온보딩, 리포트 생성까지 한 번에 이어지는 시작점
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600">
              이 데모는 메인 큐레이션, 설문 기반 유저 타워, 구체적 폼 기반 지도 탐색,
              그리고 AI 리포트 생성을 분리된 흐름으로 보여줍니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/gpt-5-4-mini-7/onboarding">온보딩 시작</Link>
            </Button>
            <Button variant="soft" asChild>
              <Link href="/gpt-5-4-mini-7/map">지도 열기</Link>
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <CardTitle>큐레이션 피드</CardTitle>
            <Badge tone="outline">메인 페이지</Badge>
          </div>
          <div className="grid gap-4">
            {curationPosts.map((post) => (
              <article
                key={post.title}
                className="rounded-2xl border border-zinc-200 p-4 transition hover:bg-zinc-50"
              >
                <div className="flex items-center gap-2">
                  <Badge tone="warm">{post.tag}</Badge>
                  <span className="text-xs text-zinc-500">{post.meta}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{post.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{post.summary}</p>
              </article>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <CardTitle>추천 상권 바로보기</CardTitle>
          <CardDescription>
            유저 타워를 만든 뒤 가장 빠르게 열 수 있는 추천 상권 카드입니다.
          </CardDescription>
          <div className="space-y-3">
            {recommendedDistricts.map((district) => (
              <Link
                key={district.id}
                href={`/gpt-5-4-mini-7/district/${district.id}`}
                className="block rounded-2xl border border-zinc-200 p-4 transition hover:border-zinc-300 hover:bg-zinc-50"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{district.name}</p>
                    <p className="text-sm text-zinc-600">{district.reason}</p>
                  </div>
                  <Badge tone="green">{district.score}</Badge>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

