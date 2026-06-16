'use client';

import React, { useState } from 'react';
import { Crosshair, MapPin } from 'lucide-react';
import { DISTRICTS, District } from '../fixture/mockData';

interface MapWidgetProps {
  selectedDistrict: District | null;
  onSelectDistrict: (district: District) => void;
  highlightedDistrictIds?: string[];
  budgetFilter?: string;
}

export const MapWidget: React.FC<MapWidgetProps> = ({
  selectedDistrict,
  onSelectDistrict,
  highlightedDistrictIds = [],
  budgetFilter = 'all',
}) => {
  const [hoveredDistrict, setHoveredDistrict] = useState<District | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  return (
    <div className="relative w-full h-full bg-[#f4f4f7] overflow-hidden flex flex-col border border-zinc-200/80 rounded-xl">
      {/* Top Map HUD HUD info */}
      <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-md border border-zinc-200/80 shadow-none flex flex-col gap-1">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">MAP COORDINATES</span>
        <div className="flex items-center gap-2 text-xs font-mono font-medium text-zinc-700">
          <Crosshair className="w-3.5 h-3.5 text-indigo-600 animate-spin-slow" />
          <span>LAT: 37.5665° N | LNG: 126.9780° E</span>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-md border border-zinc-200/80 shadow-none flex flex-col gap-1 text-right">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">CURSOR</span>
        <span className="text-xs font-mono text-zinc-700">X: {mousePos.x}px | Y: {mousePos.y}px</span>
      </div>

      {/* Main SVG Vector Canvas */}
      <svg
        className="w-full h-full min-h-[400px] select-none cursor-crosshair"
        viewBox="0 0 800 550"
        onMouseMove={handleMouseMove}
      >
        {/* Decorative Grid Lines */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e9e9ee" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Dynamic Coordinate Lines tracking selection */}
        {selectedDistrict && (
          <g className="opacity-40">
            <line
              x1="0"
              y1={selectedDistrict.coordinates.y}
              x2="800"
              y2={selectedDistrict.coordinates.y}
              stroke="#4f46e5"
              strokeWidth="0.75"
              strokeDasharray="4,4"
            />
            <line
              x1={selectedDistrict.coordinates.x}
              y1="0"
              x2={selectedDistrict.coordinates.x}
              y2="550"
              stroke="#4f46e5"
              strokeWidth="0.75"
              strokeDasharray="4,4"
            />
          </g>
        )}

        {/* Abstract River (Han River representation in minimal layout) */}
        <path
          d="M 50 360 C 200 370, 320 380, 420 380 C 520 380, 650 350, 750 340"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="38"
          strokeLinecap="round"
          className="opacity-70"
        />
        <path
          d="M 50 360 C 200 370, 320 380, 420 380 C 520 380, 650 350, 750 340"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="8"
          strokeLinecap="round"
          className="opacity-60"
        />

        {/* Han River Label */}
        <text
          x="120"
          y="370"
          fill="#94a3b8"
          className="text-[10px] font-mono tracking-widest font-semibold fill-slate-400"
        >
          HAN RIVER (한강)
        </text>

        {/* Administrative District Visual Polygons/Nodes */}
        {DISTRICTS.map((district) => {
          const isSelected = selectedDistrict?.id === district.id;
          const isHighlighted = highlightedDistrictIds.includes(district.id);
          const isHovered = hoveredDistrict?.id === district.id;

          // Simple budget match indicator
          const budgetMatch = budgetFilter === 'all' || district.budgetRange === budgetFilter;

          // Colors
          let nodeFill = 'fill-white';
          let nodeStroke = 'stroke-zinc-300';
          let strokeWidth = '1.5';

          if (isSelected) {
            nodeFill = 'fill-indigo-50';
            nodeStroke = 'stroke-indigo-600';
            strokeWidth = '3';
          } else if (isHovered) {
            nodeFill = 'fill-zinc-50';
            nodeStroke = 'stroke-zinc-500';
            strokeWidth = '2';
          } else if (isHighlighted && budgetMatch) {
            nodeFill = 'fill-indigo-50/40';
            nodeStroke = 'stroke-indigo-400';
            strokeWidth = '2';
          }

          // Compute geometric layout coordinates
          const cx = district.coordinates.x;
          const cy = district.coordinates.y;

          // Draw an abstract polygon shape for each district
          const polygonPoints = `
            ${cx - 50},${cy - 20}
            ${cx},${cy - 45}
            ${cx + 50},${cy - 20}
            ${cx + 40},${cy + 30}
            ${cx - 40},${cy + 30}
          `;

          return (
            <g
              key={district.id}
              onClick={() => onSelectDistrict(district)}
              onMouseEnter={() => setHoveredDistrict(district)}
              onMouseLeave={() => setHoveredDistrict(null)}
              className="cursor-pointer"
            >
              {/* Pulsating matching indicator */}
              {isHighlighted && budgetMatch && (
                <circle
                  cx={cx}
                  cy={cy}
                  r="62"
                  className="fill-transparent stroke-indigo-400/30 animate-pulse"
                  strokeWidth="1"
                />
              )}

              {/* District Area Polygon */}
              <polygon
                points={polygonPoints}
                className={`${nodeFill} ${nodeStroke} transition-all duration-200 shadow-sm`}
                strokeWidth={strokeWidth}
              />

              {/* Small Anchor Dot */}
              <circle
                cx={cx}
                cy={cy}
                r={isSelected ? '5' : '3.5'}
                className={isSelected ? 'fill-indigo-600' : 'fill-zinc-400'}
              />

              {/* District Name Label */}
              <text
                x={cx}
                y={cy - 8}
                textAnchor="middle"
                className={`text-[12px] font-bold select-none transition-colors ${
                  isSelected ? 'fill-indigo-700' : 'fill-zinc-800'
                }`}
              >
                {district.name}
              </text>

              {/* Sub-label metric (sales) */}
              <text
                x={cx}
                y={cy + 12}
                textAnchor="middle"
                className={`text-[9px] select-none transition-colors font-mono tracking-tight ${
                  isSelected ? 'fill-indigo-500 font-semibold' : 'fill-zinc-400'
                }`}
              >
                {district.growthTrend > 0 ? `+${district.growthTrend}%` : `${district.growthTrend}%`}
              </text>
            </g>
          );
        })}

        {/* Legend Panel (Static Overlays inside SVG) */}
        <g transform="translate(20, 470)" className="opacity-90">
          <rect width="180" height="60" rx="4" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
          <circle cx="20" cy="18" r="4.5" fill="#4f46e5" />
          <text x="35" y="21" className="text-[10px] font-medium fill-zinc-700">선택한 행정동</text>

          <circle cx="20" cy="35" r="4.5" className="stroke-indigo-400 fill-indigo-50/40" strokeWidth="1.5" />
          <text x="35" y="38" className="text-[10px] font-medium fill-zinc-700">AI 성향 추천 대상지</text>

          <line x1="10" y1="48" x2="28" y2="48" stroke="#cbd5e1" strokeWidth="4" />
          <text x="35" y="52" className="text-[10px] font-medium fill-zinc-700">한강 (Han River)</text>
        </g>
      </svg>

      {/* Floating Tooltip if hovering over district */}
      {hoveredDistrict && (
        <div
          className="absolute z-20 pointer-events-none bg-white border border-zinc-200 p-3 rounded shadow-lg text-xs flex flex-col gap-1"
          style={{
            left: hoveredDistrict.coordinates.x > 500 ? hoveredDistrict.coordinates.x - 180 : hoveredDistrict.coordinates.x + 20,
            top: hoveredDistrict.coordinates.y - 60,
          }}
        >
          <div className="flex items-center gap-1.5 font-bold text-zinc-950">
            <MapPin className="w-3.5 h-3.5 text-indigo-600" />
            <span>{hoveredDistrict.name}</span>
            <span className="text-[10px] font-normal text-zinc-500 font-mono">({hoveredDistrict.engName})</span>
          </div>
          <p className="text-zinc-500 font-medium">월평균 매출: {hoveredDistrict.monthlySales.toLocaleString()}만원</p>
          <p className="text-zinc-500 font-medium">3년 생존율: {hoveredDistrict.survivalRate}%</p>
          <div className="mt-1 flex items-center justify-between text-[10px] text-indigo-600 font-bold border-t border-zinc-100 pt-1">
            <span>성장 트렌드:</span>
            <span>+{hoveredDistrict.growthTrend}%</span>
          </div>
        </div>
      )}
    </div>
  );
};
