"use client";

import React, { useState } from "react";
import { districtsData, District } from "../fixture/districts";
import { MapPinIcon } from "../ui/icons";

interface MockMapProps {
  selectedDistrict: District | null;
  onSelectDistrict: (district: District) => void;
  highlightedIds?: string[]; // 폼 제출시 하이라이트할 상권 IDs
}

export const MockMap: React.FC<MockMapProps> = ({
  selectedDistrict,
  onSelectDistrict,
  highlightedIds = [],
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.6));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // 상권들의 가상 좌표 정의 (SVG 캔버스 크기: 800 x 600 기준)
  const markerPositions: Record<string, { x: number; y: number }> = {
    seogyo: { x: 280, y: 260 }, // 마포구 서교동 (서쪽)
    yeoksam: { x: 550, y: 410 }, // 강남구 역삼1동 (남동쪽)
    seongsu: { x: 620, y: 290 }, // 성동구 성수동2가 (동쪽)
    yeouido: { x: 370, y: 350 }, // 영등포구 여의도동 (남서쪽)
    jongno: { x: 440, y: 210 }, // 종로구 종로1가 (북중앙)
  };

  return (
    <div
      className="relative flex-1 bg-[#f0f2f5] overflow-hidden select-none cursor-grab active:cursor-grabbing border border-zinc-200 rounded-2xl"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* 백그라운드 그리드 데코레이션 */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 pointer-events-none" />

      {/* 실시간 맵 뷰 */}
      <div
        className="w-full h-full transition-transform duration-75 ease-out origin-center"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        }}
      >
        <svg
          className="absolute inset-0 w-[800px] h-[600px] pointer-events-none"
          viewBox="0 0 800 600"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          {/* 가상 행정 구역 라인 및 한강 */}
          {/* 한강 (Han River) */}
          <path
            d="M 50 350 Q 250 380 400 340 T 750 300"
            fill="none"
            stroke="#d4e8fc"
            strokeWidth="32"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 50 350 Q 250 380 400 340 T 750 300"
            fill="none"
            stroke="#a5cbf5"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.5"
          />

          {/* 서대문/마포구 가상 경계 */}
          <path d="M 200 150 Q 250 250 350 330" fill="none" stroke="#e4e4e7" strokeWidth="2" strokeDasharray="4 4" />
          {/* 종로/중구 가상 경계 */}
          <path d="M 400 120 Q 450 200 500 320" fill="none" stroke="#e4e4e7" strokeWidth="2" strokeDasharray="4 4" />
          {/* 강남 가상 경계 */}
          <path d="M 480 370 Q 550 480 650 500" fill="none" stroke="#e4e4e7" strokeWidth="2" strokeDasharray="4 4" />

          {/* 한강 라벨 */}
          <text x="480" y="325" fill="#7ba3cc" fontSize="11" fontWeight="600" letterSpacing="2" opacity="0.8">
            한 강 (Han River)
          </text>
        </svg>

        {/* 상권 핀 오버레이 (absolute div로 구현해서 이벤트 조작이 용이하도록 처리) */}
        <div className="absolute w-[800px] h-[600px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          {districtsData.map((district) => {
            const pos = markerPositions[district.id] || { x: 400, y: 300 };
            const isSelected = selectedDistrict?.id === district.id;
            const isHighlighted = highlightedIds.includes(district.id);

            return (
              <div
                key={district.id}
                className="absolute pointer-events-auto cursor-pointer group"
                style={{
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  transform: "translate(-50%, -50%)",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectDistrict(district);
                }}
              >
                {/* 하이라이트 / 추천 표시 서클 펄스 */}
                {isHighlighted && (
                  <span className="absolute -inset-4 rounded-full bg-emerald-500/20 animate-ping duration-1000" />
                )}
                {isSelected && (
                  <span className="absolute -inset-3 rounded-full bg-blue-500/20 animate-ping duration-1000" />
                )}

                {/* 핀 디자인 */}
                <div
                  className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 shadow-md ${
                    isSelected
                      ? "bg-blue-600 text-white scale-110 z-20 border border-blue-700"
                      : isHighlighted
                      ? "bg-emerald-500 text-white scale-105 z-10 border border-emerald-600"
                      : "bg-white text-zinc-800 hover:scale-105 hover:shadow-lg border border-zinc-200"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <MapPinIcon
                      size={15}
                      className={isSelected || isHighlighted ? "text-white" : "text-zinc-500"}
                    />
                    <span className="text-xs font-bold whitespace-nowrap">{district.name}</span>
                  </div>
                  {/* 추가 정보 툴팁 */}
                  <div
                    className={`mt-1 text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                      isSelected || isHighlighted
                        ? "bg-white/20 text-white"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {district.tags[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 우측 하단 맵 컨트롤 패널 */}
      <div className="absolute bottom-5 right-5 flex flex-col gap-2 bg-white/95 backdrop-blur-sm p-1.5 rounded-xl shadow-lg border border-zinc-200 z-10">
        <button
          onClick={handleZoomIn}
          className="w-8 h-8 flex items-center justify-center font-bold text-lg text-zinc-700 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
          title="확대"
        >
          +
        </button>
        <button
          onClick={handleZoomOut}
          className="w-8 h-8 flex items-center justify-center font-bold text-lg text-zinc-700 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
          title="축소"
        >
          −
        </button>
        <hr className="border-zinc-200 my-0.5" />
        <button
          onClick={handleReset}
          className="w-8 h-8 flex items-center justify-center text-[10px] font-bold text-zinc-500 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
          title="초기화"
        >
          RESET
        </button>
      </div>

      {/* 좌측 하단 정보 범례 */}
      <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl shadow-lg border border-zinc-200 z-10 text-[11px] text-zinc-600 flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
          <span>선택한 상권</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>추천/필터 일치 상권</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white border border-zinc-300" />
          <span>기타 분석 지역</span>
        </div>
      </div>
    </div>
  );
};
