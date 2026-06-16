"use client";

import * as React from "react";
import { CommercialDistrict } from "../fixture/reports";
import { Navigation } from "lucide-react";
import { cn } from "../ui/card";

interface MockMapProps {
  districts: CommercialDistrict[];
  selectedDistrict: CommercialDistrict | null;
  onSelectDistrict: (district: CommercialDistrict) => void;
}

export function MockMap({ districts, selectedDistrict, onSelectDistrict }: MockMapProps) {
  // Let's create a beautiful SVG mock map of Seoul.
  // We'll draw the Han River (한강) as a flowing blue line, and overlay our district nodes.
  return (
    <div className="relative w-full h-[500px] bg-slate-50 border border-zinc-100 rounded-2xl overflow-hidden select-none dark:bg-zinc-950 dark:border-zinc-800">
      {/* Map Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:30px_30px] opacity-30 dark:bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)]" />

      {/* Map Title / Legend */}
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-xs px-3.5 py-2.5 rounded-xl border border-zinc-200/60 shadow-xs dark:bg-zinc-900/90 dark:border-zinc-800 flex flex-col gap-1">
        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-1.5">
          <Navigation className="h-3.5 w-3.5 text-zinc-700 dark:text-zinc-300" />
          서울 가상 상권 지도
        </span>
        <span className="text-[10px] text-zinc-500 dark:text-zinc-400">마커를 클릭하여 실시간 상권 정보 탐색</span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 bg-white/90 backdrop-blur-xs px-3 py-2 rounded-xl border border-zinc-200/60 shadow-xs dark:bg-zinc-900/90 dark:border-zinc-800 flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block animate-pulse" />
          <span>성장 상권</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 bg-amber-500 rounded-full inline-block" />
          <span>보합 상권</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 bg-blue-500 rounded-full inline-block" />
          <span>하락 상권</span>
        </div>
      </div>

      {/* The Map SVG */}
      <svg className="w-full h-full" viewBox="0 0 250 200" preserveAspectRatio="xMidYMid slice">
        {/* Han River (한강) Path */}
        <path
          d="M 10 110 Q 70 115 110 125 T 180 135 T 240 120"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.4"
          className="dark:stroke-blue-900/50"
        />
        <text x="120" y="138" fill="#3b82f6" fontSize="5" fontWeight="bold" opacity="0.6" className="dark:fill-blue-400">
          한강 (Han River)
        </text>

        {/* Namsan/Mountain Area */}
        <circle cx="125" cy="90" r="15" fill="#e2e8f0" opacity="0.5" className="dark:fill-zinc-800" />
        <text x="120" y="92" fill="#94a3b8" fontSize="4" fontWeight="bold">남산</text>

        {/* Render District Nodes */}
        {districts.map((district) => {
          const isSelected = selectedDistrict?.id === district.id;
          const markerColor =
            district.salesChange === "up"
              ? "fill-red-500 stroke-red-100"
              : district.salesChange === "stable"
              ? "fill-amber-500 stroke-amber-100"
              : "fill-blue-500 stroke-blue-100";

          return (
            <g
              key={district.id}
              onClick={() => onSelectDistrict(district)}
              className="cursor-pointer group"
            >
              {/* Highlight Ring */}
              <circle
                cx={district.lat}
                cy={district.lng}
                r={isSelected ? "14" : "8"}
                fill="none"
                stroke={isSelected ? "#18181b" : "#e2e8f0"}
                strokeWidth="1.5"
                className={cn(
                  "transition-all duration-300",
                  isSelected ? "dark:stroke-zinc-100 opacity-100" : "opacity-0 group-hover:opacity-40"
                )}
              />

              {/* Pin Center */}
              <circle
                cx={district.lat}
                cy={district.lng}
                r="4.5"
                className={cn(markerColor, "transition-all duration-300")}
                strokeWidth="2"
              />

              {/* District Label Tag */}
              <foreignObject
                x={district.lat - 35}
                y={district.lng - 16}
                width="70"
                height="12"
                className="overflow-visible pointer-events-none"
              >
                <div className="flex justify-center">
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded-sm text-[6px] font-bold tracking-tight shadow-xs transition-all duration-300",
                      isSelected
                        ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 scale-105"
                        : "bg-white/90 text-zinc-700 border border-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800"
                    )}
                  >
                    {district.name.split(" ")[0]}
                  </span>
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
