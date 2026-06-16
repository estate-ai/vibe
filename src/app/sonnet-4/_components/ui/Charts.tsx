"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";

interface RentTrendChartProps {
  data: { year: string; value: number }[];
}

export function RentTrendChart({ data }: RentTrendChartProps) {
  const growth =
    data.length >= 2
      ? (((data[data.length - 1].value - data[0].value) / data[0].value) * 100).toFixed(1)
      : 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-gray-500">연도별 평균 임대 지출 성장률 (평당 기준)</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
          ↑ +{growth}% (성수)
        </span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#9ca3af" }} />
          <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} />
          <Tooltip
            contentStyle={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              fontSize: 13,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
            formatter={(val) => [`${val}만원/평`, "평균 임대료"]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#4f46e5"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#4f46e5", strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

interface BusinessTypeChartProps {
  data: { name: string; count: number; avgSales: number }[];
}

export function BusinessTypeChart({ data }: BusinessTypeChartProps) {
  const COLORS = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444"];
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} />
        <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} />
        <Tooltip
          contentStyle={{
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            fontSize: 12,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
          formatter={(val, name) => [
            name === "avgSales" ? `${val}만원` : `${val}개`,
            name === "avgSales" ? "월평균매출" : "업소수",
          ]}
        />
        <Bar dataKey="avgSales" radius={[4, 4, 0, 0]}>
          {data.map((_, idx) => (
            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

interface PopulationPieChartProps {
  data: { age20: number; age30: number; age40: number; age50plus: number };
}

export function PopulationPieChart({ data }: PopulationPieChartProps) {
  const pieData = [
    { name: "20대", value: data.age20 },
    { name: "30대", value: data.age30 },
    { name: "40대", value: data.age40 },
    { name: "50대+", value: data.age50plus },
  ];
  const COLORS = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b"];

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {pieData.map((_, idx) => (
            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Pie>
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(val) => (
            <span style={{ fontSize: 12, color: "#6b7280" }}>{val}</span>
          )}
        />
        <Tooltip
          contentStyle={{
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            fontSize: 12,
          }}
          formatter={(val) => [`${val}%`, "비율"]}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
