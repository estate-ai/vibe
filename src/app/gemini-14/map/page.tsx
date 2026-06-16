"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  
  Filter,
  MessageSquare,
  FileText,
  User,
  HelpCircle,
  X,
  Send,
  BookOpen,
  TrendingUp,
  Sparkles,
  Info,
  ChevronLeft,
  
  
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from "recharts";

import { Button } from "../_components/ui/button";
import { districtsData, DistrictData, personaResults } from "../_components/fixture/data";

// Inner Map component to handle search params
function MapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const personaQuery = searchParams.get("persona");

  // State Variables
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictData | null>(null);
  const [activeTab, setActiveTab] = useState<"sectors" | "demographics" | "traffic">("traffic");
  
  // Left Sidebar State
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [budgetRange, setBudgetRange] = useState<string>("all");
  const [targetDemographic, setTargetDemographic] = useState<string>("all");
  const [recommendationsOnly, setRecommendationsOnly] = useState(false);

  // Right AI Sidebar State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{ sender: "user" | "ai"; text: string }[]>([
    {
      sender: "ai",
      text: "안녕하세요! GEMINI-14 AI 창업 컨설턴트입니다. 왼쪽 지도에서 행정동 상권을 선택하시거나, 하단 질문을 클릭하시면 실시간 빅데이터 분석 답변을 드립니다."
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Onboarding Persona state
  const [userPersona, setUserPersona] = useState<string | null>(null);

  useEffect(() => {
    // Load persona from URL or LocalStorage
    const persona = personaQuery || localStorage.getItem("g14_persona");
    if (persona) {
      setUserPersona(persona);
      setRecommendationsOnly(true);
      // Pre-select first recommended district if none selected
      const pInfo = personaResults[persona];
      if (pInfo && pInfo.recommendedDistricts.length > 0) {
        const matchingDist = districtsData.find((d) => d.id === pInfo.recommendedDistricts[0]);
        if (matchingDist) {
          setSelectedDistrict(matchingDist);
        }
      }
    } else {
      // Default select Gangnam on load
      setSelectedDistrict(districtsData[0]);
    }
  }, [personaQuery]);

  // Handle district selection
  const handleSelectDistrict = (district: DistrictData) => {
    setSelectedDistrict(district);
    
    // Add custom greeting in AI Chat about the district
    const welcomeMsg = {
      sender: "ai" as const,
      text: `[${district.nameKo}] 분석을 시작합니다. 이 지역의 평균 월 매출은 ${district.avgSales.toLocaleString()}만원 이며, 3개년 생존율은 ${district.survivalRate3Year}% 입니다. 특히 어떤 부분(예: 성별/연령 유동인구 패턴, 유력 프랜차이즈 후보군)에 대해 알아볼까요?`
    };
    setChatHistory((prev) => [...prev, welcomeMsg]);
  };

  // Filter districts based on current user filters
  const filteredDistricts = districtsData.filter((dist) => {
    // Category check
    if (selectedCategory !== "all") {
      const hasSector = dist.topSectors.some((s) => s.sector.includes(selectedCategory));
      if (!hasSector) return false;
    }
    // Budget check
    if (budgetRange !== "all") {
      const pInfo = userPersona ? personaResults[userPersona] : null;
      if (budgetRange === "low" && dist.avgSales > 3000) return false;
      if (budgetRange === "high" && dist.avgSales < 3500) return false;
    }
    // Persona recommendation check
    if (recommendationsOnly && userPersona) {
      const pInfo = personaResults[userPersona];
      if (pInfo && !pInfo.recommendedDistricts.includes(dist.id)) return false;
    }
    return true;
  });

  // Simulator for AI Chat responses
  const handleSendChat = (text: string) => {
    if (!text.trim()) return;

    const userMsg = { sender: "user" as const, text };
    setChatHistory((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    // Dynamic AI response mockup
    setTimeout(() => {
      let aiText = "";
      const distName = selectedDistrict ? selectedDistrict.nameKo : "서울 주요 상권";
      
      const q = text.toLowerCase();
      if (q.includes("매출") || q.includes("돈")) {
        aiText = `${distName}의 최근 분기 카드사 가동 데이터를 분석해보면, 주말 요식업종의 결제 비중이 전체의 42.1%로 평일 대비 강세를 보입니다. 주간 평균 결제액 단가는 약 24,500원 선으로 전년 동기 대비 약 4.2% 성장했습니다.`;
      } else if (q.includes("생존") || q.includes("폐업") || q.includes("위험")) {
        aiText = `${distName}의 3년 평균 매장 생존율은 ${selectedDistrict?.survivalRate3Year}% 입니다. 특히 진입장벽이 낮은 소규모 카페 업종의 밀집도가 높아 경쟁 포화 지수가 높은 편이므로 독창적인 시그니처 브랜딩이나 배달 특화 전략을 융합하는 편이 위험을 상쇄합니다.`;
      } else if (q.includes("추천") || q.includes("프랜차이즈")) {
        const brands = selectedDistrict?.recommendedFranchises.map(f => f.name).join(", ");
        aiText = `${distName} 내 추천 안정 프랜차이즈 브랜드로는 [ ${brands} ] 등이 입점하기에 적절한 평점을 유지하고 있습니다. 투자 자본규모 대비 입점 권리금 수준을 조절하는 것이 중요합니다.`;
      } else {
        aiText = `요청하신 창업 질문을 RAG 정보 데이터베이스(임대차 보호 한도액 및 대출 이율 등)와 연결하여 분석 중입니다. ${distName}은 탄탄한 배후 유동인구를 기반으로 매출 변동성이 비교적 적은 안전자산 성향에 해당합니다.`;
      }

      setChatHistory((prev) => [...prev, { sender: "ai", text: aiText }]);
      setIsTyping(false);
    }, 800);
  };

  // Preset prompts for quick chat triggers
  const presetPrompts = [
    { text: "주말 매출 요식업 비중은?", action: () => handleSendChat("선택된 상권의 주말 매출 비중과 요식업 비중이 어떻게 되나요?") },
    { text: "경쟁 포화도 및 위험 요소는?", action: () => handleSendChat("상권의 경쟁률과 초보 창업가가 피해야 할 폐업 요인을 알려줘.") },
    { text: "추천 가맹점 예상 평점은?", action: () => handleSendChat("여기에 입점할 만한 유망 프랜차이즈 정보가 있나요?") }
  ];

  // Route to report page with state
  const handleGenerateReport = () => {
    if (!selectedDistrict) return;
    
    // Save AI chat contexts to localStorage temporarily to load in Report
    const chatSummaries = chatHistory
      .filter((c) => c.sender === "user" || c.sender === "ai")
      .map((c) => `${c.sender === "user" ? "Q:" : "A:"} ${c.text}`)
      .slice(-4)
      .join("\n");
      
    localStorage.setItem("g14_temp_chat", chatSummaries);
    router.push(`/gemini-14/report?district=${selectedDistrict.id}`);
  };

  return (
    <div className="flex-1 flex relative h-[calc(100vh-64px)] overflow-hidden bg-zinc-100">
      {/* 1. LEFT SIDEBAR: Search & Filters (Floating/Overlay) */}
      <div
        className={`absolute left-4 top-4 z-20 w-80 bg-white border border-zinc-200 shadow-lg transition-transform duration-300 ${
          isFilterOpen ? "translate-x-0" : "-translate-x-[calc(100%+16px)]"
        }`}
      >
        <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
          <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-sm tracking-tight">
            <Filter className="w-4 h-4 text-indigo-600" />
            <span>상권 필터링 찾기</span>
          </div>
          <button
            onClick={() => setIsFilterOpen(false)}
            className="text-zinc-400 hover:text-zinc-950 transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-5 text-xs">
          {/* User Tower Profile link info */}
          {userPersona ? (
            <div className="p-3 bg-indigo-50/50 border border-indigo-100/80">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-mono text-indigo-600 font-bold tracking-wider">
                  USER TOWER LOADED
                </span>
                <button
                  onClick={() => {
                    localStorage.removeItem("g14_persona");
                    setUserPersona(null);
                    setRecommendationsOnly(false);
                  }}
                  className="text-[9px] underline text-zinc-400 hover:text-indigo-600"
                >
                  해제
                </button>
              </div>
              <p className="font-bold text-zinc-900 leading-snug truncate">
                {personaResults[userPersona]?.title}
              </p>
              
              <label className="flex items-center gap-2 mt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={recommendationsOnly}
                  onChange={(e) => setRecommendationsOnly(e.target.checked)}
                  className="rounded-none border-zinc-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                />
                <span className="text-[10px] font-bold text-zinc-600">
                  내 성향 맞춤 상권만 지도에 표시
                </span>
              </label>
            </div>
          ) : (
            <div className="p-3 bg-zinc-50 border border-zinc-200 text-center">
              <p className="text-zinc-500 mb-2 leading-relaxed">
                창업 성향 테스트를 완료하시면 맞춤형 우선순위 상권을 로드할 수 있습니다.
              </p>
              <Link href="/gemini-14/onboarding" className="inline-block">
                <span className="text-[10px] font-bold text-indigo-600 hover:underline flex items-center gap-0.5">
                  <HelpCircle className="w-3.5 h-3.5" /> 성향 분석 하러가기
                </span>
              </Link>
            </div>
          )}

          {/* 1. Sector filter */}
          <div>
            <label className="block text-zinc-400 font-mono font-bold tracking-wider uppercase mb-1.5">
              관심 업종 대분류
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2.5 bg-white border border-zinc-200 rounded-none text-xs text-zinc-800 focus:border-indigo-600 focus:outline-none"
            >
              <option value="all">전체 업종 보기</option>
              <option value="커피">커피/디저트 전문점</option>
              <option value="일식">일식/돈까스/이자카야</option>
              <option value="한식">한식/막걸리 주점</option>
              <option value="아시안">아시안 푸드/마라탕</option>
              <option value="스튜디오">스튜디오/사진관</option>
            </select>
          </div>

          {/* 2. Budget filter */}
          <div>
            <label className="block text-zinc-400 font-mono font-bold tracking-wider uppercase mb-1.5">
              자본 규모 (창업 예산)
            </label>
            <div className="grid grid-cols-3 gap-1.5 text-center">
              {["all", "low", "high"].map((type) => (
                <button
                  key={type}
                  onClick={() => setBudgetRange(type)}
                  className={`p-2 border transition-all cursor-pointer font-semibold ${
                    budgetRange === type
                      ? "border-indigo-600 bg-indigo-50/50 text-indigo-600 font-bold"
                      : "border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                  }`}
                >
                  {type === "all" ? "전체" : type === "low" ? "소자본" : "여유"}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Target age filter */}
          <div>
            <label className="block text-zinc-400 font-mono font-bold tracking-wider uppercase mb-1.5">
              주요 타겟 세대
            </label>
            <select
              value={targetDemographic}
              onChange={(e) => setTargetDemographic(e.target.value)}
              className="w-full p-2.5 bg-white border border-zinc-200 rounded-none text-xs text-zinc-800 focus:border-indigo-600 focus:outline-none"
            >
              <option value="all">전체 연령대</option>
              <option value="20">20대 위주 (트렌디)</option>
              <option value="30">30대 위주 (직장인)</option>
              <option value="50">40대 이상 (전통 상권)</option>
            </select>
          </div>
        </div>

        <div className="p-4 bg-zinc-50 border-t border-zinc-100 flex justify-between items-center text-[10px] text-zinc-400 font-mono">
          <span>검색결과: {filteredDistricts.length}개 지역</span>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setBudgetRange("all");
              setTargetDemographic("all");
              setRecommendationsOnly(false);
            }}
            className="text-indigo-600 hover:underline font-bold"
          >
            초기화
          </button>
        </div>
      </div>

      {/* LEFT SIDEBAR TOGGLE BUTTON */}
      {!isFilterOpen && (
        <button
          onClick={() => setIsFilterOpen(true)}
          className="absolute left-4 top-4 z-20 p-3 bg-white border border-zinc-200 shadow-md hover:bg-zinc-50 text-zinc-950 font-bold flex items-center gap-1.5 cursor-pointer text-xs"
        >
          <Filter className="w-4 h-4 text-indigo-600" />
          <span>필터 열기</span>
        </button>
      )}

      {/* 2. IMMERSIVE MAP CANVAS (CENTER) */}
      <div className="flex-1 h-full relative flex items-center justify-center select-none bg-zinc-50">
        <svg
          viewBox="0 0 800 500"
          className="w-full h-full max-h-[85vh] p-4 text-xs font-semibold"
          style={{ cursor: "grab" }}
        >
          {/* Grid Background */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Stylized Han River (한강) */}
          <path
            d="M 50,300 Q 150,280 250,280 T 450,320 T 650,270 T 750,290"
            fill="none"
            stroke="#e0e7ff"
            strokeWidth="38"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 50,300 Q 150,280 250,280 T 450,320 T 650,270 T 750,290"
            fill="none"
            stroke="#c7d2fe"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.9"
          />
          <text x="350" y="305" fill="#4f46e5" opacity="0.3" className="font-mono text-[10px] tracking-widest italic font-bold">
            HANGANG RIVER
          </text>

          {/* District 1: Mapo (홍대/합정) */}
          <g
            onClick={() => handleSelectDistrict(districtsData[1])}
            className="group cursor-pointer"
          >
            <polygon
              points="140,160 260,140 240,240 120,220"
              fill={selectedDistrict?.id === "mapo" ? "#18181b" : filteredDistricts.some(d => d.id === "mapo") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "mapo" ? "#4f46e5" : "#d4d4d8"}
              strokeWidth={selectedDistrict?.id === "mapo" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-100"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("mapo") && (
              <circle cx="180" cy="170" r="4" fill="#4f46e5" className="animate-ping" />
            )}
            <text
              x="180"
              y="185"
              fill={selectedDistrict?.id === "mapo" ? "#ffffff" : "#09090b"}
              className="font-bold text-xs pointer-events-none"
            >
              홍대·합정 상권
            </text>
            <text
              x="180"
              y="200"
              fill={selectedDistrict?.id === "mapo" ? "#a1a1aa" : "#71717a"}
              className="text-[9px] pointer-events-none font-mono"
            >
              3,120만원
            </text>
          </g>

          {/* District 2: Jongno (종로3가) */}
          <g
            onClick={() => handleSelectDistrict(districtsData[3])}
            className="group cursor-pointer"
          >
            <polygon
              points="300,100 440,90 410,180 280,180"
              fill={selectedDistrict?.id === "jongno" ? "#18181b" : filteredDistricts.some(d => d.id === "jongno") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "jongno" ? "#4f46e5" : "#d4d4d8"}
              strokeWidth={selectedDistrict?.id === "jongno" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-100"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("jongno") && (
              <circle cx="350" cy="130" r="4" fill="#4f46e5" className="animate-ping" />
            )}
            <text
              x="340"
              y="135"
              fill={selectedDistrict?.id === "jongno" ? "#ffffff" : "#09090b"}
              className="font-bold text-xs pointer-events-none"
            >
              종로3가 상권
            </text>
            <text
              x="340"
              y="150"
              fill={selectedDistrict?.id === "jongno" ? "#a1a1aa" : "#71717a"}
              className="text-[9px] pointer-events-none font-mono"
            >
              3,400만원
            </text>
          </g>

          {/* District 3: Seongdong (성수) */}
          <g
            onClick={() => handleSelectDistrict(districtsData[2])}
            className="group cursor-pointer"
          >
            <polygon
              points="480,120 620,130 600,220 460,200"
              fill={selectedDistrict?.id === "seongdong" ? "#18181b" : filteredDistricts.some(d => d.id === "seongdong") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "seongdong" ? "#4f46e5" : "#d4d4d8"}
              strokeWidth={selectedDistrict?.id === "seongdong" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-100"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("seongdong") && (
              <circle cx="530" cy="155" r="4" fill="#4f46e5" className="animate-ping" />
            )}
            <text
              x="520"
              y="160"
              fill={selectedDistrict?.id === "seongdong" ? "#ffffff" : "#09090b"}
              className="font-bold text-xs pointer-events-none"
            >
              성수역 상권
            </text>
            <text
              x="520"
              y="175"
              fill={selectedDistrict?.id === "seongdong" ? "#a1a1aa" : "#71717a"}
              className="text-[9px] pointer-events-none font-mono"
            >
              3,950만원
            </text>
          </g>

          {/* District 4: Itaewon (이태원) */}
          <g
            onClick={() => handleSelectDistrict(districtsData[4])}
            className="group cursor-pointer"
          >
            <polygon
              points="300,210 420,210 440,290 320,300"
              fill={selectedDistrict?.id === "itaewon" ? "#18181b" : filteredDistricts.some(d => d.id === "itaewon") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "itaewon" ? "#4f46e5" : "#d4d4d8"}
              strokeWidth={selectedDistrict?.id === "itaewon" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-100"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("itaewon") && (
              <circle cx="360" cy="245" r="4" fill="#4f46e5" className="animate-ping" />
            )}
            <text
              x="350"
              y="250"
              fill={selectedDistrict?.id === "itaewon" ? "#ffffff" : "#09090b"}
              className="font-bold text-xs pointer-events-none"
            >
              이태원 상권
            </text>
            <text
              x="350"
              y="265"
              fill={selectedDistrict?.id === "itaewon" ? "#a1a1aa" : "#71717a"}
              className="text-[9px] pointer-events-none font-mono"
            >
              2,750만원
            </text>
          </g>

          {/* District 5: Gangnam (강남) */}
          <g
            onClick={() => handleSelectDistrict(districtsData[0])}
            className="group cursor-pointer"
          >
            <polygon
              points="480,330 640,320 620,430 460,420"
              fill={selectedDistrict?.id === "gangnam" ? "#18181b" : filteredDistricts.some(d => d.id === "gangnam") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "gangnam" ? "#4f46e5" : "#d4d4d8"}
              strokeWidth={selectedDistrict?.id === "gangnam" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-100"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("gangnam") && (
              <circle cx="540" cy="365" r="4" fill="#4f46e5" className="animate-ping" />
            )}
            <text
              x="530"
              y="370"
              fill={selectedDistrict?.id === "gangnam" ? "#ffffff" : "#09090b"}
              className="font-bold text-xs pointer-events-none"
            >
              강남역 상권
            </text>
            <text
              x="530"
              y="385"
              fill={selectedDistrict?.id === "gangnam" ? "#a1a1aa" : "#71717a"}
              className="text-[9px] pointer-events-none font-mono"
            >
              4,850만원
            </text>
          </g>
        </svg>

        {/* Legend Indicator (Overlay) */}
        <div className="absolute left-4 bottom-4 bg-white/90 border border-zinc-200 p-3 text-[10px] font-mono text-zinc-500 shadow-md backdrop-blur-sm">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-2 bg-[#18181b] border border-[#4f46e5]"></span>
              <span>현재 선택된 상권</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-2 bg-white border border-zinc-200"></span>
              <span>필터 조건 충족</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-2 bg-zinc-100 border border-zinc-200"></span>
              <span>조건 외 상권</span>
            </div>
            {userPersona && (
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-pulse"></span>
                <span className="font-bold text-indigo-600">내 성향(User Tower) 추천 지역</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. FLOATING DETAILS DRAWER (BOTTOM CENTER) */}
      {selectedDistrict && (
        <div className="absolute left-80 right-0 bottom-4 px-8 z-10 transition-all duration-300">
          <div className="mx-auto max-w-4xl bg-white border border-zinc-200 shadow-lg p-5 flex flex-col md:flex-row gap-6 relative">
            
            {/* Header info */}
            <div className="md:w-1/3 flex flex-col justify-between border-r border-zinc-100 pr-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black text-zinc-950">
                    {selectedDistrict.nameKo}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-50 border border-zinc-200 px-2 py-0.5">
                    {selectedDistrict.nameEn}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  {selectedDistrict.desc}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-zinc-100 pt-3 text-xs font-mono">
                <div>
                  <span className="text-zinc-400 block text-[9px]">월평균 카드 매출</span>
                  <span className="font-extrabold text-zinc-900 text-sm">
                    {selectedDistrict.avgSales.toLocaleString()}만원
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold block">
                    +{selectedDistrict.yoySalesChange}% YoY
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[9px]">3년 생존률 (F&B)</span>
                  <span className="font-extrabold text-zinc-900 text-sm">
                    {selectedDistrict.survivalRate3Year}%
                  </span>
                  <span className="text-[10px] text-zinc-400 block">
                    경쟁 밀도: {selectedDistrict.densityScore}/100
                  </span>
                </div>
              </div>
            </div>

            {/* Visual Charts */}
            <div className="flex-1 flex flex-col justify-between">
              {/* Tab Selector */}
              <div className="flex gap-4 border-b border-zinc-100 pb-2 mb-3">
                {[
                  { id: "traffic", label: "시간대 유동인구" },
                  { id: "demographics", label: "연령분포" },
                  { id: "sectors", label: "밀집 업종/생존율" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as "traffic" | "demographics" | "sectors")}
                    className={`text-xs font-semibold pb-1 cursor-pointer transition-colors ${
                      activeTab === tab.id
                        ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                        : "text-zinc-400 hover:text-zinc-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content Rendering */}
              <div className="h-36 w-full text-xs">
                {activeTab === "traffic" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedDistrict.footTrafficHourly}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                      <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: '#888', fontSize: 10 }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: '#888', fontSize: 10 }} width={25} />
                      <Tooltip contentStyle={{ fontSize: 11 }} />
                      <Line
                        type="monotone"
                        dataKey="traffic"
                        stroke="#4f46e5"
                        strokeWidth={2.5}
                        dot={{ r: 3, strokeWidth: 1 }}
                        name="유동인구 (천명)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}

                {activeTab === "demographics" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={selectedDistrict.footTrafficAge}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                      <XAxis dataKey="ageGroup" tickLine={false} axisLine={false} tick={{ fill: '#888', fontSize: 10 }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: '#888', fontSize: 10 }} width={25} />
                      <Tooltip contentStyle={{ fontSize: 11 }} />
                      <Bar dataKey="percentage" fill="#4f46e5" name="비중 (%)">
                        {selectedDistrict.footTrafficAge.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.percentage > 35 ? "#4f46e5" : "#e4e4e7"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}

                {activeTab === "sectors" && (
                  <div className="grid grid-cols-2 gap-3 h-full overflow-y-auto">
                    {selectedDistrict.topSectors.map((s, idx) => (
                      <div key={idx} className="flex justify-between items-center p-2 bg-zinc-50 border border-zinc-150">
                        <div>
                          <span className="font-bold text-zinc-900 block">{s.sector}</span>
                          <span className="text-[10px] text-zinc-400 block">경쟁 강도: {s.density}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-emerald-600 block">{s.survivalRate}%</span>
                          <span className="text-[8px] text-zinc-400 block">3년 생존율</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Detail action */}
              <div className="flex justify-between items-center border-t border-zinc-100 pt-3 mt-2">
                <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-indigo-500" />
                  실시간 AI 비서가 보고서 생성 준비를 완료했습니다.
                </span>
                
                <Button
                  onClick={handleGenerateReport}
                  className="text-xs font-bold py-2 px-4 flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" /> AI 상권 리포트 생성
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. RIGHT SIDEBAR: Collapsible AI Advisor Drawer */}
      <div
        className={`absolute right-4 top-4 bottom-4 z-20 w-80 bg-white border border-zinc-200 shadow-lg transition-transform duration-300 flex flex-col justify-between ${
          isChatOpen ? "translate-x-0" : "translate-x-[calc(100%+16px)]"
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
          <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-sm tracking-tight">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>AI 상권 분석 컨설턴트</span>
          </div>
          <button
            onClick={() => setIsChatOpen(false)}
            className="text-zinc-400 hover:text-zinc-950 transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 text-xs">
          {chatHistory.map((chat, idx) => (
            <div
              key={idx}
              className={`flex flex-col max-w-[85%] ${
                chat.sender === "user" ? "self-end items-end" : "self-start items-start"
              }`}
            >
              <span className="text-[9px] font-mono text-zinc-400 mb-1">
                {chat.sender === "user" ? "창업가 (ME)" : "AI CONSULTANT"}
              </span>
              <div
                className={`p-3 border leading-relaxed ${
                  chat.sender === "user"
                    ? "bg-indigo-600 text-white border-indigo-600 rounded-none"
                    : "bg-zinc-50 text-zinc-800 border-zinc-200/80 rounded-none"
                }`}
              >
                {chat.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="self-start text-[10px] font-mono text-zinc-400 animate-pulse">
              AI가 상권 데이터를 조회하고 분석 중입니다...
            </div>
          )}
        </div>

        {/* Bottom Panel */}
        <div className="p-4 border-t border-zinc-100 bg-zinc-50 flex flex-col gap-3">
          {/* Preset Prompts (Quick actions) */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">
              실시간 데이터 빠른 질의
            </span>
            <div className="flex flex-wrap gap-1.5">
              {presetPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={p.action}
                  className="bg-white border border-zinc-200 px-2 py-1 text-[10px] text-zinc-600 hover:border-indigo-600 hover:text-indigo-600 transition-colors text-left"
                >
                  {p.text}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat(chatInput);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="상권 분석 질문을 입력하세요..."
              className="flex-1 p-2 bg-white border border-zinc-200 text-xs text-zinc-800 focus:outline-none focus:border-indigo-600 rounded-none"
            />
            <button
              type="submit"
              className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Report Trigger */}
          <button
            onClick={handleGenerateReport}
            className="w-full mt-1 border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-800 p-2.5 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer rounded-none"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-600" />
            <span>이 대화 기반 리포트 생성하기</span>
          </button>
        </div>
      </div>

      {/* RIGHT SIDEBAR TOGGLE BUTTON */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="absolute right-4 top-4 z-20 p-3 bg-white border border-zinc-200 shadow-md hover:bg-zinc-50 text-zinc-950 font-bold flex items-center gap-1.5 cursor-pointer text-xs"
        >
          <MessageSquare className="w-4 h-4 text-indigo-600" />
          <span>AI 상담톡</span>
        </button>
      )}
    </div>
  );
}

// Main page wrapper with Suspense
export default function ImmersiveMapPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center bg-zinc-50 text-xs font-mono text-zinc-400">
          지도 분석 모듈 로드 중...
        </div>
      }
    >
      <MapContent />
    </Suspense>
  );
}
