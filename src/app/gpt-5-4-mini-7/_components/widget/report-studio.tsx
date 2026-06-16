"use client";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { reportBullets } from "../fixture/data";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const revenueData = [
  { name: "Mon", value: 18 },
  { name: "Tue", value: 22 },
  { name: "Wed", value: 24 },
  { name: "Thu", value: 28 },
  { name: "Fri", value: 34 },
  { name: "Sat", value: 42 },
];

const funnelData = [
  { name: "주거", value: 49, fill: "#111827" },
  { name: "배달", value: 29, fill: "#a78bfa" },
  { name: "오피스", value: 12, fill: "#f59e0b" },
  { name: "기타", value: 10, fill: "#84cc16" },
];

export function ReportStudio() {
  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Badge tone="warm">AI Report</Badge>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              AI 대화 내용을 실제 리포트 문서 구조로 바꾸는 작업실
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">
              상권 상세에서 받은 프롬프트와 대화 로그가 그대로 리포트 초안에 반영되는
              느낌으로 구성했습니다.
            </p>
          </div>
          <div className="space-y-3 rounded-3xl border border-zinc-200 bg-[#fbf7f0] p-5">
            <Input placeholder="리포트 제목: 홍대 뒷골목 1차 분석" />
            <Input placeholder="대상 상권: 홍대 뒷골목" />
            <Input placeholder="분석 목적: 배달/주류 혼합 가능성" />
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card className="space-y-4">
          <CardTitle>대화 기반 요약</CardTitle>
          <div className="space-y-3">
            {reportBullets.map((bullet) => (
              <div key={bullet} className="rounded-2xl border border-zinc-200 p-4 text-sm leading-6 text-zinc-700">
                {bullet}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="outline">업종 적합도</Badge>
            <Badge tone="outline">임대 리스크</Badge>
            <Badge tone="outline">유동 패턴</Badge>
            <Badge tone="outline">초기 예산</Badge>
          </div>
        </Card>

        <Card className="space-y-4">
          <CardTitle>차트 요약</CardTitle>
          <div className="grid gap-5">
            <div className="h-56 rounded-3xl border border-zinc-200 bg-white p-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                  <XAxis dataKey="name" stroke="#71717a" />
                  <YAxis stroke="#71717a" />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#111827" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="h-56 rounded-3xl border border-zinc-200 bg-white p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={funnelData} dataKey="value" innerRadius={44} outerRadius={74}>
                      {funnelData.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="h-56 rounded-3xl border border-zinc-200 bg-white p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                    <XAxis dataKey="name" stroke="#71717a" />
                    <YAxis stroke="#71717a" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#111827" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <Button className="w-full">리포트 생성하기</Button>
        </Card>
      </div>
    </div>
  );
}
