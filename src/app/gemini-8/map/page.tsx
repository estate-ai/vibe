"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Sparkles,
  MapPin,
  TrendingUp,
  TrendingDown,
  Info,
  DollarSign,
  Users,
  Compass,
  MessageSquare,
  FileText,
  HelpCircle,
  Maximize2,
  ChevronRight,
  Send,
  Building,
  CheckCircle2,
  Settings
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "../_components/ui/card";
import { Button } from "../_components/ui/button";
import { Dialog } from "../_components/ui/dialog";
import { MockMap } from "../_components/widget/mock-map";
import { mockDistricts, mockFranchises, CommercialDistrict, Franchise } from "../_components/fixture/reports";

// Recharts Dynamic Import (Next.js client-side safety)
import { LineChart, Line, XAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockTrendChartData = [
  { month: "12월", sales: 4200, traffic: 11.2 },
  { month: "1월", sales: 4100, traffic: 10.8 },
  { month: "2월", sales: 4300, traffic: 11.5 },
  { month: "3월", sales: 4800, traffic: 12.8 },
  { month: "4월", sales: 5200, traffic: 13.9 },
  { month: "5월", sales: 5400, traffic: 14.8 },
];

export default function MapPage() {
  return (
    <React.Suspense fallback={<div className="space-y-6" />}>
      <MapPageContent />
    </React.Suspense>
  );
}

function MapPageContent() {
  const searchParams = useSearchParams();
  const initialDistrictId = searchParams?.get("district");

  // State management
  const [selectedDistrict, setSelectedDistrict] = React.useState<CommercialDistrict | null>(
    mockDistricts.find((d) => d.id === initialDistrictId) || mockDistricts[0]
  );

  // Form State
  const [budget, setBudget] = React.useState("mid");
  const [category, setCategory] = React.useState("cafe");
  const [targetAge, setTargetAge] = React.useState("2030");

  // Right sidebar tab: 'info' or 'ai'
  const [rightTab, setRightTab] = React.useState<"info" | "ai">("info");

  // Franchise Dialog Modal state
  const [selectedFranchise, setSelectedFranchise] = React.useState<Franchise | null>(null);

  // AI Chat state
  const [chatInput, setChatInput] = React.useState("");
  const [chatMessages, setChatMessages] = React.useState([
    {
      sender: "ai",
      text: "안녕하세요! 예산과 선호 조건에 맞는 상권을 찾도록 설계된 상권 매칭 AI 가이드입니다. 무엇을 도와드릴까요?"
    }
  ]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate re-ranking / finding matching districts
    // Select the best match based on category
    if (category === "coffee" || category === "cafe") {
      setSelectedDistrict(mockDistricts[2]); // Seongsu (good for cafe)
    } else if (category === "chicken" || category === "delivery") {
      setSelectedDistrict(mockDistricts[4]); // Eunpyeong (good for delivery/chicken)
    } else {
      setSelectedDistrict(mockDistricts[0]); // Gangnam (default)
    }

    setChatMessages((prev) => [
      ...prev,
      {
        sender: "ai",
        text: `필터 조건(예산: ${budget === "low" ? "5천 이하" : budget === "mid" ? "1.5억 이하" : "1.5억 이상"}, 업종: ${category})에 맞는 최적 상권으로 '${selectedDistrict?.name}'을(를) 매칭했습니다. 해당 상권의 업종 생존률은 ${selectedDistrict?.survivalRate}%입니다.`
      }
    ]);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");

    setTimeout(() => {
      let reply = "";
      if (userMsg.includes("매출") || userMsg.includes("돈")) {
        reply = `${selectedDistrict?.name} 상권의 평균 매출은 월 ${selectedDistrict?.salesVolume} 수준입니다. 주 타겟 고객은 ${selectedDistrict?.mainDemographic}이며 식음료 카테고리의 객단가는 서울시 평균 대비 약 12% 높은 편입니다.`;
      } else if (userMsg.includes("임대") || userMsg.includes("월세")) {
        reply = `${selectedDistrict?.name}의 평균 임대료는 ${selectedDistrict?.rentCost} 수준입니다. 중심가 도로변 1층 기준이며, 골목 이면도로나 상층부의 경우 최대 40% 저렴한 매물이 분포하고 있어 소자본 배달형 창업 시 고려해 볼 만합니다.`;
      } else if (userMsg.includes("추천") || userMsg.includes("브랜드")) {
        reply = `${selectedDistrict?.name} 상권에 적합한 추천 프랜차이즈는 메가MGC커피(적합도 95%)와 bhc치킨(적합도 88%)입니다. 유동인구의 동선 분포 상 테이크아웃 및 배달 수요 밀집 지역에 잘 매칭됩니다.`;
      } else {
        reply = `${selectedDistrict?.name} 상권은 젊은 직장인 유동인구가 집중되는 오피스 허브 지역입니다. 창업 시 월세 등 고정비 비중을 확인하고, 초기 투자 회수 시점을 18개월 내외로 잡는 것을 권장드립니다. 추가적인 AI 리포트를 생성하시겠습니까?`;
      }
      setChatMessages((prev) => [...prev, { sender: "ai", text: reply }]);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-150 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <Compass className="h-6 w-6 text-zinc-800 dark:text-zinc-200" />
            상권 탐색 및 AI 어시스턴트 대시보드
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            필터 조건을 작성하거나 지도 마커를 직접 선택하여 상세 데이터를 분석하고 AI와 협동하십시오.
          </p>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: "상권 찾기 폼" (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="p-5">
            <CardHeader className="p-0 pb-4 border-b border-zinc-100 dark:border-zinc-800 mb-4">
              <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                <Settings className="h-4 w-4 text-zinc-600" />
                상권 상세 매칭 필터
              </CardTitle>
            </CardHeader>

            <form onSubmit={handleSearchSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400">예산 규모</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900 focus:outline-hidden focus:ring-1 focus:ring-zinc-400"
                >
                  <option value="low">5,000만원 이하 (초소자본)</option>
                  <option value="mid">5,000만 ~ 1.5억원 (중소자본)</option>
                  <option value="high">1.5억원 이상 (투자형)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400">희망 창업 업종</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900 focus:outline-hidden focus:ring-1 focus:ring-zinc-400"
                >
                  <option value="cafe">테이크아웃 카페/디저트</option>
                  <option value="chicken">배달전문 치킨/분식</option>
                  <option value="bakery">대형 베이커리/외식</option>
                  <option value="unmanned">무인 편의점/스터디카페</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400">핵심 타겟층</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {["2030", "직장인", "주거가족", "학생/대학가"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTargetAge(t)}
                      className={`py-2 px-2.5 rounded-lg border text-center transition-colors font-semibold ${
                        targetAge === t
                          ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                          : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-750 dark:hover:bg-zinc-900"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full font-bold flex items-center justify-center gap-1.5 text-xs py-2.5 mt-2">
                <Search className="h-3.5 w-3.5" />
                조건 매칭 실행
              </Button>
            </form>
          </Card>
        </div>

        {/* Center Section: Map Widget (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <MockMap
            districts={mockDistricts}
            selectedDistrict={selectedDistrict}
            onSelectDistrict={(d) => {
              setSelectedDistrict(d);
              setChatMessages((prev) => [
                ...prev,
                {
                  sender: "ai",
                  text: `'${d.name}' 상권을 선택하셨습니다. 이곳의 주요 유동인구층은 ${d.mainDemographic}이며, 임대 비용은 ${d.rentCost}입니다. 궁금한 지표가 있다면 아래 채팅이나 버튼으로 질문하세요.`
                }
              ]);
            }}
          />
        </div>

        {/* Right Section: District Info & AI Agent Chat (4 cols) */}
        <div className="lg:col-span-4 flex flex-col h-[500px]">
          {/* Tab buttons */}
          <div className="flex bg-zinc-100 p-1 rounded-xl mb-4 dark:bg-zinc-900">
            <button
              onClick={() => setRightTab("info")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                rightTab === "info"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              상권 상세 데이터
            </button>
            <button
              onClick={() => setRightTab("ai")}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                rightTab === "ai"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI 협업 가이드
            </button>
          </div>

          {/* Tab Content Box */}
          <div className="flex-1 bg-white border border-zinc-100 rounded-2xl p-5 overflow-y-auto dark:bg-zinc-900 dark:border-zinc-800 flex flex-col">
            {rightTab === "info" && selectedDistrict ? (
              <div className="space-y-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-zinc-400">행정동 분석 리포트</span>
                    <span className={`flex items-center gap-0.5 text-xs font-bold ${
                      selectedDistrict.salesChange === "up" ? "text-red-500" :
                      selectedDistrict.salesChange === "down" ? "text-blue-500" : "text-amber-500"
                    }`}>
                      {selectedDistrict.salesChange === "up" ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                      성장 {selectedDistrict.growthIndex}
                    </span>
                  </div>
                  <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-50">{selectedDistrict.name}</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1">{selectedDistrict.description}</p>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="bg-slate-50 p-2.5 rounded-lg dark:bg-zinc-950 flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-zinc-500" />
                      <div className="flex flex-col">
                        <span className="text-[9px] text-zinc-400">평균 매출액</span>
                        <span className="text-xs font-bold">{selectedDistrict.salesVolume}</span>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-lg dark:bg-zinc-950 flex items-center gap-2">
                      <Users className="h-4 w-4 text-zinc-500" />
                      <div className="flex flex-col">
                        <span className="text-[9px] text-zinc-400">유동 인구</span>
                        <span className="text-xs font-bold">{selectedDistrict.floatingPop}</span>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-lg dark:bg-zinc-950 flex items-center gap-2">
                      <Building className="h-4 w-4 text-zinc-500" />
                      <div className="flex flex-col">
                        <span className="text-[9px] text-zinc-400">평균 임대 부담</span>
                        <span className="text-xs font-bold">{selectedDistrict.rentCost}</span>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-lg dark:bg-zinc-950 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-zinc-500" />
                      <div className="flex flex-col">
                        <span className="text-[9px] text-zinc-400">1년 생존율</span>
                        <span className="text-xs font-bold">{selectedDistrict.survivalRate}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Chart section */}
                  <div className="mt-4 pt-3 border-t border-zinc-50 dark:border-zinc-800">
                    <span className="text-[10px] font-bold text-zinc-400 block mb-2">상권 매출 추이 (최근 6달)</span>
                    <div className="w-full h-24">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={mockTrendChartData}>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                          <XAxis dataKey="month" tick={{ fontSize: 8 }} />
                          <Tooltip contentStyle={{ fontSize: 9 }} />
                          <Line type="monotone" dataKey="sales" stroke="#18181b" strokeWidth={2} dot={{ r: 2 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="mt-4 pt-3 border-t border-zinc-50 dark:border-zinc-800">
                    <span className="text-[10px] font-bold text-zinc-400 block mb-1.5">추천 프랜차이즈 브랜드</span>
                    <div className="flex flex-wrap gap-2">
                      {mockFranchises.slice(0, 3).map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setSelectedFranchise(f)}
                          className="px-2.5 py-1 text-[10px] font-bold rounded-lg border border-zinc-200 bg-slate-50 hover:bg-zinc-100 transition-colors flex items-center gap-1 cursor-pointer dark:bg-zinc-950 dark:border-zinc-800 dark:hover:bg-zinc-800"
                        >
                          {f.name}
                          <ChevronRight className="h-3 w-3 text-zinc-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-50 dark:border-zinc-800 flex gap-2">
                  <Button
                    onClick={() => setRightTab("ai")}
                    variant="outline"
                    className="flex-1 text-xs font-bold"
                  >
                    AI 상담 시작
                  </Button>
                  <Link href={`/gemini-8/report?district=${selectedDistrict.id}`} className="flex-1">
                    <Button className="w-full text-xs font-bold flex items-center justify-center gap-1.5">
                      <FileText className="h-3.5 w-3.5" />
                      리포트 생성
                    </Button>
                  </Link>
                </div>
              </div>
            ) : rightTab === "ai" ? (
              <div className="flex flex-col h-full justify-between flex-1">
                {/* Chat Stream */}
                <div className="space-y-3 overflow-y-auto pr-1 flex-1 text-xs mb-3 max-h-[280px]">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl max-w-[85%] ${
                        msg.sender === "ai"
                          ? "bg-slate-50 border border-zinc-150 text-zinc-900 self-start dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300"
                          : "bg-zinc-900 text-white self-end ml-auto dark:bg-zinc-50 dark:text-zinc-950"
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>

                {/* Quick Prompts */}
                <div className="flex flex-wrap gap-1.5 pb-3 border-t border-zinc-50 dark:border-zinc-800 pt-3 text-[10px]">
                  {[
                    "이 상권 주말 매출은?",
                    "임대 비용 평균은?",
                    "추천 브랜드 목록 보여줘"
                  ].map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setChatInput(p);
                      }}
                      className="px-2 py-1 border rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {/* Input box */}
                <div className="flex gap-2 items-center">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="AI에 상권 질문하기..."
                    className="flex-1 text-xs p-2.5 rounded-lg border border-zinc-200 bg-white focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-950"
                  />
                  <Button size="icon" onClick={handleSendMessage} className="h-9 w-9 shrink-0">
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-zinc-400 text-xs">
                <MapPin className="h-8 w-8 mb-2 opacity-50" />
                지도를 선택해 주세요
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Franchise Modal Detail */}
      <Dialog
        isOpen={selectedFranchise !== null}
        onClose={() => setSelectedFranchise(null)}
        title={selectedFranchise?.name}
      >
        {selectedFranchise && (
          <div className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <div className="flex justify-between items-center pb-2 border-b border-zinc-50 dark:border-zinc-800">
              <span className="px-2.5 py-0.5 rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 font-bold text-xs">
                {selectedFranchise.category}
              </span>
              <span className="font-bold text-emerald-600">적합 매칭 스코어 {selectedFranchise.score}점</span>
            </div>

            <p className="text-xs">{selectedFranchise.description}</p>

            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl dark:bg-zinc-950">
              <div>
                <span className="block text-[10px] text-zinc-400 font-medium">최소 창업예산</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-50">{selectedFranchise.minBudget}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-400 font-medium">평균 월 매출</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-50">{selectedFranchise.avgRevenue}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-400 font-medium">로열티 및 수수료</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-50">{selectedFranchise.royalty}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-400 font-medium">전국 가맹점 수</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-50">{selectedFranchise.storeCount}개점</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedFranchise(null)}>
                닫기
              </Button>
              <Link href={`/gemini-8/report?franchise=${selectedFranchise.id}&district=${selectedDistrict?.id}`}>
                <Button size="sm" className="font-bold">
                  이 브랜드로 AI 리포트 만들기
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
