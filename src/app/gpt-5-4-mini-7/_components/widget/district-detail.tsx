"use client";

import Link from "next/link";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardDescription, CardTitle } from "../ui/card";

type District = {
  id: string;
  name: string;
  area: string;
  summary: string;
  rent: string;
  footfall: string;
  fit: string;
  risk: string;
  industries: string[];
  metrics: { month: string; value: number }[];
  composition: { name: string; value: number }[];
};

export function DistrictDetail({ district }: { district: District }) {
  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge tone="warm">District Detail</Badge>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              {district.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-600">
              {district.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="outline">임대료 {district.rent}</Badge>
            <Badge tone="outline">유동 {district.footfall}</Badge>
            <Badge tone="green">{district.fit}</Badge>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {["업종", "리스크", "분석 대상"].map((label, index) => (
            <div key={label} className="rounded-2xl border border-zinc-200 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">{label}</p>
              <p className="mt-2 text-sm text-zinc-700">
                {index === 0
                  ? district.fit
                  : index === 1
                    ? district.risk
                    : district.area}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <Card className="space-y-4">
          <CardTitle>월별 흐름</CardTitle>
          <div className="h-80 rounded-3xl border border-zinc-200 bg-white p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={district.metrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis dataKey="month" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip />
                <Bar dataKey="value" fill="#111827" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="space-y-4">
          <CardTitle>업종 구성</CardTitle>
          <div className="h-64 rounded-3xl border border-zinc-200 bg-white p-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={district.composition}
                  dataKey="value"
                  innerRadius={46}
                  outerRadius={76}
                >
                  {district.composition.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={["#111827", "#a78bfa", "#f59e0b", "#84cc16"][index % 4]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2">
            {district.industries.map((industry) => (
              <Badge key={industry} tone="warm">
                {industry}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      <Card className="space-y-4">
        <CardTitle>AI 액션</CardTitle>
        <CardDescription>
          이 상권을 리포트 대상으로 지정하고, 대화 내용을 이어서 문서로 바꿀 수 있습니다.
        </CardDescription>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/report">리포트 생성</Link>
          </Button>
          <Button variant="soft" asChild>
            <Link href="/gpt-5-4-mini-7/map">지도에서 다시 보기</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
