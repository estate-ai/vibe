"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Filter,
  MessageSquare,
  FileText,
  HelpCircle,
  X,
  Send,
  Sparkles,
  Info,
  
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from "recharts";

import { Button } from "../_components/ui/button";
import { districtsData, DistrictData, personaResults } from "../_components/fixture/data";

function MapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const personaQuery = searchParams.get("persona");

  // State Variables
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictData | null>(null);
  const [activeTab, setActiveTab] = useState<"sectors" | "demographics" | "traffic">("traffic");
  
  // Left Filter State
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [budgetRange, setBudgetRange] = useState<string>("all");
  const [targetDemographic, setTargetDemographic] = useState<string>("all");
  const [recommendationsOnly, setRecommendationsOnly] = useState(false);

  // Right Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{ sender: "user" | "ai"; text: string }[]>([
    {
      sender: "ai",
      text: "안녕하세요! Gemini 15 AI 창업 비서입니다. 왼쪽 지도에서 행정동 상권을 탭해 매출 및 유동인구를 비교하시거나, 창업 관련 질문을 편하게 말씀해 주세요."
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Onboarding Persona state
  const [userPersona, setUserPersona] = useState<string | null>(null);

  useEffect(() => {
    // Load persona
    const persona = personaQuery || localStorage.getItem("g15_persona");
    if (persona) {
      setUserPersona(persona);
      setRecommendationsOnly(true);
      const pInfo = personaResults[persona];
      if (pInfo && pInfo.recommendedDistricts.length > 0) {
        const matchingDist = districtsData.find((d) => d.id === pInfo.recommendedDistricts[0]);
        if (matchingDist) {
          setSelectedDistrict(matchingDist);
        }
      }
    } else {
      setSelectedDistrict(districtsData[0]);
    }
  }, [personaQuery]);

  // Select district
  const handleSelectDistrict = (district: DistrictData) => {
    setSelectedDistrict(district);
    
    // Greeting
    const welcomeMsg = {
      sender: "ai" as const,
      text: `[${district.nameKo}] 상권을 분석합니다. 월평균 매출은 ${district.avgSales.toLocaleString()}만원 이고, 3년 F&B 생존율은 ${district.survivalRate3Year}% 입니다. 더 상세히 알고 싶은 부분(피크 타임, 연령 비중, 프랜차이즈 후보군)을 말씀해 주시면 안내해 드릴게요!`
    };
    setChatHistory((prev) => [...prev, welcomeMsg]);
  };

  // Filter districts
  const filteredDistricts = districtsData.filter((dist) => {
    if (selectedCategory !== "all") {
      const hasSector = dist.topSectors.some((s) => s.sector.includes(selectedCategory));
      if (!hasSector) return false;
    }
    if (budgetRange !== "all") {
      if (budgetRange === "low" && dist.avgSales > 3000) return false;
      if (budgetRange === "high" && dist.avgSales < 3500) return false;
    }
    if (recommendationsOnly && userPersona) {
      const pInfo = personaResults[userPersona];
      if (pInfo && !pInfo.recommendedDistricts.includes(dist.id)) return false;
    }
    return true;
  });

  // AI Chat simulation
  const handleSendChat = (text: string) => {
    if (!text.trim()) return;

    const userMsg = { sender: "user" as const, text };
    setChatHistory((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      let aiText = "";
      const distName = selectedDistrict ? selectedDistrict.nameKo : "해당 상권";
      
      const q = text.toLowerCase();
      if (q.includes("매출") || q.includes("돈")) {
        aiText = `${distName}의 최근 카드사 결제 정보를 분석하면 주말 매출 점유율이 42.1%로 높으며, 식음료 매장당 월평균 결제 단가는 24,500원선으로 안정적인 성장을 기록 중입니다.`;
      } else if (q.includes("생존") || q.includes("폐업") || q.includes("위험")) {
        aiText = `${distName}의 3년차 가맹점 생존율은 ${selectedDistrict?.survivalRate3Year}%로 양호한 편이나, 특정 커피 전문점 브랜드들이 과포화 상태이므로 차별화된 F&B 아이템 선정이 필요합니다.`;
      } else if (q.includes("추천") || q.includes("프랜차이즈")) {
        const brands = selectedDistrict?.recommendedFranchises.map(f => f.name).join(", ");
        aiText = `${distName}의 매출 연령 비중상 [ ${brands} ] 가맹점이 적합도가 높으며, 초기 창업 비용은 최소 입점 비용과 권리금을 조율할 필요가 있습니다.`;
      } else {
        aiText = `입력하신 창업 실무 조언을 소상공인 정책 대출 및 화재 보험 보장 요율 데이터베이스와 결합하여 검토한 결과, ${distName}은 주중 직장인과 주말 2030 유동층이 조화를 이루는 비즈니스 구조를 띄고 있어 리스크가 낮습니다.`;
      }

      setChatHistory((prev) => [...prev, { sender: "ai", text: aiText }]);
      setIsTyping(false);
    }, 700);
  };

  const presetPrompts = [
    { text: "주말 업종 매출액 비중", action: () => handleSendChat("상권의 주말 업종 매출액 비중을 요약해 줘.") },
    { text: "과포화 업종 및 위험성", action: () => handleSendChat("상권 내 과포화 업종과 폐업 방지 대책을 알려줘.") },
    { text: "입점 추천 가맹본부 후보", action: () => handleSendChat("이곳에 창업 가능한 유력 프랜차이즈는?") }
  ];

  const handleGenerateReport = () => {
    if (!selectedDistrict) return;
    
    const chatSummaries = chatHistory
      .filter((c) => c.sender === "user" || c.sender === "ai")
      .map((c) => `${c.sender === "user" ? "Q:" : "A:"} ${c.text}`)
      .slice(-4)
      .join("\n");
      
    localStorage.setItem("g15_temp_chat", chatSummaries);
    router.push(`/gemini-15/report?district=${selectedDistrict.id}`);
  };

  return (
    <div className="flex-1 flex relative h-[calc(100vh-64px)] overflow-hidden bg-zinc-100/70">
      {/* 1. LEFT FILTER PANE (Floating) */}
      <div
        className={`absolute left-4 top-4 bottom-4 z-20 w-80 bg-white border border-zinc-200 shadow-md transition-transform duration-300 rounded-xl flex flex-col justify-between overflow-hidden ${
          isFilterOpen ? "translate-x-0" : "-translate-x-[calc(100%+16px)]"
        }`}
      >
        <div>
          <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
            <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-sm">
              <Filter className="w-4 h-4 text-blue-600" />
              <span>상권 탐색 필터</span>
            </div>
            <button
              onClick={() => setIsFilterOpen(false)}
              className="text-zinc-400 hover:text-zinc-950 p-1 cursor-pointer transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="p-5 flex flex-col gap-5 text-xs">
            {/* User Tower Profile Link */}
            {userPersona ? (
              <div className="p-4 bg-blue-50/40 border border-blue-100 rounded-lg">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[10px] text-blue-600 font-bold tracking-wide uppercase">
                    나의 유저 타워 로드됨
                  </span>
                  <button
                    onClick={() => {
                      localStorage.removeItem("g15_persona");
                      setUserPersona(null);
                      setRecommendationsOnly(false);
                    }}
                    className="text-[10px] text-zinc-400 hover:text-blue-600 underline"
                  >
                    해제
                  </button>
                </div>
                <p className="font-bold text-zinc-900 leading-snug">
                  {personaResults[userPersona]?.title}
                </p>
                
                <label className="flex items-center gap-2 mt-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={recommendationsOnly}
                    onChange={(e) => setRecommendationsOnly(e.target.checked)}
                    className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
                  />
                  <span className="text-[11px] font-medium text-zinc-650">
                    추천 상권만 지도에 표시
                  </span>
                </label>
              </div>
            ) : (
              <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-lg text-center">
                <p className="text-zinc-500 mb-2 leading-relaxed">
                  성향 온보딩 분석을 하시면 어울리는 행정동 상권 정보가 자동 로드됩니다.
                </p>
                <Link href="/gemini-15/onboarding" className="inline-flex items-center gap-0.5 text-blue-600 hover:underline font-bold">
                  <HelpCircle className="w-3.5 h-3.5" /> 성향 분석하기
                </Link>
              </div>
            )}

            {/* Sector Category */}
            <div>
              <label className="block text-zinc-450 font-bold tracking-wide mb-1.5">
                창업 희망 업종
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2.5 bg-white border border-zinc-200 rounded-lg text-xs text-zinc-800 focus:border-blue-600 focus:outline-none"
              >
                <option value="all">전체 업종</option>
                <option value="커피">커피 및 디저트 카페</option>
                <option value="일식">일식 전문점 / 이자카야</option>
                <option value="한식">한식 밥집 / 요리주점</option>
                <option value="아시안">아시안 푸드 / 마라탕</option>
                <option value="스튜디오">셀프 스튜디오 / 사진관</option>
              </select>
            </div>

            {/* Budget Range */}
            <div>
              <label className="block text-zinc-455 font-bold tracking-wide mb-1.5">
                자본금 규모
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                {["all", "low", "high"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setBudgetRange(type)}
                    className={`p-2 border rounded-lg transition-colors cursor-pointer text-xs font-semibold ${
                      budgetRange === type
                        ? "border-blue-600 bg-blue-50/30 text-blue-600 font-bold"
                        : "border-zinc-200 text-zinc-650 hover:bg-zinc-50"
                    }`}
                  >
                    {type === "all" ? "전체" : type === "low" ? "소자본" : "여유"}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Age */}
            <div>
              <label className="block text-zinc-450 font-bold tracking-wide mb-1.5">
                핵심 타겟 연령층
              </label>
              <select
                value={targetDemographic}
                onChange={(e) => setTargetDemographic(e.target.value)}
                className="w-full p-2.5 bg-white border border-zinc-200 rounded-lg text-xs text-zinc-800 focus:border-blue-600 focus:outline-none"
              >
                <option value="all">전체 연령</option>
                <option value="20">20대 위주 (대학생/관광객)</option>
                <option value="30">30대 위주 (직장인/오피스)</option>
                <option value="50">40대 이상 (전통시장/주거지역)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-4 bg-zinc-50 border-t border-zinc-150 flex justify-between items-center text-xs text-zinc-400 font-medium">
          <span>검색: {filteredDistricts.length}개 지역</span>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setBudgetRange("all");
              setTargetDemographic("all");
              setRecommendationsOnly(false);
            }}
            className="text-blue-650 hover:underline font-bold cursor-pointer"
          >
            필터 초기화
          </button>
        </div>
      </div>

      {/* FILTER TOGGLE BUTTON */}
      {!isFilterOpen && (
        <button
          onClick={() => setIsFilterOpen(true)}
          className="absolute left-4 top-4 z-20 px-4 py-2.5 bg-white border border-zinc-200 shadow-md hover:bg-zinc-50 text-zinc-800 font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer text-xs transition-colors"
        >
          <Filter className="w-4 h-4 text-blue-600" />
          <span>필터 열기</span>
        </button>
      )}

      {/* 2. INTERACTIVE MAP CANVAS (CENTER) */}
      <div className="flex-1 h-full relative flex items-center justify-center select-none bg-zinc-50/50">
        <svg
          viewBox="0 0 800 500"
          className="w-full h-full max-h-[85vh] p-4 text-xs font-semibold"
        >
          {/* Grid lines */}
          <defs>
            <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,0,0,0.025)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapGrid)" />

          {/* Stylized Han River */}
          <path
            d="M 50,300 Q 150,280 250,280 T 450,320 T 650,270 T 750,290"
            fill="none"
            stroke="#eff6ff"
            strokeWidth="38"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M 50,300 Q 150,280 250,280 T 450,320 T 650,270 T 750,290"
            fill="none"
            stroke="#dbeafe"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.95"
          />
          <text x="350" y="305" fill="#2563eb" opacity="0.25" className="text-[10px] tracking-widest italic font-bold">
            Han River
          </text>

          {/* District: Mapo (Hongdae) */}
          <g
            onClick={() => handleSelectDistrict(districtsData[1])}
            className="group cursor-pointer"
          >
            <polygon
              points="145,155 255,135 235,235 125,215"
              fill={selectedDistrict?.id === "mapo" ? "#1e293b" : filteredDistricts.some(d => d.id === "mapo") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "mapo" ? "#2563eb" : "#e4e4e7"}
              strokeWidth={selectedDistrict?.id === "mapo" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-50"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("mapo") && (
              <circle cx="180" cy="170" r="4" fill="#2563eb" className="animate-pulse" />
            )}
            <text
              x="175"
              y="185"
              fill={selectedDistrict?.id === "mapo" ? "#ffffff" : "#1f2937"}
              className="font-bold text-xs pointer-events-none"
            >
              홍대·합정 상권
            </text>
            <text
              x="175"
              y="200"
              fill={selectedDistrict?.id === "mapo" ? "#94a3b8" : "#9ca3af"}
              className="text-[9px] pointer-events-none font-mono"
            >
              3,120만원
            </text>
          </g>

          {/* District: Jongno */}
          <g
            onClick={() => handleSelectDistrict(districtsData[3])}
            className="group cursor-pointer"
          >
            <polygon
              points="295,95 435,85 405,175 275,175"
              fill={selectedDistrict?.id === "jongno" ? "#1e293b" : filteredDistricts.some(d => d.id === "jongno") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "jongno" ? "#2563eb" : "#e4e4e7"}
              strokeWidth={selectedDistrict?.id === "jongno" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-50"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("jongno") && (
              <circle cx="345" cy="125" r="4" fill="#2563eb" className="animate-pulse" />
            )}
            <text
              x="335"
              y="135"
              fill={selectedDistrict?.id === "jongno" ? "#ffffff" : "#1f2937"}
              className="font-bold text-xs pointer-events-none"
            >
              종로3가 상권
            </text>
            <text
              x="335"
              y="150"
              fill={selectedDistrict?.id === "jongno" ? "#94a3b8" : "#9ca3af"}
              className="text-[9px] pointer-events-none font-mono"
            >
              3,400만원
            </text>
          </g>

          {/* District: Seongdong (Seongsu) */}
          <g
            onClick={() => handleSelectDistrict(districtsData[2])}
            className="group cursor-pointer"
          >
            <polygon
              points="485,115 625,125 605,215 465,195"
              fill={selectedDistrict?.id === "seongdong" ? "#1e293b" : filteredDistricts.some(d => d.id === "seongdong") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "seongdong" ? "#2563eb" : "#e4e4e7"}
              strokeWidth={selectedDistrict?.id === "seongdong" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-50"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("seongdong") && (
              <circle cx="535" cy="150" r="4" fill="#2563eb" className="animate-pulse" />
            )}
            <text
              x="525"
              y="155"
              fill={selectedDistrict?.id === "seongdong" ? "#ffffff" : "#1f2937"}
              className="font-bold text-xs pointer-events-none"
            >
              성수역 상권
            </text>
            <text
              x="525"
              y="170"
              fill={selectedDistrict?.id === "seongdong" ? "#94a3b8" : "#9ca3af"}
              className="text-[9px] pointer-events-none font-mono"
            >
              3,950만원
            </text>
          </g>

          {/* District: Itaewon */}
          <g
            onClick={() => handleSelectDistrict(districtsData[4])}
            className="group cursor-pointer"
          >
            <polygon
              points="305,205 415,205 435,285 315,295"
              fill={selectedDistrict?.id === "itaewon" ? "#1e293b" : filteredDistricts.some(d => d.id === "itaewon") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "itaewon" ? "#2563eb" : "#e4e4e7"}
              strokeWidth={selectedDistrict?.id === "itaewon" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-50"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("itaewon") && (
              <circle cx="365" cy="240" r="4" fill="#2563eb" className="animate-pulse" />
            )}
            <text
              x="355"
              y="245"
              fill={selectedDistrict?.id === "itaewon" ? "#ffffff" : "#1f2937"}
              className="font-bold text-xs pointer-events-none"
            >
              이태원 상권
            </text>
            <text
              x="355"
              y="260"
              fill={selectedDistrict?.id === "itaewon" ? "#94a3b8" : "#9ca3af"}
              className="text-[9px] pointer-events-none font-mono"
            >
              2,750만원
            </text>
          </g>

          {/* District: Gangnam */}
          <g
            onClick={() => handleSelectDistrict(districtsData[0])}
            className="group cursor-pointer"
          >
            <polygon
              points="485,325 635,315 615,425 465,415"
              fill={selectedDistrict?.id === "gangnam" ? "#1e293b" : filteredDistricts.some(d => d.id === "gangnam") ? "#ffffff" : "#f4f4f5"}
              stroke={selectedDistrict?.id === "gangnam" ? "#2563eb" : "#e4e4e7"}
              strokeWidth={selectedDistrict?.id === "gangnam" ? 2.5 : 1}
              className="transition-all duration-300 group-hover:fill-zinc-50"
            />
            {userPersona && personaResults[userPersona]?.recommendedDistricts.includes("gangnam") && (
              <circle cx="545" cy="360" r="4" fill="#2563eb" className="animate-pulse" />
            )}
            <text
              x="535"
              y="365"
              fill={selectedDistrict?.id === "gangnam" ? "#ffffff" : "#1f2937"}
              className="font-bold text-xs pointer-events-none"
            >
              강남역 상권
            </text>
            <text
              x="535"
              y="380"
              fill={selectedDistrict?.id === "gangnam" ? "#94a3b8" : "#9ca3af"}
              className="text-[9px] pointer-events-none font-mono"
            >
              4,850만원
            </text>
          </g>
        </svg>

        {/* Legend */}
        <div className="absolute left-4 bottom-4 bg-white/95 border border-zinc-200/80 p-4 rounded-xl text-xs text-zinc-500 shadow-md backdrop-blur-sm flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span className="w-4 h-2.5 bg-[#1e293b] border border-[#2563eb] rounded"></span>
            <span>선택된 상권</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-2.5 bg-white border border-zinc-250 rounded"></span>
            <span>필터 조건 충족</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-2.5 bg-zinc-100 border border-zinc-200 rounded"></span>
            <span>기타 상권</span>
          </div>
          {userPersona && (
            <div className="flex items-center gap-2 border-t border-zinc-100 pt-2">
              <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse"></span>
              <span className="font-bold text-blue-600 text-[10px]">내 성향 추천 상권</span>
            </div>
          )}
        </div>
      </div>

      {/* 3. FLOATING DETAILS CARD (BOTTOM CENTER) */}
      {selectedDistrict && (
        <div className="absolute left-80 right-0 bottom-4 px-8 z-10">
          <div className="mx-auto max-w-4xl bg-white border border-zinc-200 shadow-lg rounded-2xl p-6 flex flex-col md:flex-row gap-6">
            
            {/* Left summary */}
            <div className="md:w-1/3 flex flex-col justify-between border-r border-zinc-100/80 pr-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-zinc-900">
                    {selectedDistrict.nameKo}
                  </h3>
                  <span className="text-xs text-zinc-400 bg-zinc-50 border border-zinc-200 rounded px-2 py-0.5">
                    {selectedDistrict.nameEn}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  {selectedDistrict.desc}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-zinc-100 pt-3.5 text-xs font-mono">
                <div>
                  <span className="text-zinc-400 block text-[9px] font-sans font-medium">월평균 매출</span>
                  <span className="font-bold text-zinc-900 text-base">
                    {selectedDistrict.avgSales.toLocaleString()}만원
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold block">
                    +{selectedDistrict.yoySalesChange}% YoY
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[9px] font-sans font-medium">3년 생존률</span>
                  <span className="font-bold text-zinc-900 text-base">
                    {selectedDistrict.survivalRate3Year}%
                  </span>
                  <span className="text-[10px] text-zinc-400 block">
                    밀집도: {selectedDistrict.densityScore}/100
                  </span>
                </div>
              </div>
            </div>

            {/* Right Tab charts */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex gap-4 border-b border-zinc-100 pb-2 mb-3.5 text-xs font-semibold">
                {[
                  { id: "traffic", label: "시간대 유동인구" },
                  { id: "demographics", label: "연령분포" },
                  { id: "sectors", label: "밀집 업종/생존율" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as "traffic" | "demographics" | "sectors")}
                    className={`pb-1 cursor-pointer transition-colors ${
                      activeTab === tab.id
                        ? "text-blue-600 border-b-2 border-blue-600 font-bold"
                        : "text-zinc-400 hover:text-zinc-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="h-32 w-full text-xs">
                {activeTab === "traffic" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedDistrict.footTrafficHourly}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                      <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: '#888', fontSize: 10 }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: '#888', fontSize: 10 }} width={25} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="traffic"
                        stroke="#2563eb"
                        strokeWidth={2.5}
                        dot={{ r: 3 }}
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
                      <Tooltip />
                      <Bar dataKey="percentage" fill="#2563eb" radius={4} name="비중 (%)">
                        {selectedDistrict.footTrafficAge.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.percentage > 35 ? "#2563eb" : "#e4e4e7"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}

                {activeTab === "sectors" && (
                  <div className="grid grid-cols-2 gap-3 h-full overflow-y-auto">
                    {selectedDistrict.topSectors.map((s, idx) => (
                      <div key={idx} className="flex justify-between items-center p-2.5 bg-zinc-50 border border-zinc-200 rounded-lg">
                        <div>
                          <span className="font-bold text-zinc-900 block">{s.sector}</span>
                          <span className="text-[10px] text-zinc-400 block">경쟁강도: {s.density}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-emerald-600 block">{s.survivalRate}%</span>
                          <span className="text-[9px] text-zinc-400 block font-medium">3년 생존율</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex justify-between items-center border-t border-zinc-100 pt-3 mt-3">
                <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-blue-500" />
                  AI 컨설턴트와의 면담 내용을 기반으로 상세 리포트를 설계합니다.
                </span>
                
                <Button
                  onClick={handleGenerateReport}
                  className="text-xs font-bold py-2 px-3.5 flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4" /> AI 상권 리포트 생성
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. RIGHT SIDEBAR: AI Chat Panel (Collapsible) */}
      <div
        className={`absolute right-4 top-4 bottom-4 z-20 w-80 bg-white border border-zinc-200 shadow-md rounded-xl transition-transform duration-300 flex flex-col justify-between overflow-hidden ${
          isChatOpen ? "translate-x-0" : "translate-x-[calc(100%+16px)]"
        }`}
      >
        <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
          <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>AI 상권 분석 상담원</span>
          </div>
          <button
            onClick={() => setIsChatOpen(false)}
            className="text-zinc-400 hover:text-zinc-950 p-1 cursor-pointer transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 text-xs">
          {chatHistory.map((chat, idx) => (
            <div
              key={idx}
              className={`flex flex-col max-w-[85%] ${
                chat.sender === "user" ? "self-end items-end" : "self-start items-start"
              }`}
            >
              <span className="text-[9px] text-zinc-400 mb-1 font-medium">
                {chat.sender === "user" ? "나" : "AI 비서"}
              </span>
              <div
                className={`p-3 border leading-relaxed rounded-2xl ${
                  chat.sender === "user"
                    ? "bg-blue-600 text-white border-blue-600 rounded-tr-none"
                    : "bg-zinc-50 text-zinc-800 border-zinc-200/80 rounded-tl-none"
                }`}
              >
                {chat.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="self-start text-[10px] text-zinc-450 animate-pulse font-medium">
              AI가 상권 통계 정보를 매칭 중입니다...
            </div>
          )}
        </div>

        {/* Input panel */}
        <div className="p-4 border-t border-zinc-100 bg-zinc-50/50 flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] text-zinc-450 font-bold">
              자주 묻는 질문
            </span>
            <div className="flex flex-wrap gap-1.5">
              {presetPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={p.action}
                  className="bg-white border border-zinc-200 rounded-lg px-2.5 py-1 text-[10px] text-zinc-600 hover:border-blue-600 hover:text-blue-600 transition-colors text-left"
                >
                  {p.text}
                </button>
              ))}
            </div>
          </div>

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
              placeholder="상권이나 창업에 대해 질문해 보세요..."
              className="flex-1 p-2.5 bg-white border border-zinc-200 rounded-lg text-xs text-zinc-800 focus:outline-none focus:border-blue-600"
            />
            <Button type="submit" className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex-shrink-0">
              전송
            </Button>
          </form>

          <button
            onClick={handleGenerateReport}
            className="w-full mt-1 border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-850 p-2.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>상담 내용으로 리포트 작성</span>
          </button>
        </div>
      </div>

      {/* CHAT TOGGLE BUTTON */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="absolute right-4 top-4 z-20 px-4 py-2.5 bg-white border border-zinc-200 shadow-md hover:bg-zinc-50 text-zinc-800 font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer text-xs transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-blue-600" />
          <span>AI 상담 비서</span>
        </button>
      )}
    </div>
  );
}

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
