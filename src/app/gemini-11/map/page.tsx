"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Compass, Info, MessageSquare, ChevronLeft, X, ArrowUpRight, Send } from "lucide-react";
import { Button, Badge, Input, Tabs } from "../_components/ui";
import { districts, DistrictData, ragAnswers } from "../_components/fixture/data";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as ChartTooltip, LineChart, Line } from "recharts";

function MapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activePersonaTag = searchParams.get("persona") || "";

  // Left Sidebar Tab
  const [leftTab, setLeftTab] = useState("search"); // "search" | "list"

  // Right Sidebar State
  const [rightPanel, setRightPanel] = useState<"detail" | "agent" | null>("detail");

  // Selected District
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictData>(districts[0]);

  // Hovered District for map tooltip
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictData | null>(null);

  // Search/Filter Form Inputs
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [sectorFilter, setSectorFilter] = useState("all");

  // AI Agent Chat messages
  const [chatMessages, setChatMessages] = useState<
    { sender: "user" | "agent"; text: string; time: string }[]
  >([
    {
      sender: "agent",
      text: "안녕하세요! 예비 창업주님을 위한 AI 상권 어드바이저입니다. 왼쪽의 상권 정보나 추천 가이드를 확인하고 궁금한 점을 질문해 보세요.",
      time: "10:00",
    },
  ]);
  const [chatInput, setChatInput] = useState("");

  // Apply default persona filters on mount
  useEffect(() => {
    if (activePersonaTag) {
      if (activePersonaTag.includes("DELIVERY")) {
        const match = districts.find(d => d.id === "gwanak-univ");
        setTimeout(() => {
          setBudgetFilter("low");
          setSectorFilter("restaurant");
          if (match) setSelectedDistrict(match);
        }, 0);
      } else if (activePersonaTag.includes("PREMIUM")) {
        const match = districts.find(d => d.id === "seongsu-dong");
        setTimeout(() => {
          setBudgetFilter("premium");
          setSectorFilter("cafe");
          if (match) setSelectedDistrict(match);
        }, 0);
      } else if (activePersonaTag.includes("SAFE")) {
        const match = districts.find(d => d.id === "eunpyeong-residential");
        setTimeout(() => {
          setBudgetFilter("mid");
          setSectorFilter("cafe");
          if (match) setSelectedDistrict(match);
        }, 0);
      } else if (activePersonaTag.includes("PUB")) {
        const match = districts.find(d => d.id === "hongdae-univ");
        setTimeout(() => {
          setBudgetFilter("high");
          setSectorFilter("pub");
          if (match) setSelectedDistrict(match);
        }, 0);
      }
    }
  }, [activePersonaTag]);

  // Filtered districts list
  const filteredDistricts = districts.filter((d) => {
    // Sector filter
    if (sectorFilter !== "all") {
      if (sectorFilter === "cafe" && !d.keySector.includes("카페")) return false;
      if (sectorFilter === "restaurant" && !d.keySector.includes("한식") && !d.keySector.includes("일식") && !d.keySector.includes("치킨") && !d.keySector.includes("퓨전")) return false;
      if (sectorFilter === "pub" && !d.keySector.includes("주점")) return false;
    }
    // Budget filter mapping
    if (budgetFilter !== "all") {
      if (budgetFilter === "low" && d.avgRevenue > 4000) return false;
      if (budgetFilter === "premium" && d.avgRevenue < 5000) return false;
    }
    return true;
  });

  // Handle RAG preset click
  const handlePresetQuestion = (question: string) => {
    const time = new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" });
    const userMsg = { sender: "user" as const, text: question, time };
    
    // Find matching RAG answer
    let responseText = "해당 질문에 대한 데이터가 RAG에 존재하지 않습니다. 상권 관련 다른 키워드로 검색해 보세요.";
    for (const key in ragAnswers) {
      if (question.includes(key)) {
        responseText = ragAnswers[key];
        break;
      }
    }

    const agentMsg = {
      sender: "agent" as const,
      text: responseText,
      time,
    };

    setChatMessages((prev) => [...prev, userMsg, agentMsg]);
  };

  // Handle custom chat submit
  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const time = new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" });
    const userMsg = { sender: "user" as const, text: chatInput, time };
    
    let answerText = `질문하신 '${chatInput}'에 대해 분석한 결과, 현재 ${selectedDistrict.name}의 ${selectedDistrict.keySector} 추천 등급은 1등급입니다. 상세 분석은 상단 'AI 리포트 생성' 버튼을 클릭해 전체 보고서를 열어 확인하실 수 있습니다.`;
    
    // Match against simple keywords
    if (chatInput.includes("임대료") || chatInput.includes("월세")) {
      answerText = ragAnswers["성수동 카페거리 임대료"];
    } else if (chatInput.includes("대출") || chatInput.includes("자금")) {
      answerText = ragAnswers["창업 자금 대출 절차"];
    } else if (chatInput.includes("배달") || chatInput.includes("포장")) {
      answerText = ragAnswers["배달 전문점 생존 전략"];
    }

    const agentMsg = {
      sender: "agent" as const,
      text: answerText,
      time,
    };

    setChatMessages((prev) => [...prev, userMsg, agentMsg]);
    setChatInput("");
  };

  const handleGenerateReport = () => {
    router.push(`/gemini-11/report?district=${selectedDistrict.id}&persona=${activePersonaTag || "STANDARD_USER"}`);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden h-[calc(100vh-5.5rem)] relative">
      
      {/* 1. Left Control Panel */}
      <aside className="w-full md:w-80 border-r-2 border-black bg-white flex flex-col shrink-0 z-10">
        <Tabs
          tabs={[
            { id: "search", label: "상권 찾기 (길찾기)" },
            { id: "list", label: "상권 필터 목록" },
          ]}
          activeTab={leftTab}
          onChange={(tab) => setLeftTab(tab)}
        />

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
          {leftTab === "search" ? (
            <div className="flex flex-col gap-4">
              <div className="border border-black p-3 bg-neutral-50 font-mono text-[11px] leading-relaxed text-neutral-600">
                <span className="text-blue-600 font-bold">[INFO]</span> 예산과 타겟 상권을 입력하여 가장 점수가 높은 행정동 상권을 빠르게 역산해 내는 모드입니다.
              </div>

              {/* Form elements */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-bold text-neutral-500">예산 규모</label>
                <select
                  value={budgetFilter}
                  onChange={(e) => setBudgetFilter(e.target.value)}
                  className="border-2 border-black p-2 font-mono text-xs w-full bg-white focus:outline-none"
                >
                  <option value="all">전체 예산 범위</option>
                  <option value="low">3천만 원 이하 (소자본)</option>
                  <option value="mid">3천 ~ 8천만 원 (실속)</option>
                  <option value="premium">8천만 원 초과 (프리미엄)</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs font-bold text-neutral-500">희망 상권 주분야</label>
                <select
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  className="border-2 border-black p-2 font-mono text-xs w-full bg-white focus:outline-none"
                >
                  <option value="all">전체 업종</option>
                  <option value="cafe">카페 / 디저트 전문점</option>
                  <option value="restaurant">음식 F&B (배달/홀)</option>
                  <option value="pub">주점 / 이자카야</option>
                </select>
              </div>

              <Button
                variant="primary"
                size="sm"
                className="w-full mt-2"
                onClick={() => {
                  if (filteredDistricts.length > 0) {
                    setSelectedDistrict(filteredDistricts[0]);
                  }
                }}
              >
                검색된 상권 추천 ({filteredDistricts.length}건)
              </Button>

              {activePersonaTag && (
                <div className="border border-blue-500 bg-blue-50 p-3 mt-2">
                  <div className="font-mono text-[10px] font-bold text-blue-600 mb-1">
                    적용 중인 성향 필터
                  </div>
                  <div className="text-xs font-mono font-bold text-neutral-800">
                    {activePersonaTag}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="font-mono text-[10px] text-neutral-400 mb-2">{"// TOTAL_RECORDS:"} {districts.length}</div>
              {districts.map((dist) => {
                const isSelected = dist.id === selectedDistrict.id;
                return (
                  <button
                    key={dist.id}
                    onClick={() => setSelectedDistrict(dist)}
                    className={`text-left p-3 border border-black font-mono text-xs transition-colors cursor-pointer flex justify-between items-center ${
                      isSelected
                        ? "bg-black text-white"
                        : "bg-white text-black hover:bg-neutral-50"
                    }`}
                  >
                    <div>
                      <div className="font-bold">{dist.name}</div>
                      <div className={`text-[10px] ${isSelected ? "text-neutral-300" : "text-neutral-500"}`}>
                        {dist.keySector}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-blue-600">★ {dist.survivalRate}%</div>
                      <div className="text-[9px] opacity-70">매출: {dist.avgRevenue}만</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </aside>

      {/* 2. Center: Immersive GIS Visual Map */}
      <section className="flex-1 bg-neutral-100 flex flex-col relative min-h-[300px] md:min-h-0">
        
        {/* Map Header Panel overlay */}
        <div className="absolute top-4 left-4 z-10 bg-white border-2 border-black p-3 font-mono text-xs flex items-center gap-3">
          <Compass className="text-blue-600 animate-spin" size={16} />
          <div>
            <div className="font-extrabold uppercase">[SEOUL_DISTRICTS_MAPPING]</div>
            <div className="text-[10px] text-neutral-500">행정동 폴리곤을 클릭하여 활성화하세요</div>
          </div>
        </div>

        {/* Map Interactive Canvas */}
        <div className="flex-1 flex items-center justify-center p-6 select-none relative overflow-hidden">
          
          {/* Custom SVG Stylized Map Grid representing administrative sectors */}
          <svg
            viewBox="0 0 440 320"
            className="w-full max-w-lg h-auto border-2 border-black bg-white shadow-inner p-4"
          >
            {/* Grid Background */}
            <defs>
              <pattern id="mapGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f0f0f0" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mapGrid)" />

            {/* Custom Interactive Administrative Blocks */}
            {districts.map((dist) => {
              const isSelected = dist.id === selectedDistrict.id;
              const isHovered = hoveredDistrict?.id === dist.id;
              const isFilteredOut = !filteredDistricts.some((fd) => fd.id === dist.id);

              return (
                <g
                  key={dist.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedDistrict(dist)}
                  onMouseEnter={() => setHoveredDistrict(dist)}
                  onMouseLeave={() => setHoveredDistrict(null)}
                >
                  {/* District Shape (Square grid representation for minimalist theme) */}
                  <rect
                    x={dist.cx - 40}
                    y={dist.cy - 40}
                    width="80"
                    height="80"
                    fill={
                      isSelected
                        ? "#0055FF"
                        : isHovered
                        ? "#e0e7ff"
                        : isFilteredOut
                        ? "#f5f5f5"
                        : "#ffffff"
                    }
                    stroke="#000000"
                    strokeWidth={isSelected ? "3" : "2"}
                    className="transition-all duration-150"
                  />
                  {/* Label overlay inside block */}
                  <text
                    x={dist.cx}
                    y={dist.cy - 5}
                    textAnchor="middle"
                    className={`font-mono text-[10px] font-bold ${
                      isSelected ? "fill-white" : "fill-black"
                    }`}
                  >
                    {dist.name.replace(" 상권", "").replace(" 카페거리", "").replace(" 직장가 상권", "")}
                  </text>
                  <text
                    x={dist.cx}
                    y={dist.cy + 12}
                    textAnchor="middle"
                    className={`font-mono text-[9px] opacity-80 ${
                      isSelected ? "fill-blue-100" : "fill-neutral-500"
                    }`}
                  >
                    {dist.avgRevenue}만원
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Map Hover Tooltip popup */}
          {hoveredDistrict && (
            <div
              className="absolute pointer-events-none bg-black text-white p-3 font-mono text-[11px] border border-white"
              style={{
                left: `${hoveredDistrict.cx + 20}px`,
                top: `${hoveredDistrict.cy - 10}px`,
              }}
            >
              <div className="font-bold text-yellow-400">{hoveredDistrict.name}</div>
              <div>평균매출: {hoveredDistrict.avgRevenue}만 원</div>
              <div>생존율: {hoveredDistrict.survivalRate}%</div>
              <div>대표업종: {hoveredDistrict.keySector}</div>
            </div>
          )}
        </div>

        {/* Floating Mini Compass Zoom tools */}
        <div className="absolute bottom-4 left-4 z-10 bg-white border border-black p-2 flex gap-1 font-mono text-xs">
          <button className="px-2 py-0.5 border border-neutral-300 hover:bg-neutral-100 font-bold cursor-pointer">+</button>
          <button className="px-2 py-0.5 border border-neutral-300 hover:bg-neutral-100 font-bold cursor-pointer">-</button>
          <span className="px-2 py-0.5 text-neutral-400 font-semibold select-none">MOCK_GIS</span>
        </div>
      </section>

      {/* 3. Right side Details / AI Agent panel */}
      {rightPanel && (
        <aside className="w-full md:w-96 border-l-2 border-black bg-white flex flex-col shrink-0 z-10 overflow-y-auto">
          {/* Header to toggle panels */}
          <div className="flex border-b-2 border-black bg-neutral-50">
            <button
              onClick={() => setRightPanel("detail")}
              className={`flex-1 py-3 text-xs font-mono font-bold border-r border-black flex items-center justify-center gap-1.5 cursor-pointer ${
                rightPanel === "detail" ? "bg-white text-black font-extrabold" : "text-neutral-500 hover:bg-neutral-100"
              }`}
            >
              <Info size={14} /> 상권 기본 통계
            </button>
            <button
              onClick={() => setRightPanel("agent")}
              className={`flex-1 py-3 text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                rightPanel === "agent" ? "bg-white text-black font-extrabold" : "text-neutral-500 hover:bg-neutral-100"
              }`}
            >
              <MessageSquare size={14} /> AI 에이전트 대화
            </button>
            <button
              onClick={() => setRightPanel(null)}
              className="p-3 hover:bg-neutral-100 border-l border-black cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {/* Panel Contents */}
          <div className="flex-1 p-4 flex flex-col gap-6">
            {rightPanel === "detail" ? (
              <div className="flex flex-col gap-6">
                
                {/* District Header Title */}
                <div>
                  <Badge variant="blue" className="mb-2">ACTIVE_DISTRICT_TOWER</Badge>
                  <h3 className="text-xl font-mono font-black uppercase text-neutral-900 leading-none mb-1">
                    {selectedDistrict.name}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed font-sans mt-2">
                    {selectedDistrict.description}
                  </p>
                </div>

                <div className="border-t border-black pt-4 grid grid-cols-2 gap-4">
                  <div className="border border-black p-2 bg-neutral-50">
                    <div className="font-mono text-[10px] text-neutral-500">월평균 매출액</div>
                    <div className="font-mono text-base font-extrabold text-blue-600 mt-1">
                      {selectedDistrict.avgRevenue.toLocaleString()}만 원
                    </div>
                  </div>
                  <div className="border border-black p-2 bg-neutral-50">
                    <div className="font-mono text-[10px] text-neutral-500">직전분기 성장률</div>
                    <div className="font-mono text-base font-extrabold text-orange-500 mt-1">
                      +{selectedDistrict.growthRate}%
                    </div>
                  </div>
                </div>

                {/* Demographic Age Ratio Recharts Bar Chart */}
                <div>
                  <h4 className="font-mono font-bold text-xs text-neutral-700 mb-2 border-b border-black pb-1 uppercase">
                    [연령대 유동인구 분포]
                  </h4>
                  <div className="h-44 w-full border border-neutral-200 bg-white p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={selectedDistrict.demographics} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <XAxis dataKey="age" tick={{ fontSize: 9, fontFamily: "monospace" }} />
                        <YAxis tick={{ fontSize: 9, fontFamily: "monospace" }} />
                        <ChartTooltip contentStyle={{ fontSize: "10px", fontFamily: "monospace" }} />
                        <Bar dataKey="ratio" fill="#0055FF" stroke="#000000" strokeWidth={1} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Hourly Traffic Line Chart */}
                <div>
                  <h4 className="font-mono font-bold text-xs text-neutral-700 mb-2 border-b border-black pb-1 uppercase">
                    [시간대별 유동인구 트래픽]
                  </h4>
                  <div className="h-44 w-full border border-neutral-200 bg-white p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={selectedDistrict.hourlyTraffic} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="hour" tick={{ fontSize: 9, fontFamily: "monospace" }} />
                        <YAxis tick={{ fontSize: 9, fontFamily: "monospace" }} />
                        <ChartTooltip contentStyle={{ fontSize: "10px", fontFamily: "monospace" }} />
                        <Line type="monotone" dataKey="traffic" stroke="#FF5A00" strokeWidth={3} dot={{ r: 4, stroke: "#000000" }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recommended franchises list */}
                <div>
                  <h4 className="font-mono font-bold text-xs text-neutral-700 mb-2 border-b border-black pb-1 uppercase">
                    [추천 입점 프랜차이즈 후보]
                  </h4>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedDistrict.recommendedFranchises.map((fran) => (
                      <span key={fran} className="bg-neutral-100 border border-black text-xs font-mono font-bold px-2 py-0.5">
                        {fran}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI report generator button */}
                <Button variant="accent" size="md" className="w-full flex items-center justify-center gap-2 mt-2" onClick={handleGenerateReport}>
                  이 상권 AI 리포트 생성 <ArrowUpRight size={16} />
                </Button>

              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between h-full gap-4">
                
                {/* Scrollable messages area */}
                <div className="flex-1 overflow-y-auto max-h-[300px] border border-black p-3 bg-neutral-50 flex flex-col gap-3 font-mono text-xs">
                  {chatMessages.map((msg, idx) => {
                    const isUser = msg.sender === "user";
                    return (
                      <div key={idx} className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                        <div className={`p-2 border ${isUser ? "bg-black text-white border-black" : "bg-white text-black border-black"} max-w-[85%] break-all`}>
                          {msg.text}
                        </div>
                        <span className="text-[8px] text-neutral-400 mt-0.5">{msg.time}</span>
                      </div>
                    );
                  })}
                </div>

                {/* RAG presets helper questions */}
                <div>
                  <div className="font-mono text-[9px] text-neutral-400 mb-2">{"// RAG_PRESET_FAQ_HELP"}</div>
                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={() => handlePresetQuestion("성수동 카페거리 임대료 현황은 어떻게 되나요?")}
                      className="text-left font-mono text-[10px] font-bold hover:text-blue-600 border border-neutral-300 p-2 hover:border-black bg-white transition-colors cursor-pointer"
                    >
                      Q. 성수동 카페거리 임대료 현황?
                    </button>
                    <button
                      onClick={() => handlePresetQuestion("창업 자금 대출 절차에 필요한 조건은?")}
                      className="text-left font-mono text-[10px] font-bold hover:text-blue-600 border border-neutral-300 p-2 hover:border-black bg-white transition-colors cursor-pointer"
                    >
                      Q. 창업 자금 대출 절차와 조건?
                    </button>
                    <button
                      onClick={() => handlePresetQuestion("배달 전문점의 효과적인 상권 생존 전략은?")}
                      className="text-left font-mono text-[10px] font-bold hover:text-blue-600 border border-neutral-300 p-2 hover:border-black bg-white transition-colors cursor-pointer"
                    >
                      Q. 배달 전문점의 상권 생존 전략?
                    </button>
                  </div>
                </div>

                {/* Input form */}
                <form onSubmit={handleChatSubmit} className="flex gap-2 border-t border-neutral-200 pt-3">
                  <Input
                    placeholder="AI 에이전트에게 상권 조건 질문..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    className="flex-1 text-xs"
                  />
                  <Button variant="primary" type="submit" size="sm" className="flex items-center justify-center p-2.5">
                    <Send size={14} />
                  </Button>
                </form>

              </div>
            )}
          </div>
        </aside>
      )}

      {/* Hidden button to restore sidebar if collapsed */}
      {!rightPanel && (
        <button
          onClick={() => setRightPanel("detail")}
          className="absolute right-4 top-4 z-20 bg-white border-2 border-black p-2 flex items-center justify-center hover:bg-neutral-50 shadow-md cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>
      )}
    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense fallback={<div className="p-8 font-mono text-xs">상권 정보를 가져오는 중...</div>}>
      <MapContent />
    </Suspense>
  );
}
