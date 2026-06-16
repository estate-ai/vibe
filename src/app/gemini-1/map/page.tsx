"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DISTRICTS, getRagResponse, District } from "../_components/fixture/data";
import { DoughnutChart, LineChart, RadarChart } from "../_components/ui/charts";

function MapPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectId = searchParams.get("select");
  const initialDistrict =
    (selectId && DISTRICTS.find((d) => d.id === selectId)) || DISTRICTS[0];
  
  // States
  const [selectedDistrict, setSelectedDistrict] = useState<District>(initialDistrict);
  const [budget, setBudget] = useState(12000);
  const [targetAge, setTargetAge] = useState("전체");
  const [selectedSector, setSelectedSector] = useState("전체");
  
  const [mapHighlights, setMapHighlights] = useState<string[]>(DISTRICTS.map(d => d.id));
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"detail" | "form" | "ai">("detail");
  
  // AI Chat states
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "ai"; text: string }[]>([
    { sender: "ai", text: "안녕하세요! 예비 창업주님을 위한 AI 상권 어드바이저입니다. 궁금하신 상권(예: 성수동, 역삼동)이나 관심 업종(예: 치킨, 카페) 혹은 예산을 입력해 보세요." }
  ]);

  // Form Filtering / Search
  const handleApplyFilter = (e: React.FormEvent) => {
    e.preventDefault();
    const matches = DISTRICTS.filter(d => {
      const withinBudget = d.avgStartCost <= budget;
      const matchAge = targetAge === "전체" || d.mainClientAge === targetAge;
      const matchSector = selectedSector === "전체" || d.recommendedSectors.includes(selectedSector);
      return withinBudget && matchAge && matchSector;
    });
    setMapHighlights(matches.map(m => m.id));
    if (matches.length > 0) {
      setSelectedDistrict(matches[0]);
      setActiveTab("detail");
    }
  };

  // Chat QA
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");

    setTimeout(() => {
      const aiResponse = getRagResponse(userMsg);
      setChatMessages(prev => [...prev, { sender: "ai", text: aiResponse }]);
    }, 450);
  };

  // Convert district data to charts input
  const ageChartData = selectedDistrict.ageDistribution.map(a => ({
    label: a.ageGroup,
    value: a.percentage
  }));

  const salesChartData = selectedDistrict.salesTrend.map(s => ({
    label: s.month,
    value: s.sales
  }));

  const radarChartData = selectedDistrict.sectorSurvivals.map(s => ({
    subject: s.sector,
    value: s.rate
  }));

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden h-[calc(100vh-4rem)]">
      
      {/* LEFT: Map Canvas Area */}
      <div className="flex-1 bg-zinc-50 relative flex items-center justify-center p-4">
        
        {/* Map Header Overlay */}
        <div className="absolute top-4 left-4 z-10 space-y-1">
          <h2 className="text-sm font-bold text-zinc-800 bg-white/90 px-3 py-1.5 rounded-lg border border-zinc-100 shadow-xs">
            📍 서울 행정동 매칭 지도 시뮬레이터
          </h2>
          <p className="text-[10px] text-zinc-400 bg-white/70 px-2 py-1 rounded border border-zinc-100">
            필터 결과는 진한 색상으로 표시되며 클릭하여 상세 지표를 조회할 수 있습니다.
          </p>
        </div>

        {/* Floating Toggle for Sidebar (Mobile) */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="absolute top-4 right-4 z-10 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-md transition-all"
          >
            대시보드 열기 📊
          </button>
        )}

        {/* Stylized Interactive SVG Map of commercial districts */}
        <div className="w-full max-w-lg aspect-square">
          <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
            {/* Background Grid Elements */}
            <circle cx="200" cy="200" r="180" fill="none" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="200" cy="200" r="100" fill="none" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="200" y1="20" x2="200" y2="380" stroke="#e4e4e7" strokeWidth="0.5" strokeDasharray="5 5" />
            <line x1="20" y1="200" x2="380" y2="200" stroke="#e4e4e7" strokeWidth="0.5" strokeDasharray="5 5" />

            {/* District Polygons / Nodes */}
            {[
              { id: "d1", name: "역삼1동", x: 260, y: 280, d: "M 220,250 L 300,250 L 300,310 L 220,310 Z" },
              { id: "d2", name: "성수1가동", x: 280, y: 170, d: "M 250,140 L 320,140 L 300,200 L 230,200 Z" },
              { id: "d3", name: "여의동", x: 120, y: 240, d: "M 80,210 L 160,210 L 160,270 L 80,270 Z" },
              { id: "d4", name: "상계2동", x: 310, y: 70, d: "M 270,40 L 350,40 L 350,100 L 270,100 Z" },
              { id: "d5", name: "신촌동", x: 110, y: 130, d: "M 70,100 L 150,100 L 150,160 L 70,160 Z" },
              { id: "d6", name: "한남동", x: 200, y: 200, d: "M 160,170 L 230,170 L 220,230 L 150,230 Z" }
            ].map((node) => {
              const isHighlighted = mapHighlights.includes(node.id);
              const isSelected = selectedDistrict.id === node.id;
              
              let fill = "#f4f4f5";
              if (isHighlighted) {
                fill = isSelected ? "#bfdbfe" : "#dbeafe";
              }
              
              let stroke = isSelected ? "#2563eb" : "#93c5fd";
              if (!isHighlighted) {
                stroke = "#e4e4e7";
              }

              return (
                <g
                  key={node.id}
                  className="cursor-pointer group"
                  onClick={() => {
                    const match = DISTRICTS.find(d => d.id === node.id);
                    if (match) setSelectedDistrict(match);
                  }}
                >
                  <path
                    d={node.d}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelected ? 3 : 1.5}
                    className="transition-all duration-300 hover:fill-blue-100"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="6"
                    fill={isSelected ? "#2563eb" : "#3b82f6"}
                    className="transition-transform group-hover:scale-125"
                  />
                  <text
                    x={node.x}
                    y={node.y - 12}
                    textAnchor="middle"
                    className={`text-[11px] font-bold transition-all ${
                      isSelected ? "fill-blue-600 font-extrabold scale-110" : "fill-zinc-600"
                    }`}
                  >
                    {node.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected District Floating Summary */}
        <div className="absolute bottom-4 left-4 right-4 md:right-auto bg-white border border-zinc-100 rounded-xl p-4 shadow-sm max-w-sm flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">선택된 상권</span>
            <h3 className="text-sm font-bold text-zinc-800 mt-1">{selectedDistrict.city} {selectedDistrict.district} {selectedDistrict.name}</h3>
            <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-1">{selectedDistrict.tags.join(" • ")}</p>
          </div>
          <button
            onClick={() => {
              router.push(`/gemini-1/report?district=${selectedDistrict.id}`);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
          >
            리포트 생성하기 📝
          </button>
        </div>

      </div>

      {/* RIGHT: Dashboard Panels (Expandable) */}
      {isSidebarOpen && (
        <div className="w-full md:w-[480px] bg-white border-l border-zinc-150 flex flex-col h-full z-10 shadow-lg">
          
          {/* Header & Tabs */}
          <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
            <h3 className="font-bold text-zinc-800 text-sm">상권 분석 대시보드</h3>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-xs text-zinc-400 hover:text-zinc-600 border border-zinc-200 px-2 py-1 rounded"
            >
              숨기기 ✕
            </button>
          </div>

          <div className="flex border-b border-zinc-100 text-xs font-bold">
            <button
              onClick={() => setActiveTab("detail")}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === "detail" ? "border-blue-600 text-blue-600 bg-blue-50/20" : "border-transparent text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              📊 상세 지표
            </button>
            <button
              onClick={() => setActiveTab("form")}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === "form" ? "border-blue-600 text-blue-600 bg-blue-50/20" : "border-transparent text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              🧭 조건 찾기
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === "ai" ? "border-blue-600 text-blue-600 bg-blue-50/20" : "border-transparent text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              💬 AI 상권 챗
            </button>
          </div>

          {/* Tab Content Box (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">

            {/* TAB 1: DETAILED STATS */}
            {activeTab === "detail" && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-base font-extrabold text-zinc-900">{selectedDistrict.city} {selectedDistrict.district} {selectedDistrict.name}</h4>
                  <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">{selectedDistrict.description}</p>
                </div>

                {/* Key indicators */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-zinc-50 p-2.5 rounded-lg">
                    <span className="text-[10px] text-zinc-400 block font-medium">평균 임대료</span>
                    <span className="text-xs font-bold text-zinc-800 mt-0.5 block">{selectedDistrict.avgRent}만원 / 평</span>
                  </div>
                  <div className="bg-zinc-50 p-2.5 rounded-lg">
                    <span className="text-[10px] text-zinc-400 block font-medium">평균 창업 비용</span>
                    <span className="text-xs font-bold text-zinc-800 mt-0.5 block">{selectedDistrict.avgStartCost.toLocaleString()}만원</span>
                  </div>
                  <div className="bg-zinc-50 p-2.5 rounded-lg">
                    <span className="text-[10px] text-zinc-400 block font-medium">주요 고객 연령</span>
                    <span className="text-xs font-bold text-zinc-800 mt-0.5 block">{selectedDistrict.mainClientAge}</span>
                  </div>
                </div>

                {/* SVG Charts */}
                <div className="space-y-4">
                  <DoughnutChart data={ageChartData} title="연령대별 인구 분포비" />
                  <LineChart data={salesChartData} title="최근 6개월 상권 평균 월매출 추이" />
                  <RadarChart data={radarChartData} title="업종별 2년차 생존율 성적표" />
                </div>

                {/* recommended franchises */}
                <div className="border border-zinc-150 rounded-xl p-4 bg-zinc-50/50">
                  <h5 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">지역 내 적합 추천 프랜차이즈</h5>
                  <div className="space-y-2">
                    {selectedDistrict.franchiseRecommendations.map(fid => {
                      const f = FRANCHISES.find(item => item.id === fid);
                      if (!f) return null;
                      return (
                        <div key={f.id} className="bg-white border border-zinc-100 p-3 rounded-lg flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{f.logo}</span>
                            <div>
                              <p className="text-xs font-bold text-zinc-800">{f.name}</p>
                              <p className="text-[10px] text-zinc-400 mt-0.5">평균월매출: {f.averageSales}만원 • 가입비: {f.franchiseFee}만원</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                            {f.sector}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: FIND DISTRICT FORM */}
            {activeTab === "form" && (
              <form onSubmit={handleApplyFilter} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-600 block">최대 가용 창업 자본금: <span className="text-blue-600 font-extrabold">{budget.toLocaleString()} 만원</span></label>
                  <input
                    type="range"
                    min={5000}
                    max={25000}
                    step={1000}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-semibold">
                    <span>5,000만원</span>
                    <span>1억 5,000만원</span>
                    <span>2억 5,000만원</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-600 block">핵심 타겟 고객 연령대</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["전체", "20대", "30대", "40대"].map(age => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => setTargetAge(age)}
                        className={`text-xs py-2 rounded-lg border font-medium transition-all ${
                          targetAge === age ? "border-blue-600 bg-blue-50 text-blue-600 font-bold" : "border-zinc-200 text-zinc-600 bg-white"
                        }`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-600 block">원하는 희망 업종</label>
                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="w-full text-xs p-3 border border-zinc-200 rounded-lg outline-none bg-white font-medium"
                  >
                    <option value="전체">업종 전체 선택</option>
                    <option value="카페/디저트">카페/디저트</option>
                    <option value="치킨/호프">치킨/호프</option>
                    <option value="분식/야식">분식/야식</option>
                    <option value="요리주점">요리주점</option>
                    <option value="제과제빵">제과제빵</option>
                    <option value="무인사진관">무인사진관</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 rounded-xl transition-colors shadow-sm mt-4"
                >
                  조건에 일치하는 상권 필터 적용
                </button>

                {/* Matches count indicator */}
                <div className="text-center text-[11px] text-zinc-400 font-semibold pt-2">
                  현재 조건 부합 상권: <span className="text-blue-600">{mapHighlights.length}</span> / {DISTRICTS.length}
                </div>
              </form>
            )}

            {/* TAB 3: AI RAG CHAT */}
            {activeTab === "ai" && (
              <div className="flex flex-col h-[500px]">
                {/* Chat window */}
                <div className="flex-1 border border-zinc-100 rounded-xl bg-zinc-50/50 p-3 overflow-y-auto space-y-3.5 mb-3 text-xs leading-relaxed max-h-[420px]">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`p-3 rounded-xl max-w-[85%] shadow-xs ${
                          msg.sender === "user"
                            ? "bg-blue-600 text-white rounded-tr-none"
                            : "bg-white border border-zinc-100 text-zinc-800 rounded-tl-none"
                        }`}
                      >
                        <p>{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input form */}
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="성수동 매출 분석해줘, 8000만원 창업 등"
                    className="flex-1 text-xs border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-blue-500 bg-white"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 rounded-xl transition-colors"
                  >
                    전송
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-sm text-zinc-500">지도를 불러오는 중...</div>}>
      <MapPageContent />
    </Suspense>
  );
}
