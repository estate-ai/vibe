"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useSyncExternalStore } from "react";
import type { District } from "../fixture/data";

const monthlySales = [
  { month: "1월", value: 88 },
  { month: "2월", value: 91 },
  { month: "3월", value: 96 },
  { month: "4월", value: 103 },
  { month: "5월", value: 112 },
  { month: "6월", value: 118 },
];

export function MarketCharts({ district }: { district: District }) {
  const isClient = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
      <section className="rounded-lg border border-zinc-200 bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold">업종별 생존률과 밀집도</h2>
            <p className="mt-1 text-sm text-zinc-500">상권-프랜차이즈 연결고리를 업종 단위로 비교합니다.</p>
          </div>
          <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
            추천 {district.match}점
          </span>
        </div>
        <div className="h-72 min-h-72">
          {isClient ? (
            <ResponsiveContainer height="100%" width="100%">
              <BarChart data={district.categories}>
                <CartesianGrid stroke="#e4e4e7" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} stroke="#71717a" />
                <YAxis fontSize={12} stroke="#71717a" />
                <Tooltip
                  contentStyle={{
                    border: "1px solid #e4e4e7",
                    borderRadius: 8,
                    boxShadow: "0 12px 28px rgba(24,24,27,.08)",
                  }}
                />
                <Bar dataKey="survival" fill="#2563eb" name="생존률" radius={[5, 5, 0, 0]} />
                <Bar dataKey="density" fill="#10b981" name="밀집도" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-md bg-zinc-50" />
          )}
        </div>
      </section>
      <section className="rounded-lg border border-zinc-200 bg-white p-4">
        <div className="mb-4">
          <h2 className="text-base font-bold">최근 매출 지수</h2>
          <p className="mt-1 text-sm text-zinc-500">{district.name} 기준 6개월 추정 흐름</p>
        </div>
        <div className="h-72 min-h-72">
          {isClient ? (
            <ResponsiveContainer height="100%" width="100%">
              <LineChart data={monthlySales}>
                <CartesianGrid stroke="#e4e4e7" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" fontSize={12} stroke="#71717a" />
                <YAxis fontSize={12} stroke="#71717a" />
                <Tooltip
                  contentStyle={{
                    border: "1px solid #e4e4e7",
                    borderRadius: 8,
                    boxShadow: "0 12px 28px rgba(24,24,27,.08)",
                  }}
                />
                <Line
                  dataKey="value"
                  name="매출 지수"
                  stroke="#0f172a"
                  strokeWidth={3}
                  type="monotone"
                  dot={{ fill: "#0f172a", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-md bg-zinc-50" />
          )}
        </div>
      </section>
    </div>
  );
}
