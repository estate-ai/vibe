"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  MessageSquare, ChevronLeft, ChevronRight, 
  Send, SlidersHorizontal, BarChart3, Users, 
  Layers, MapPin, ZoomIn, ZoomOut, Maximize2, RefreshCw
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { DISTRICTS, FRANCHISES, DISTRICTS as District } from "../_components/fixture/fixture";

// Outer wrapper to handle Suspense for useSearchParams
export default function Gemini12MapPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center font-mono">
        <div className="flex flex-col items-center space-y-4">
          <RefreshCw className="animate-spin text-blue-500" size={32} />
          <span>INITIALIZING IMMERSIVE MAP SYSTEM...</span>
        </div>
      </div>
    }>
      <MapDashboardContent />
    </Suspense>
  );
}

function MapDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Selected district ID from query params or default
  const initialSelected = searchParams.get("select") || "seongsu";
  const [selectedId, setSelectedId] = useState<string>(initialSelected);
  const [viewMode, setViewMode] = useState<"revenue" | "traffic" | "competition">("revenue");
  
  // Sidebars open/close states for immersive mode
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
  
  // Search state
  const [budget, setBudget] = useState<number>(8000);
  const [selectedSector, setSelectedSector] = useState<string>("전체");
  const [selectedDemographic, setSelectedDemographic] = useState<string>("전체");

  // Simulated map zoom level
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  // Chat interface state
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "agent"; text: string; time: string }>>([
    { 
      sender: "agent", 
      text: "안녕하세요. GEMINI 12 입지 분석 에이전트입니다. 왼편 지도에서 행정동을 클릭하거나 원하시는 예산/업종을 알려주시면 정밀 랭킹 및 1:1 창업 컨설팅을 제공해 드립니다.",
      time: "23:01"
    }
  ]);

  const currentDistrict = DISTRICTS.find((d) => d.id === selectedId) || DISTRICTS[0];

  useEffect(() => {
    const querySelect = searchParams.get("select");
    if (querySelect && DISTRICTS.some(d => d.id === querySelect)) {
      const timer = setTimeout(() => setSelectedId(querySelect), 0);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  // Handle district click on map
  const handleDistrictSelect = (id: string) => {
    setSelectedId(id);
    // Add brief info message to chat about selection
    const d = DISTRICTS.find((item) => item.id === id);
    if (d) {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: "agent",
          text: `[시스템 알림] '${d.name}'을(를) 탐색 중입니다. 해당 지역의 평균 매출은 월 ${d.revenue}만 원이며, 주요 소비층은 ${d.mainDemographic}입니다. 어떤 업종의 수익률이 궁금하신가요?`,
          time: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false })
        }
      ]);
    }
  };

  // Send message in chat
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    const currentTime = new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false });
    
    setChatMessages((prev) => [...prev, { sender: "user", text: userText, time: currentTime }]);
    setChatInput("");

    // Simulate AI Agent response based on keywords
    setTimeout(() => {
      let reply = "";
      const query = userText.toLowerCase();

      if (query.includes("임대료") || query.includes("월세") || query.includes("보증금")) {
        reply = `${currentDistrict.name}의 평균 평당 임대료는 약 ${currentDistrict.rent}만 원 선입니다. 강남/여의도 대비 비교적 부담이 덜하나, 주요 이면도로 카페거리의 경우 권리금 및 관리비 편차가 매우 크므로 상가임대차 법적 특약을 꼼꼼히 확인하셔야 합니다.`;
      } else if (query.includes("추천") || query.includes("업종") || query.includes("아이템")) {
        reply = `현재 성향과 자산 상황 분석 결과, ${currentDistrict.name} 상권에서는 [${currentDistrict.recommendedSectors.join(", ")}] 업종이 강세를 보입니다. 특히 젊은 소비 세대의 유입 비율을 고려할 때, 특색 있는 인테리어 중심의 카페 창업이 시장 점유율 확보에 유리합니다.`;
      } else if (query.includes("예산") || query.includes("돈") || query.includes("비용")) {
        reply = `보유 예산 ${budget}만 원 수준이시라면, ${currentDistrict.name} 이면도로의 10-15평형 가맹 카페(예: 메가커피, 빽다방 등) 또는 배달 전문 식당 창업이 안정적입니다. 여의도나 강남 대로변의 경우 초기 시설비와 권리금으로 최소 1.5억 원 이상 소요됩니다.`;
      } else {
        reply = `${currentDistrict.name}은(는) 유동인구 ${currentDistrict.footTraffic.toLocaleString()}명 수준의 활발한 상권입니다. 대화 세션을 기반으로 정밀 사업타당성 보고서를 생성해 보시겠습니까? 상단의 'AI 보고서 상세 생성' 버튼을 클릭하시면 세무, 법률 및 매출 시뮬레이션을 포함한 통합 리포트를 열람할 수 있습니다.`;
      }

      setChatMessages((prev) => [...prev, { sender: "agent", text: reply, time: currentTime }]);
    }, 800);
  };

  // Get color fill for SVG districts based on viewMode
  const getDistrictFill = (district: District) => {
    const isSelected = district.id === selectedId;
    if (isSelected) return "#2563eb"; // Accent Cobalt Blue for selected

    if (viewMode === "revenue") {
      // Scale from light gray to dark gray/indigo based on revenue
      if (district.revenue > 5000) return "#4b5563"; // Dark gray
      if (district.revenue > 3500) return "#9ca3af"; // Medium gray
      return "#e4e4e7"; // Light zinc
    } else if (viewMode === "traffic") {
      if (district.footTraffic > 80000) return "#374151";
      if (district.footTraffic > 60000) return "#71717a";
      return "#f4f4f5";
    } else {
      // Competition
      if (district.competitionLevel >= 4.5) return "#1f2937";
      if (district.competitionLevel >= 3.5) return "#a1a1aa";
      return "#e4e4e7";
    }
  };

  // Custom Chart Data for the Selected District vs Average
  const chartData = [
    { name: "평균 상권", revenue: 4100 },
    { name: currentDistrict.name, revenue: currentDistrict.revenue }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans overflow-hidden">
      {/* Immersive Top Bar */}
      <header className="h-14 border-b border-zinc-800 bg-zinc-900 px-6 flex items-center justify-between z-30">
        <div className="flex items-center space-x-6">
          <Link href="/gemini-12" className="text-lg font-black tracking-tighter text-white font-mono">
            GEMINI <span className="text-blue-500">12</span> <span className="text-[10px] text-zinc-500 font-normal ml-2 tracking-widest font-mono">IMMERSIVE MAP ENGINE V1.2</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-2 border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-mono">
            <span className="w-2 h-2 bg-emerald-500 rounded-none inline-block animate-pulse"></span>
            <span className="text-zinc-400">SYS STATUS: ONLINE</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Link 
            href="/gemini-12/report" 
            className="bg-blue-600 text-white font-mono text-xs font-bold px-4 py-2 hover:bg-white hover:text-zinc-950 transition-colors rounded-none"
          >
            AI 보고서 상세 생성
          </Link>
          <Link 
            href="/gemini-12/personal" 
            className="border border-zinc-700 text-zinc-300 font-mono text-xs px-3 py-2 hover:border-zinc-500 transition-colors rounded-none"
          >
            나의 오피스
          </Link>
        </div>
      </header>

      {/* Main Immersive Workspace */}
      <div className="flex-1 flex relative overflow-hidden">
        
        {/* LEFT PANEL: Search / Find Form */}
        {leftSidebarOpen && (
          <aside className="w-80 bg-zinc-900 border-r border-zinc-800 z-20 flex flex-col justify-between shrink-0">
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <h2 className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase flex items-center space-x-1.5">
                  <SlidersHorizontal size={12} />
                  <span>상권 탐색 필터</span>
                </h2>
                <button 
                  onClick={() => setLeftSidebarOpen(false)}
                  className="text-zinc-500 hover:text-white"
                >
                  <ChevronLeft size={16} />
                </button>
              </div>

              {/* Form Input fields */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-zinc-400 uppercase">가용 창업 예산 (보증금 포함)</label>
                  <div className="flex items-center space-x-2">
                    <input 
                      type="range" 
                      min="3000" 
                      max="30000" 
                      step="1000" 
                      value={budget} 
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full accent-blue-500 bg-zinc-950 h-1 rounded-none appearance-none"
                    />
                  </div>
                  <div className="flex justify-between font-mono text-xs text-zinc-400">
                    <span>3천만원</span>
                    <span className="text-blue-500 font-bold">{budget.toLocaleString()} 만원</span>
                    <span>3억원</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-zinc-400 uppercase">희망 창업 업종</label>
                  <select 
                    value={selectedSector} 
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 text-xs px-3 py-2 text-zinc-200 outline-none focus:border-blue-500 rounded-none"
                  >
                    <option value="전체">전체 업종</option>
                    <option value="카페">카페 / 식음료</option>
                    <option value="치킨/맥주">치킨 / 호프</option>
                    <option value="일식/이자카야">일식 / 아시안푸드</option>
                    <option value="중식/마라탕">중식 / 마라탕</option>
                    <option value="샐러드/브런치">샐러드 / 웰빙푸드</option>
                    <option value="스터디카페">스터디카페 / 무인점포</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-zinc-400 uppercase">타겟 핵심 소비층</label>
                  <select 
                    value={selectedDemographic} 
                    onChange={(e) => setSelectedDemographic(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 text-xs px-3 py-2 text-zinc-200 outline-none focus:border-blue-500 rounded-none"
                  >
                    <option value="전체">전체 연령대</option>
                    <option value="20대">20대 대학생/직장인</option>
                    <option value="30대">30대 오피스 직장인</option>
                    <option value="40대">40대 주부/고소득 사무직</option>
                  </select>
                </div>
              </div>

              {/* Reranked Recommendation List in sidebar */}
              <div className="space-y-3 pt-4 border-t border-zinc-800">
                <h3 className="text-[11px] font-mono font-bold tracking-wider text-zinc-500 uppercase">조건별 상권 스코어</h3>
                <div className="space-y-2">
                  {DISTRICTS.map((item) => {
                    // Simple logic to compute suitability score based on budget and sector
                    let score = 80;
                    if (item.revenue > budget * 0.7) score -= 15;
                    if (selectedSector !== "전체" && item.recommendedSectors.includes(selectedSector)) score += 15;
                    
                    const isSelected = item.id === selectedId;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleDistrictSelect(item.id)}
                        className={`w-full text-left p-3 border transition-colors flex justify-between items-center rounded-none ${
                          isSelected 
                            ? "border-blue-500 bg-zinc-950 text-white" 
                            : "border-zinc-800 bg-zinc-900 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold font-mono">{item.name}</div>
                          <div className="text-[10px] text-zinc-500 font-mono mt-0.5">매출 월 {item.revenue}만원</div>
                        </div>
                        <div className="text-right">
                          <span className={`text-xs font-mono font-bold ${isSelected ? "text-blue-500" : "text-zinc-400"}`}>
                            {score}점
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-zinc-800 text-[10px] text-zinc-500 font-mono">
              포인트 색상: Cobalt Blue (#2563eb)<br />
              모든 코너: Sharp Angle (rounded-none)
            </div>
          </aside>
        )}

        {/* Collapsed Left Sidebar Tab */}
        {!leftSidebarOpen && (
          <button 
            onClick={() => setLeftSidebarOpen(true)}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-zinc-900 border border-l-0 border-zinc-800 p-2 text-zinc-400 hover:text-white z-20 hover:bg-zinc-800"
          >
            <ChevronRight size={16} />
          </button>
        )}

        {/* MIDDLE CANVAS: Interactive Map Simulator */}
        <main className="flex-1 bg-zinc-950 flex flex-col justify-between relative p-4">
          {/* Map View Controller */}
          <div className="absolute top-6 left-6 z-10 bg-zinc-900/90 border border-zinc-800 p-1.5 flex space-x-1">
            <button
              onClick={() => setViewMode("revenue")}
              className={`px-3 py-1.5 text-xs font-mono font-bold rounded-none transition-all ${
                viewMode === "revenue" ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              매출 기준
            </button>
            <button
              onClick={() => setViewMode("traffic")}
              className={`px-3 py-1.5 text-xs font-mono font-bold rounded-none transition-all ${
                viewMode === "traffic" ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              유동인구
            </button>
            <button
              onClick={() => setViewMode("competition")}
              className={`px-3 py-1.5 text-xs font-mono font-bold rounded-none transition-all ${
                viewMode === "competition" ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              경쟁률
            </button>
          </div>

          {/* Map Utility Overlay (Zoom, Center) */}
          <div className="absolute bottom-6 right-6 z-10 flex flex-col space-y-2">
            <button 
              onClick={() => setZoomLevel(Math.min(zoomLevel + 10, 150))}
              className="bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-none"
            >
              <ZoomIn size={16} />
            </button>
            <button 
              onClick={() => setZoomLevel(Math.max(zoomLevel - 10, 70))}
              className="bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-none"
            >
              <ZoomOut size={16} />
            </button>
            <button 
              onClick={() => setZoomLevel(100)}
              className="bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-none"
            >
              <Maximize2 size={16} />
            </button>
          </div>

          {/* SVG Map Canvas */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden border border-zinc-900">
            <div 
              className="transition-transform duration-200 ease-out" 
              style={{ transform: `scale(${zoomLevel / 100})` }}
            >
              {/* Map grid background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 w-[800px] h-[600px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
              
              <svg width="400" height="400" className="relative z-10 select-none">
                {/* SVG definitions */}
                <g stroke="#1e293b" strokeWidth="3" fill="none">
                  {DISTRICTS.map((district) => {
                    const isSelected = district.id === selectedId;
                    const fill = getDistrictFill(district);
                    
                    return (
                      <g key={district.id} className="cursor-pointer" onClick={() => handleDistrictSelect(district.id)}>
                        <path
                          d={district.svgPath}
                          fill={fill}
                          className="transition-all hover:opacity-80"
                        />
                        {/* Map Labels */}
                        {district.id === "seongsu" && <text x="100" y="100" fill={isSelected ? "#ffffff" : "#1f2937"} fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">성수동</text>}
                        {district.id === "hongdae" && <text x="200" y="100" fill={isSelected ? "#ffffff" : "#1f2937"} fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">홍대</text>}
                        {district.id === "yeouido" && <text x="100" y="200" fill={isSelected ? "#ffffff" : "#1f2937"} fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">여의도</text>}
                        {district.id === "gangnam" && <text x="200" y="200" fill={isSelected ? "#ffffff" : "#1f2937"} fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">강남역</text>}
                        {district.id === "guro" && <text x="100" y="300" fill={isSelected ? "#ffffff" : "#1f2937"} fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">구로동</text>}
                        {district.id === "itaewon" && <text x="200" y="300" fill={isSelected ? "#ffffff" : "#1f2937"} fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">이태원</text>}
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>

          {/* Bottom District Breadcrumb / Simple status */}
          <div className="bg-zinc-900 border border-zinc-800 p-4 flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0 text-xs font-mono">
            <div className="flex items-center space-x-2">
              <MapPin className="text-blue-500" size={14} />
              <span className="text-zinc-400">선택된 상권:</span>
              <span className="font-bold text-white">{currentDistrict.name}</span>
              <span className="text-zinc-500">({currentDistrict.engName})</span>
            </div>
            <div className="flex space-x-4 text-zinc-400">
              <div>월 평균 매출: <span className="text-white font-bold">{currentDistrict.revenue} 만원</span></div>
              <div>평균 임대료: <span className="text-white font-bold">{currentDistrict.rent} 만원/평</span></div>
            </div>
          </div>
        </main>

        {/* RIGHT PANEL: Commercial Info & AI Chat Agent */}
        {rightSidebarOpen && (
          <aside className="w-96 bg-zinc-900 border-l border-zinc-800 z-20 flex flex-col justify-between shrink-0">
            {/* Upper: District Analysis Details */}
            <div className="p-5 border-b border-zinc-800 flex-1 overflow-y-auto space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <h2 className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase flex items-center space-x-1.5">
                  <BarChart3 size={12} />
                  <span>상권 지표 요약</span>
                </h2>
                <button 
                  onClick={() => setRightSidebarOpen(false)}
                  className="text-zinc-500 hover:text-white"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <div className="text-xl font-black text-white">{currentDistrict.name}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {currentDistrict.description}
                </p>
              </div>

              {/* Stat grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-zinc-800 p-3 bg-zinc-950 rounded-none">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase flex items-center space-x-1">
                    <Users size={10} />
                    <span>유동인구(일)</span>
                  </div>
                  <div className="text-sm font-bold mt-1 font-mono text-white">
                    {currentDistrict.footTraffic.toLocaleString()} 명
                  </div>
                </div>
                <div className="border border-zinc-800 p-3 bg-zinc-950 rounded-none">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase flex items-center space-x-1">
                    <Layers size={10} />
                    <span>밀집/혼잡도</span>
                  </div>
                  <div className="text-sm font-bold mt-1 font-mono text-white">
                    {currentDistrict.saturationIndex}
                  </div>
                </div>
              </div>

              {/* Recharts Revenue comparison */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-zinc-400 uppercase">상권 평균 매출 대비 비교 (만원)</div>
                <div className="h-32 border border-zinc-800 bg-zinc-950 p-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} />
                      <YAxis stroke="#52525b" fontSize={10} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", fontSize: 11 }}
                        labelStyle={{ color: "#a1a1aa" }}
                      />
                      <Bar dataKey="revenue" fill="#3f3f46">
                        <Cell fill="#3f3f46" />
                        <Cell fill="#2563eb" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Franchise Matches */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-zinc-400 uppercase">추천 상권 프랜차이즈</div>
                <div className="space-y-1.5">
                  {FRANCHISES.filter((f) => currentDistrict.recommendedSectors.includes(f.sector)).slice(0, 2).map((fran) => (
                    <div key={fran.id} className="p-3 border border-zinc-800 bg-zinc-950 flex justify-between items-center rounded-none">
                      <div>
                        <div className="text-xs font-bold text-zinc-300">{fran.name}</div>
                        <div className="text-[10px] text-zinc-500 font-mono mt-0.5">창업 비용: ~{fran.initialCost}만원</div>
                      </div>
                      <span className="text-[9px] font-mono border border-zinc-700 text-zinc-400 px-2 py-0.5">
                        {fran.sector}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Lower: AI Agent Interactive Chatbot */}
            <div className="h-80 border-t border-zinc-800 flex flex-col bg-zinc-950 justify-between">
              <div className="p-3 bg-zinc-900 border-b border-zinc-800 flex items-center space-x-1.5 text-xs font-mono font-bold text-zinc-300">
                <MessageSquare size={13} className="text-blue-500" />
                <span>AI 상권 에이전트 (HITL)</span>
              </div>

              {/* Chat Message Scroll */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 font-sans">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                    <div className={`text-[10px] text-zinc-500 font-mono mb-1`}>
                      {msg.sender === "user" ? "사용자" : "에이전트"} &bull; {msg.time}
                    </div>
                    <div className={`p-3 text-xs max-w-[85%] leading-relaxed ${
                      msg.sender === "user" 
                        ? "bg-blue-600 text-white rounded-none" 
                        : "bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendMessage} className="p-2 border-t border-zinc-800 bg-zinc-900 flex space-x-2">
                <input
                  type="text"
                  placeholder="예: 예산 대비 추천 프랜차이즈는?"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 bg-zinc-950 border border-zinc-800 text-xs px-3 py-2 text-zinc-200 outline-none focus:border-blue-500 rounded-none"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-none transition-colors"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </aside>
        )}

        {/* Collapsed Right Sidebar Tab */}
        {!rightSidebarOpen && (
          <button 
            onClick={() => setRightSidebarOpen(true)}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-zinc-900 border border-r-0 border-zinc-800 p-2 text-zinc-400 hover:text-white z-20 hover:bg-zinc-800"
          >
            <ChevronLeft size={16} />
          </button>
        )}

      </div>
    </div>
  );
}
