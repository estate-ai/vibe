import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardDescription, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { districts } from "../fixture/data";

export function MapWorkspace() {
  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_320px]">
      <Card className="space-y-4">
        <CardTitle>상권 찾기 폼</CardTitle>
        <CardDescription>
          길찾기처럼 조건을 좁혀가며 상권 타워를 찾는 사이드바 경험입니다.
        </CardDescription>
        <div className="space-y-3">
          <Input placeholder="예산: 5천만 - 1.2억" />
          <Input placeholder="타겟: 직장인 / 배달 / 가족" />
          <Input placeholder="원하는 업종" />
          <Input placeholder="피하고 싶은 상황" />
        </div>
        <div className="flex flex-wrap gap-2">
          {["배달", "점심회전", "주거밀집", "주차"].map((item) => (
            <Badge key={item} tone="outline">
              {item}
            </Badge>
          ))}
        </div>
        <Button className="w-full">상권 다시 계산</Button>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>행정동 / 상권 지도</CardTitle>
            <CardDescription>
              시각적 점수 맵으로 추천 상권을 빠르게 비교합니다.
            </CardDescription>
          </div>
          <Badge tone="warm">지도 중심</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {districts.map((district, index) => (
            <Link
              key={district.id}
              href={`/gpt-5-4-mini-7/district/${district.id}`}
              className="group rounded-3xl border border-zinc-200 bg-[#fcfaf6] p-5 transition hover:-translate-y-0.5 hover:border-zinc-300"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold">{district.name}</p>
                  <p className="mt-1 text-sm text-zinc-600">{district.summary}</p>
                </div>
                <Badge tone={index === 0 ? "green" : "warm"}>{district.fit}</Badge>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-zinc-600">
                <span>임대료 {district.rent}</span>
                <span>유동 {district.footfall}</span>
                <span>위험 {district.risk}</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-zinc-100">
                <div
                  className="h-2 rounded-full bg-zinc-950 transition-all"
                  style={{ width: `${district.metrics[district.metrics.length - 1].value}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </Card>

      <Card className="space-y-4">
        <CardTitle>AI 에이전트</CardTitle>
        <div className="space-y-3">
          <div className="rounded-2xl bg-zinc-950 p-4 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Assistant</p>
            <p className="mt-2 text-sm leading-6 text-zinc-100">
              예산 8천만 원, 배달 중심, 주거 밀집 우선으로 다시 탐색해볼까요?
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Suggested prompt</p>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              민원 위험이 낮고 배달 효율이 높은 상권만 남겨줘.
            </p>
          </div>
        </div>
        <Button variant="soft" className="w-full">
          상담 이어가기
        </Button>
      </Card>
    </div>
  );
}
