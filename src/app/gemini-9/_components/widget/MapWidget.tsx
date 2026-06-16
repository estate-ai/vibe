"use client";

import { useState, useEffect } from "react";
import { districtsData, District } from "../fixture/districts";
import { userTowers, UserTower } from "../fixture/onboarding";
import { Compass, MessageSquare, CheckCircle, RefreshCw, BarChart3, AlertCircle } from "lucide-react";
import AIAgentWidget from "./AIAgentWidget";
import DistrictDetailWidget from "./DistrictDetailWidget";

interface MapWidgetProps {
  initialDistrictId?: string | null;
}

export default function MapWidget({ initialDistrictId = null }: MapWidgetProps) {
  const [activeTab, setActiveTab] = useState<"search" | "ai">("search");
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(initialDistrictId);
  const [userTower, setUserTower] = useState<UserTower | null>(null);

  // Form states
  const [sector, setSector] = useState("카페·디저트");
  const [budget, setBudget] = useState(150); // in million KRW
  const [targetAge, setTargetAge] = useState("20대 이하");

  // Filtered districts
  const [filteredDistricts, setFilteredDistricts] = useState<District[]>(districtsData);

  // Init form based on User Tower if exists
  useEffect(() => {
    const saved = localStorage.getItem("g9_user_tower");
    if (saved && userTowers[saved]) {
      const tower = userTowers[saved];
      const timer = setTimeout(() => {
        setUserTower(tower);

        if (tower.recommendedSectors.length > 0) {
          setSector(tower.recommendedSectors[0]);
        }

        if (tower.id === "delivery") {
          setBudget(70);
          setTargetAge("20대 이하");
        } else if (tower.id === "trendy") {
          setBudget(130);
          setTargetAge("20대 이하");
        } else if (tower.id === "stable") {
          setBudget(280);
          setTargetAge("40대");
        } else if (tower.id === "auto") {
          setBudget(160);
          setTargetAge("30대");
        }
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  // Filter logic
  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Rerank or filter districts
    // In our mockup, we will calculate a compatibility score for each district
    // based on:
    // 1. Is the sector in their recommendedCategories? (highly compatible)
    // 2. Is the average rent/budget within range? (avgRent * 30-50 depends)
    // 3. Does the demographic match the target age?
    
    const sorted = [...districtsData].sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;

      // Sector check
      if (a.recommendedCategories.includes(sector)) scoreA += 4;
      if (b.recommendedCategories.includes(sector)) scoreB += 4;

      // Demographic check
      const ageA = a.demographics.find(d => d.ageGroup === targetAge)?.ratio || 0;
      const ageB = b.demographics.find(d => d.ageGroup === targetAge)?.ratio || 0;
      scoreA += ageA / 10;
      scoreB += ageB / 10;

      // Budget check: higher budget allows higher average rent districts
      const rentA = a.avgRent;
      const rentB = b.avgRent;
      // if budget is low, penalize high rent districts
      if (budget < 100) {
        if (rentA > 200) scoreA -= 5;
        if (rentB > 200) scoreB -= 5;
      } else if (budget > 250) {
        if (rentA > 200) scoreA += 2;
        if (rentB > 200) scoreB += 2;
      }

      return scoreB - scoreA;
    });

    setFilteredDistricts(sorted);
    
    // Auto-select the top matching district
    if (sorted.length > 0) {
      setSelectedDistrictId(sorted[0].id);
    }
  };

  // Run initial search
  useEffect(() => {
    const timer = setTimeout(() => handleSearch(), 0);
    return () => clearTimeout(timer);
  }, [sector, budget, targetAge]);

  const activeDistrict = districtsData.find(d => d.id === selectedDistrictId) || null;

  return (
    <div className="flex flex-col lg:flex-row flex-1 w-full max-w-7xl mx-auto px-4 py-6 gap-6 min-h-[calc(100vh-4rem)]">
      
      {/* Left panel: Form Search / AI Agent */}
      <div className="w-full lg:w-[380px] shrink-0 flex flex-col bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-sm h-[680px] lg:h-auto">
        {/* Panel Tabs */}
        <div className="flex border-b border-zinc-150 p-2 gap-1 bg-zinc-50/50">
          <button
            onClick={() => setActiveTab("search")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === "search"
                ? "bg-white text-zinc-900 shadow-sm border border-zinc-200"
                : "text-zinc-500 hover:text-zinc-950"
            }`}
          >
            <Compass className="h-4 w-4" />
            상권 맞춤 검색
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === "ai"
                ? "bg-white text-zinc-900 shadow-sm border border-zinc-200"
                : "text-zinc-500 hover:text-zinc-950"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            AI 상담 에이전트
          </button>
        </div>

        {/* Tab content */}
        <div className="flex-1 flex flex-col overflow-y-auto min-h-0">
          {activeTab === "search" ? (
            <div className="p-5 flex flex-col gap-6">
              {/* Profile notification */}
              {userTower && (
                <div className={`p-4 border ${userTower.borderColor} ${userTower.bgColor} rounded-2xl flex items-start gap-3`}>
                  <div className="mt-0.5">
                    <CheckCircle className={`h-4.5 w-4.5 ${userTower.textColor}`} />
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold ${userTower.textColor}`}>
                      {userTower.title} 프로필 적용됨
                    </h4>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                      설문조사 결과를 토대로 업종과 자본금, 타겟층이 맞춤 설정되어 있습니다.
                    </p>
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSearch} className="flex flex-col gap-4">
                {/* Sector */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-zinc-600">창업 희망 업종</label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-800 outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="카페·디저트">카페·디저트</option>
                    <option value="퓨전 양식">퓨전 양식</option>
                    <option value="감성 주점">감성 주점</option>
                    <option value="오피스 한식">오피스 한식</option>
                    <option value="일식 다이닝">일식 다이닝</option>
                    <option value="베이커리">베이커리</option>
                    <option value="치킨·피자">치킨·피자</option>
                    <option value="분식·간편식">분식·간편식</option>
                    <option value="도시락·배달">도시락·배달</option>
                    <option value="정갈한 한식">정갈한 한식</option>
                    <option value="고급 일식·중식">고급 일식·중식</option>
                  </select>
                </div>

                {/* Budget */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-zinc-600">
                    <span>가용 자본금 규모</span>
                    <span className="text-indigo-600 font-extrabold text-sm">{budget}천만원</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="400"
                    step="10"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-zinc-400">
                    <span>3,000만원</span>
                    <span>4억원 이상</span>
                  </div>
                </div>

                {/* Target Demographics */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-zinc-600">주요 타겟 고객층</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["20대 이하", "30대", "40대", "50대 이상"].map((age) => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => setTargetAge(age)}
                        className={`h-9 rounded-xl border text-xs font-bold transition-all ${
                          targetAge === age
                            ? "border-indigo-600 bg-indigo-50/50 text-indigo-900"
                            : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300"
                        }`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>
              </form>

              {/* Recommended list results */}
              <div className="border-t border-zinc-150 pt-5">
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
                    <BarChart3 className="h-4 w-4 text-indigo-600" />
                    추천 매칭 상권 목록 ({filteredDistricts.length})
                  </h3>
                  <span className="text-[10px] text-zinc-400 font-semibold">최적 정렬</span>
                </div>

                <div className="flex flex-col gap-2.5">
                  {filteredDistricts.map((dist, idx) => {
                    const isSelected = selectedDistrictId === dist.id;
                    const isTop = idx === 0;
                    return (
                      <button
                        key={dist.id}
                        onClick={() => setSelectedDistrictId(dist.id)}
                        className={`text-left p-3.5 rounded-2xl border transition-all ${
                          isSelected
                            ? "border-indigo-600 bg-indigo-50/30 shadow-sm"
                            : "border-zinc-200 bg-white hover:border-zinc-300"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <span className="font-bold text-zinc-900 text-sm flex items-center gap-1">
                            {dist.name}
                            {isTop && (
                              <span className="text-[10px] font-bold text-white bg-indigo-600 px-1.5 py-0.5 rounded-md">
                                최적
                              </span>
                            )}
                          </span>
                          <span className="text-[11px] text-zinc-500 font-semibold">
                            평당 월세 {dist.avgRent}만원
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed mb-2">
                          {dist.description}
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-zinc-400 font-bold">
                          <span className="flex items-center gap-0.5">
                            생존율 <strong className="text-indigo-600">{dist.survivalRate}%</strong>
                          </span>
                          <span className="flex items-center gap-0.5">
                            경쟁도 <strong className="text-amber-600">{dist.competitionScore}/10</strong>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            // AIAgentWidget (AI Consult)
            <AIAgentWidget district={activeDistrict} />
          )}
        </div>
      </div>

      {/* Middle panel: Map visualization */}
      <div className="flex-1 flex flex-col bg-white border border-zinc-200 rounded-3xl p-5 shadow-sm min-h-[450px] lg:min-h-0">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-1.5">
              <Compass className="h-5 w-5 text-indigo-600 animate-pulse" />
              서울 핵심 상권 인터랙티브 맵
            </h2>
            <p className="text-xs text-zinc-400 mt-1">원하는 지역 마커를 클릭하여 고해상도 상권 매출 및 인구 통계를 확인하세요.</p>
          </div>
          <button
            onClick={() => handleSearch()}
            className="flex h-8 w-8 items-center justify-center border border-zinc-200 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 transition-colors"
            title="지도 새로고침"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        {/* Map container */}
        <div className="flex-1 border border-zinc-150 rounded-2xl relative bg-zinc-50 overflow-hidden flex items-center justify-center select-none">
          {/* Map Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:24px_24px] opacity-35" />

          {/* SVG Map Graphic representing Seoul Han-River and districts */}
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full max-w-[480px] max-h-[480px] relative z-10"
          >
            {/* Styled Han River representing seoul path */}
            <path
              d="M 60,240 Q 150,230 200,270 T 320,290 T 460,250"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="24"
              strokeLinecap="round"
              className="opacity-70"
            />
            <path
              d="M 60,240 Q 150,230 200,270 T 320,290 T 460,250"
              fill="none"
              stroke="#93c5fd"
              strokeWidth="14"
              strokeLinecap="round"
              className="opacity-90"
            />

            {/* Connecting Grid Lines for stylish UI vibe */}
            {districtsData.map((d1, i) =>
              districtsData.slice(i + 1).map((d2, j) => {
                // Draw line between nodes
                return (
                  <line
                    key={`${d1.id}-${d2.id}`}
                    x1={d1.coordinate.x}
                    y1={d1.coordinate.y}
                    x2={d2.coordinate.x}
                    y2={d2.coordinate.y}
                    stroke="#e4e4e7"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="opacity-40"
                  />
                );
              })
            )}

            {/* District SVG Circle Markers */}
            {districtsData.map((dist) => {
              const isSelected = selectedDistrictId === dist.id;
              const isRecommended = filteredDistricts[0]?.id === dist.id;
              
              return (
                <g
                  key={dist.id}
                  onClick={() => setSelectedDistrictId(dist.id)}
                  className="cursor-pointer group"
                >
                  {/* Outer breathing/recommended indicator */}
                  {isRecommended && (
                    <circle
                      cx={dist.coordinate.x}
                      cy={dist.coordinate.y}
                      r={dist.coordinate.radius + 10}
                      fill="none"
                      stroke="#4f46e5"
                      strokeWidth="2"
                      strokeDasharray="5 3"
                      className="animate-[spin_10s_linear_infinite] opacity-50"
                    />
                  )}

                  {/* Pulsing Selection Ring */}
                  {isSelected && (
                    <circle
                      cx={dist.coordinate.x}
                      cy={dist.coordinate.y}
                      r={dist.coordinate.radius + 6}
                      fill="none"
                      stroke="#4f46e5"
                      strokeWidth="3.5"
                      className="animate-pulse"
                    />
                  )}

                  {/* Node Circle */}
                  <circle
                    cx={dist.coordinate.x}
                    cy={dist.coordinate.y}
                    r={dist.coordinate.radius}
                    fill={isSelected ? "#e0e7ff" : "#ffffff"}
                    stroke={isSelected ? "#4f46e5" : isRecommended ? "#6366f1" : "#d4d4d8"}
                    strokeWidth={isSelected ? 3.5 : isRecommended ? 2.5 : 2}
                    className="transition-all duration-200 group-hover:stroke-indigo-400 group-hover:scale-105 shadow-sm"
                  />

                  {/* Mini Info Label inside Node */}
                  <text
                    x={dist.coordinate.x}
                    y={dist.coordinate.y - 2}
                    textAnchor="middle"
                    className={`text-[11px] font-extrabold ${
                      isSelected ? "fill-indigo-950" : "fill-zinc-800"
                    }`}
                  >
                    {dist.name.split(" ")[0]}
                  </text>
                  <text
                    x={dist.coordinate.x}
                    y={dist.coordinate.y + 11}
                    textAnchor="middle"
                    className={`text-[9px] font-bold ${
                      isSelected ? "fill-indigo-600" : "fill-zinc-400"
                    }`}
                  >
                    {dist.survivalRate}%
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Quick Legend overlay */}
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 border border-zinc-200 rounded-xl p-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] font-bold text-zinc-500 shadow-sm z-20">
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full border-2 border-indigo-600 bg-indigo-50" />
              선택된 상권
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full border-2 border-indigo-500 border-dashed bg-white" />
              성향 최적 추천지
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-5 bg-blue-300 rounded" />
              한강 (Han River)
            </span>
            <span className="ml-auto text-zinc-400">수치는 5년 평균 생존율</span>
          </div>
        </div>
      </div>

      {/* Right panel: District Deep Analytics (renders tabs for Sales/Demographics/Franchises) */}
      <div className="w-full lg:w-[420px] shrink-0 flex flex-col bg-white border border-zinc-200 rounded-3xl p-5 shadow-sm overflow-hidden h-[680px] lg:h-auto">
        {activeDistrict ? (
          <DistrictDetailWidget district={activeDistrict} chosenSector={sector} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-zinc-400">
            <AlertCircle className="h-10 w-10 text-zinc-300 mb-2.5" />
            <p className="text-sm font-bold text-zinc-500">상권을 선택해주세요</p>
            <p className="text-xs text-zinc-400 mt-1">지도의 마커를 클릭하거나 검색 추천 목록에서 상권을 선택하시면 데이터 기반 정밀 분석을 보여드립니다.</p>
          </div>
        )}
      </div>

    </div>
  );
}
