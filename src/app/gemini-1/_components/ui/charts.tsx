"use client";

import React, { useState } from "react";

// Types
interface ChartDataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

interface BarChartProps {
  data: ChartDataPoint[];
  title?: string;
  unit?: string;
}

export function BarChart({ data, title, unit = "만원" }: BarChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxValue = Math.max(...data.map(d => d.value), 100);
  
  const height = 180;
  const width = 450;
  const paddingLeft = 45;
  const paddingBottom = 25;
  const paddingTop = 15;
  const paddingRight = 15;

  const chartHeight = height - paddingTop - paddingBottom;
  const chartWidth = width - paddingLeft - paddingRight;
  const barWidth = (chartWidth / data.length) * 0.6;
  const gap = (chartWidth / data.length) * 0.4;

  return (
    <div className="w-full bg-white border border-zinc-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      {title && (
        <h4 className="text-sm font-semibold text-zinc-800 mb-3 flex justify-between items-center">
          <span>{title}</span>
          {hoveredIdx !== null && (
            <span className="text-xs font-normal text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full transition-all">
              {data[hoveredIdx].label}: {data[hoveredIdx].value.toLocaleString()}{unit}
            </span>
          )}
        </h4>
      )}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
          {/* Y Axis Grid Lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = paddingTop + chartHeight * (1 - ratio);
            const val = Math.round(maxValue * ratio);
            return (
              <g key={i} className="opacity-40">
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#e4e4e7"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="text-[10px] fill-zinc-400 font-medium"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Bars */}
          {data.map((item, idx) => {
            const x = paddingLeft + idx * (barWidth + gap) + gap / 2;
            const barHeight = (item.value / maxValue) * chartHeight;
            const y = paddingTop + chartHeight - barHeight;

            return (
              <g
                key={idx}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Background Track Bar */}
                <rect
                  x={x}
                  y={paddingTop}
                  width={barWidth}
                  height={chartHeight}
                  fill="#f4f4f5"
                  rx="4"
                  className="opacity-20 hover:opacity-60 transition-opacity"
                />
                {/* Actual Bar */}
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={hoveredIdx === idx ? "#2563eb" : "#3b82f6"}
                  rx="4"
                  className="transition-all duration-300 ease-out origin-bottom scale-y-100"
                />
                {/* Label */}
                <text
                  x={x + barWidth / 2}
                  y={height - 5}
                  textAnchor="middle"
                  className={`text-[10px] font-medium transition-colors ${
                    hoveredIdx === idx ? "fill-blue-600 font-bold" : "fill-zinc-500"
                  }`}
                >
                  {item.label}
                </text>
              </g>
            );
          })}

          {/* X Axis Line */}
          <line
            x1={paddingLeft}
            y1={paddingTop + chartHeight}
            x2={width - paddingRight}
            y2={paddingTop + chartHeight}
            stroke="#d4d4d8"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </div>
  );
}

interface PieChartProps {
  data: ChartDataPoint[];
  title?: string;
}

export function DoughnutChart({ data, title }: PieChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0);

  // Elegant muted premium theme colors (Light Mode compatible)
  const colors = [
    "#3b82f6", // Blue
    "#10b981", // Emerald
    "#f59e0b", // Amber
    "#ef4444", // Red
    "#8b5cf6", // Purple
    "#ec4899"  // Pink
  ];

  const size = 200;
  const center = size / 2;
  const radius = 70;
  const strokeWidth = 24;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="w-full bg-white border border-zinc-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center gap-4">
      <div className="flex-1">
        {title && <h4 className="text-sm font-semibold text-zinc-800 mb-2">{title}</h4>}
        <div className="space-y-2">
          {data.map((item, idx) => {
            const percentage = Math.round((item.value / total) * 100);
            return (
              <div
                key={idx}
                className={`flex items-center justify-between text-xs p-1.5 rounded-lg transition-colors cursor-pointer ${
                  hoveredIdx === idx ? "bg-zinc-50 font-bold text-zinc-900" : "text-zinc-600"
                }`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: colors[idx % colors.length] }}
                  />
                  <span>{item.label}</span>
                </div>
                <span className="font-mono text-zinc-500">{percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke="#f4f4f5"
            strokeWidth={strokeWidth}
          />
          {data.map((item, idx) => {
            const percentage = item.value / total;
            const strokeLength = percentage * circumference;
            const accumulatedAngle = data
              .slice(0, idx)
              .reduce((sum, prev) => sum - (prev.value / total) * circumference, 0);
            const strokeOffset = circumference - strokeLength + accumulatedAngle;

            const isHovered = hoveredIdx === idx;

            return (
              <circle
                key={idx}
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke={colors[idx % colors.length]}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
                className="transition-all duration-300 ease-out cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
            {hoveredIdx !== null ? data[hoveredIdx].label : "주요 고객층"}
          </span>
          <span className="text-xl font-bold text-zinc-800">
            {hoveredIdx !== null
              ? `${Math.round((data[hoveredIdx].value / total) * 100)}%`
              : `${data[0]?.label || ""}`}
          </span>
        </div>
      </div>
    </div>
  );
}

interface LineChartProps {
  data: ChartDataPoint[];
  title?: string;
  unit?: string;
}

export function LineChart({ data, title, unit = "만원" }: LineChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxValue = Math.max(...data.map(d => d.value), 100);
  const minValue = Math.min(...data.map(d => d.value), 0);
  const range = maxValue - minValue || 1;

  const height = 180;
  const width = 450;
  const paddingLeft = 45;
  const paddingBottom = 25;
  const paddingTop = 15;
  const paddingRight = 15;

  const chartHeight = height - paddingTop - paddingBottom;
  const chartWidth = width - paddingLeft - paddingRight;

  // Generate Path Points
  const points = data.map((d, idx) => {
    const x = paddingLeft + (idx / (data.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - ((d.value - minValue) / range) * chartHeight;
    return { x, y, label: d.label, value: d.value };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, "");

  // Create area under curve
  const areaD = points.length > 0 
    ? `${pathD} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`
    : "";

  return (
    <div className="w-full bg-white border border-zinc-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      {title && (
        <h4 className="text-sm font-semibold text-zinc-800 mb-3 flex justify-between items-center">
          <span>{title}</span>
          {hoveredIdx !== null && (
            <span className="text-xs font-normal text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full transition-all">
              {data[hoveredIdx].label}: {data[hoveredIdx].value.toLocaleString()}{unit}
            </span>
          )}
        </h4>
      )}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
          {/* Y Grid Lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = paddingTop + chartHeight * (1 - ratio);
            const val = Math.round(minValue + range * ratio);
            return (
              <g key={i} className="opacity-40">
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#e4e4e7"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="text-[10px] fill-zinc-400 font-medium"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Area Path */}
          {areaD && (
            <path
              d={areaD}
              fill="url(#line-gradient)"
              className="opacity-15"
            />
          )}

          {/* Main Line */}
          {pathD && (
            <path
              d={pathD}
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Points & Interactive Hover Circles */}
          {points.map((p, idx) => (
            <g
              key={idx}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={hoveredIdx === idx ? 6 : 4}
                fill={hoveredIdx === idx ? "#2563eb" : "#ffffff"}
                stroke="#2563eb"
                strokeWidth={hoveredIdx === idx ? 3 : 2}
                className="transition-all duration-200"
              />
              <text
                x={p.x}
                y={height - 5}
                textAnchor="middle"
                className={`text-[10px] font-medium transition-colors ${
                  hoveredIdx === idx ? "fill-blue-600 font-bold" : "fill-zinc-500"
                }`}
              >
                {p.label}
              </text>
            </g>
          ))}

          {/* Gradients */}
          <defs>
            <linearGradient id="line-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

interface RadarChartProps {
  data: {
    subject: string;
    value: number; // percentage
  }[];
  title?: string;
}

export function RadarChart({ data, title }: RadarChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const size = 260;
  const center = size / 2;
  const maxVal = 100;
  const r = 80; // max radius

  const totalPoints = data.length;

  const getCoordinates = (index: number, val: number) => {
    const angle = (Math.PI * 2 / totalPoints) * index - Math.PI / 2;
    const x = center + r * (val / maxVal) * Math.cos(angle);
    const y = center + r * (val / maxVal) * Math.sin(angle);
    return { x, y };
  };

  // Polygon path
  const polygonPoints = data
    .map((d, i) => {
      const { x, y } = getCoordinates(i, d.value);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="w-full bg-white border border-zinc-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center">
      {title && (
        <h4 className="text-sm font-semibold text-zinc-800 mb-2 w-full text-left">
          {title}
        </h4>
      )}
      <div className="relative">
        <svg width={size} height={size} className="overflow-visible">
          {/* Radial Grid lines */}
          {[0.2, 0.4, 0.6, 0.8, 1.0].map((ratio, i) => {
            const gridR = r * ratio;
            const pointsStr = data
              .map((_, idx) => {
                const angle = (Math.PI * 2 / totalPoints) * idx - Math.PI / 2;
                const x = center + gridR * Math.cos(angle);
                const y = center + gridR * Math.sin(angle);
                return `${x},${y}`;
              })
              .join(" ");

            return (
              <polygon
                key={i}
                points={pointsStr}
                fill="none"
                stroke="#e4e4e7"
                strokeWidth="1"
              />
            );
          })}

          {/* Axis lines */}
          {data.map((_, idx) => {
            const outer = getCoordinates(idx, maxVal);
            return (
              <line
                key={idx}
                x1={center}
                y1={center}
                x2={outer.x}
                y2={outer.y}
                stroke="#e4e4e7"
                strokeWidth="1"
              />
            );
          })}

          {/* Values polygon */}
          <polygon
            points={polygonPoints}
            fill="#3b82f6"
            fillOpacity="0.2"
            stroke="#2563eb"
            strokeWidth="2"
            className="transition-all duration-300"
          />

          {/* Node dots */}
          {data.map((d, idx) => {
            const { x, y } = getCoordinates(idx, d.value);
            const isHovered = hoveredIdx === idx;
            return (
              <g
                key={idx}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 6 : 4}
                  fill={isHovered ? "#2563eb" : "#3b82f6"}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  className="transition-all duration-150"
                />
                {/* Labels at outer bounds */}
                {(() => {
                  const labelRadius = r + 15;
                  const angle = (Math.PI * 2 / totalPoints) * idx - Math.PI / 2;
                  const labelX = center + labelRadius * Math.cos(angle);
                  const labelY = center + labelRadius * Math.sin(angle);
                  
                  // Adjust label textAnchor based on position
                  let textAnchor: "inherit" | "end" | "start" | "middle" | undefined = "middle";
                  if (Math.cos(angle) > 0.1) textAnchor = "start";
                  else if (Math.cos(angle) < -0.1) textAnchor = "end";

                  return (
                    <text
                      x={labelX}
                      y={labelY + 4}
                      textAnchor={textAnchor}
                      className={`text-[10px] font-semibold transition-colors ${
                        isHovered ? "fill-blue-600 font-bold" : "fill-zinc-600"
                      }`}
                    >
                      {d.subject} ({d.value}%)
                    </text>
                  );
                })()}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
