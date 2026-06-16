"use client";

import { useState, useEffect } from "react";
import { districtsData, District, userTowers, UserTower } from "../fixture/data";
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
    const saved = localStorage.getItem("g10_user_tower");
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
    if (sorted.length > 0 && !selectedDistrictId) {
      setSelectedDistrictId(sorted[0].id);
    }
  };

  // Run initial search on form state change
  useEffect(() => {
    const timer = setTimeout(() => handleSearch(), 0);
    return () => clearTimeout(timer);
  }, [sector, budget, targetAge]);

  const activeDistrict = districtsData.find(d => d.id === selectedDistrictId) || null;

  return (
    <div className="flex flex-col lg:flex-row flex-1 w-full max-w-7xl mx-auto px-4 py-6 gap-6 min-h-[calc(100vh-4rem)]">
      
      {/* Left panel: Form Search / AI Agent */}
      <div className="w-full lg:w-[380px] shrink-0 flex flex-col bg-white border border-zinc-950 rounded-none overflow-hidden h-[680px] lg:h-auto">
        {/* Panel Tabs */}
        <div className="flex border-b border-zinc-950 bg-zinc-50">
          <button
            onClick={() => setActiveTab("search")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-mono font-bold transition-all rounded-none ${
              activeTab === "search"
                ? "bg-white text-zinc-950 border-r border-zinc-950 border-b-2 border-b-blue-600"
                : "text-zinc-500 hover:text-zinc-950 border-r border-zinc-200"
            }`}
          >
            <Compass className="h-4 w-4" />
            MATCH SEARCH
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-mono font-bold transition-all rounded-none ${
              activeTab === "ai"
                ? "bg-white text-zinc-950 border-b-2 border-b-blue-600"
                : "text-zinc-500 hover:text-zinc-950"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            AI CONSULT
          </button>
        </div>

        {/* Tab content */}
        <div className="flex-1 flex flex-col overflow-y-auto min-h-0 bg-white">
          {activeTab === "search" ? (
            <div className="p-5 flex flex-col gap-6">
              {/* Profile notification */}
              {userTower && (
                <div className="p-4 border border-zinc-950 bg-zinc-50 rounded-none flex items-start gap-3">
                  <div className="mt-0.5">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-extrabold text-zinc-950">
                      {userTower.title.toUpperCase()} LOADED
                    </h4>
                    <p className="text-[11px] text-zinc-600 mt-1 leading-relaxed">
                      설문조사 결과를 토대로 업종과 자본금, 타겟층이 자동 매핑되어 있습니다.
                    </p>
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSearch} className="flex flex-col gap-4">
                {/* Sector */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-500">창업 희망 업종</label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full h-10 px-3 border border-zinc-950 bg-white text-xs font-bold text-zinc-950 outline-none focus:border-blue-600 rounded-none appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='black' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`, backgroundPosition: 'right 10px center', backgroundRepeat: 'no-repeat' }}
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
                  <div className="flex justify-between items-center text-xs font-mono font-bold text-zinc-500">
                    <span>가용 자본금</span>
                    <span className="text-blue-600 font-extrabold text-sm">{budget}천만원</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="400"
                    step="10"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full h-1 bg-zinc-200 accent-blue-600 cursor-pointer rounded-none"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-zinc-400">
                    <span>3,000만원</span>
                    <span>4억원 이상</span>
                  </div>
                </div>

                {/* Target Demographics */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-500">주요 타겟 고객층</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["20대 이하", "30대", "40대", "50대 이상"].map((age) => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => setTargetAge(age)}
                        className={`h-9 border text-xs font-mono font-bold transition-all rounded-none ${
                          targetAge === age
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-zinc-300 bg-white text-zinc-600 hover:border-zinc-950"
                        }`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>
              </form>

              {/* Recommended list results */}
              <div className="border-t border-zinc-950 pt-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-mono font-extrabold text-zinc-950 flex items-center gap-1.5">
                    <BarChart3 className="h-4 w-4 text-blue-600" />
                    RECOMMENDED ({filteredDistricts.length})
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-400">SCORE RANKING</span>
                </div>

                <div className="flex flex-col gap-3">
                  {filteredDistricts.map((dist, idx) => {
                    const isSelected = selectedDistrictId === dist.id;
                    const isTop = idx === 0;
                    return (
                      <button
                        key={dist.id}
                        onClick={() => setSelectedDistrictId(dist.id)}
                        className={`text-left p-4 border transition-all rounded-none ${
                          isSelected
                            ? "border-blue-600 bg-zinc-50"
                            : "border-zinc-200 bg-white hover:border-zinc-950"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <span className="font-bold text-zinc-950 text-xs flex items-center gap-1.5">
                            {dist.name}
                            {isTop && (
                              <span className="text-[9px] font-mono font-extrabold text-white bg-blue-600 px-1">
                                BEST
                              </span>
                            )}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500">
                            {dist.avgRent}만원/평
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500 line-clamp-2 leading-relaxed mb-2">
                          {dist.description}
                        </p>
                        <div className="flex items-center gap-3 text-[9px] font-mono text-zinc-400 font-bold">
                          <span>
                            생존율: <strong className="text-zinc-800">{dist.survivalRate}%</strong>
                          </span>
                          <span>
                            경쟁도: <strong className="text-zinc-800">{dist.competitionScore}/10</strong>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <AIAgentWidget district={activeDistrict} />
          )}
        </div>
      </div>

      {/* Middle panel: Map visualization */}
      <div className="flex-1 flex flex-col bg-white border border-zinc-950 rounded-none p-5 min-h-[450px] lg:min-h-0">
        <div className="flex justify-between items-start mb-4 border-b border-zinc-100 pb-4">
          <div>
            <h2 className="text-sm font-mono font-extrabold text-zinc-950 flex items-center gap-1.5">
              <Compass className="h-4 w-4 text-blue-600" />
              SEOUL DISTRICT INTERACTIVE MAP
            </h2>
            <p className="text-[11px] text-zinc-400 mt-1 font-mono">
              지도의 마커를 클릭하여 해당 지역의 고해상도 상권 매출 및 인구 통계를 즉시 로드합니다.
            </p>
          </div>
          <button
            onClick={() => handleSearch()}
            className="flex h-8 w-8 items-center justify-center border border-zinc-950 text-zinc-600 hover:text-white hover:bg-zinc-950 transition-colors rounded-none"
            title="지도 새로고침"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        {/* Map container */}
        <div className="flex-1 border border-zinc-950 relative bg-zinc-50 flex items-center justify-center select-none rounded-none overflow-hidden">
          {/* Map Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:30px_30px] opacity-40" />

          {/* SVG Map Graphic */}
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full max-w-[440px] max-h-[440px] relative z-10"
          >
            {/* Styled Han River */}
            <path
              d="M 60,240 Q 150,230 200,270 T 320,290 T 460,250"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="20"
              strokeLinecap="square"
              className="opacity-80"
            />
            <path
              d="M 60,240 Q 150,230 200,270 T 320,290 T 460,250"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="square"
              className="opacity-45"
            />

            {/* Connecting Grid Lines */}
            {districtsData.map((d1, i) =>
              districtsData.slice(i + 1).map((d2, j) => {
                return (
                  <line
                    key={`${d1.id}-${d2.id}`}
                    x1={d1.coordinate.x}
                    y1={d1.coordinate.y}
                    x2={d2.coordinate.x}
                    y2={d2.coordinate.y}
                    stroke="#d4d4d8"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    className="opacity-50"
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
                  {/* Selection Square indicator */}
                  {isSelected && (
                    <rect
                      x={dist.coordinate.x - 30}
                      y={dist.coordinate.y - 30}
                      width="60"
                      height="60"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="2"
                      className="animate-pulse"
                    />
                  )}

                  {/* Recommendation Ring */}
                  {isRecommended && !isSelected && (
                    <rect
                      x={dist.coordinate.x - 26}
                      y={dist.coordinate.y - 26}
                      width="52"
                      height="52"
                      fill="none"
                      stroke="#09090b"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  )}

                  {/* Node Circle */}
                  <circle
                    cx={dist.coordinate.x}
                    cy={dist.coordinate.y}
                    r={24}
                    fill={isSelected ? "#09090b" : "#ffffff"}
                    stroke={isSelected ? "#2563eb" : "#09090b"}
                    strokeWidth={isSelected ? 3 : 1.5}
                    className="transition-all duration-150 group-hover:stroke-blue-600"
                  />

                  {/* Mini Info Label inside Node */}
                  <text
                    x={dist.coordinate.x}
                    y={dist.coordinate.y + 4}
                    textAnchor="middle"
                    className={`text-[9px] font-mono font-extrabold ${
                      isSelected ? "fill-white" : "fill-zinc-950"
                    }`}
                  >
                    {dist.name.split(" ")[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Quick Legend overlay */}
          <div className="absolute bottom-4 left-4 right-4 bg-white border border-zinc-950 p-3 flex flex-wrap gap-x-4 gap-y-1 text-[9px] font-mono font-bold text-zinc-500 rounded-none z-20">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 border border-blue-600 bg-zinc-950" />
              SELECTED DISTRICT
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 border border-zinc-950 border-dashed bg-white" />
              RECOMMENDED DEST
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-4 bg-blue-600" />
              HAN RIVER
            </span>
          </div>
        </div>
      </div>

      {/* Right panel: District Deep Analytics */}
      <div className="w-full lg:w-[420px] shrink-0 flex flex-col bg-white border border-zinc-950 rounded-none p-5 overflow-hidden h-[680px] lg:h-auto">
        {activeDistrict ? (
          <DistrictDetailWidget district={activeDistrict} chosenSector={sector} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-zinc-400 font-mono">
            <AlertCircle className="h-8 w-8 text-zinc-300 mb-2" />
            <p className="text-xs font-bold text-zinc-600">SELECT DISTRICT</p>
            <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">
              지도의 마커 혹은 추천 상권 목록을 클릭하시면 데이터 기반 정밀 상권 리포트 및 프랜차이즈 매칭 정보를 확인하실 수 있습니다.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
