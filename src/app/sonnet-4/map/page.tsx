"use client";

import { useState } from "react";
import Link from "next/link";
import { districts } from "../_components/fixture/data";
import { ScoreBadge, RiskBar, Tag } from "../_components/ui/Indicators";
import AiAgentWidget from "../_components/widget/AiAgentWidget";

type SidebarMode = "search" | "district" | "ai";

const budgetOptions = ["전체", "1억 미만", "1~2억", "2억 이상"];
const targetOptions = ["전체", "20대", "30~40대", "외국인", "수험생", "동네 단골"];


// 지도 핀 위치 (% 기반, 600x400 가상 뷰포트)
const MAP_PINS: Record<string, { x: number; y: number }> = {
  seongsu: { x: 62, y: 38 },
  mangwon: { x: 24, y: 30 },
  hongdae: { x: 28, y: 34 },
  mullae: { x: 22, y: 54 },
  itaewon: { x: 48, y: 48 },
  noryangjin: { x: 36, y: 62 },
};

export default function MapPage() {
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>("search");
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [aiOpen, setAiOpen] = useState(false);

  // Filters
  const [budget, setBudget] = useState("전체");
  const [target, setTarget] = useState("전체");

  const [keyword, setKeyword] = useState("");

  const filteredDistricts = districts.filter((d) => {
    if (keyword && !d.name.includes(keyword) && !d.region.includes(keyword)) return false;
    return true;
  });

  const activeDistrict = districts.find((d) => d.id === selectedDistrict);

  const handlePinClick = (id: string) => {
    setSelectedDistrict(id);
    setSidebarMode("district");
    setAiOpen(false);
  };

  return (
    <div className="-mx-4 -my-6">
      <div className="flex h-[calc(100vh-56px)]">
        {/* Left Sidebar */}
        <aside className="w-80 flex-shrink-0 bg-white border-r border-gray-100 flex flex-col h-full">
          {/* Sidebar tabs */}
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setSidebarMode("search")}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                sidebarMode === "search" && !aiOpen
                  ? "text-blue-700 border-b-2 border-blue-600 bg-blue-50/50"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              상권 찾기
            </button>
            {selectedDistrict && (
              <button
                onClick={() => {
                  setSidebarMode("district");
                  setAiOpen(false);
                }}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  sidebarMode === "district" && !aiOpen
                    ? "text-blue-700 border-b-2 border-blue-600 bg-blue-50/50"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                상권 정보
              </button>
            )}
          </div>

          {/* Search mode */}
          {sidebarMode === "search" && (
            <div className="flex flex-col flex-1 overflow-hidden">
              <div className="p-4 border-b border-gray-50 space-y-3">
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="지역명 검색... (예: 성수, 망원)"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition"
                />
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1.5">예산</p>
                  <div className="flex flex-wrap gap-1.5">
                    {budgetOptions.map((b) => (
                      <button
                        key={b}
                        onClick={() => setBudget(b)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                          budget === b
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1.5">타겟 고객</p>
                  <div className="flex flex-wrap gap-1.5">
                    {targetOptions.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTarget(t)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                          target === t
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* District list */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                <p className="text-xs text-gray-400 mb-2">
                  {filteredDistricts.length}개 상권 표시 중
                </p>
                {filteredDistricts.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => handlePinClick(d.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      selectedDistrict === d.id
                        ? "border-blue-300 bg-blue-50"
                        : "border-gray-100 hover:border-gray-200 hover:bg-gray-50 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-gray-900 text-sm">{d.name}</p>
                      <ScoreBadge score={d.score} size="sm" />
                    </div>
                    <p className="text-xs text-gray-500 mb-1.5">{d.region}</p>
                    <div className="flex gap-1 flex-wrap">
                      {d.tags.slice(0, 2).map((t) => (
                        <Tag key={t} label={t} />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* District detail mode */}
          {sidebarMode === "district" && activeDistrict && !aiOpen && (
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h2 className="font-bold text-gray-900">{activeDistrict.name}</h2>
                    <p className="text-xs text-gray-500">{activeDistrict.region}</p>
                  </div>
                  <ScoreBadge score={activeDistrict.score} />
                </div>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  {activeDistrict.description}
                </p>
              </div>

              {/* Key stats */}
              <div className="grid grid-cols-3 gap-0 border-b border-gray-100 divide-x divide-gray-100">
                {[
                  { label: "평당임대료", value: `${activeDistrict.avgRentPer3_3}만원` },
                  {
                    label: "월유동인구",
                    value: `${(activeDistrict.monthlyFootfall / 10000).toFixed(0)}만명`,
                  },
                  { label: "3년생존율", value: `${activeDistrict.survivalRate}%` },
                ].map((s) => (
                  <div key={s.label} className="p-3 text-center">
                    <p className="text-xs text-gray-500 mb-0.5">{s.label}</p>
                    <p className="font-bold text-gray-900 text-sm">{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Risk */}
              <div className="p-4 space-y-3 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-700">⚠️ 입지 리스크 진단</p>
                <RiskBar label="임대료 과부하 위험" value={activeDistrict.rentRisk} />
                <RiskBar
                  label="동종업 경쟁 밀도"
                  value={activeDistrict.competitionDensity}
                />
                <RiskBar label="계절성/기후 민감도" value={activeDistrict.seasonality} />
              </div>

              {/* Tags */}
              <div className="p-4 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-700 mb-2">태그</p>
                <div className="flex flex-wrap gap-1.5">
                  {activeDistrict.tags.map((t) => (
                    <Tag key={t} label={t} color="blue" />
                  ))}
                </div>
              </div>

              {/* Recommended franchises */}
              <div className="p-4 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-700 mb-2">추천 프랜차이즈</p>
                <div className="space-y-1.5">
                  {activeDistrict.recommendedFranchises.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-700"
                    >
                      <span className="text-base">🏪</span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 space-y-2">
                <Link
                  href={`/sonnet-4/district/${activeDistrict.id}`}
                  className="w-full block text-center py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  상세 분석 보기 →
                </Link>
                <Link
                  href={`/sonnet-4/report/${activeDistrict.id}`}
                  className="w-full block text-center py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-xl transition-colors"
                >
                  AI 리포트 생성
                </Link>
              </div>
            </div>
          )}
        </aside>

        {/* Map area */}
        <div className="flex-1 relative bg-slate-100 overflow-hidden">
          {/* Simulated map */}
          <div className="absolute inset-0 bg-[#e8f0e9]">
            {/* Grid lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20">
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* "Roads" */}
            <svg className="absolute inset-0 w-full h-full">
              {/* Han River */}
              <path
                d="M 0 72% Q 25% 75%, 50% 72% T 100% 74%"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="12"
                opacity="0.5"
              />
              <path
                d="M 0 72% Q 25% 75%, 50% 72% T 100% 74%"
                fill="none"
                stroke="#bfdbfe"
                strokeWidth="10"
                opacity="0.6"
              />
              <text x="15%" y="73%" fill="#3b82f6" fontSize="11" fontWeight="600" opacity="0.7">
                한강
              </text>

              {/* Main roads */}
              <line x1="0" y1="45%" x2="100%" y2="45%" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="0" y1="60%" x2="100%" y2="60%" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="35%" y1="0" x2="35%" y2="100%" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="55%" y1="0" x2="55%" y2="100%" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="20%" y1="0" x2="20%" y2="100%" stroke="#e2e8f0" strokeWidth="1.5" />
              <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#e2e8f0" strokeWidth="1.5" />
            </svg>

            {/* Region labels */}
            {[
              { x: "22%", y: "20%", label: "마포구" },
              { x: "55%", y: "22%", label: "성동구" },
              { x: "42%", y: "40%", label: "용산구" },
              { x: "30%", y: "55%", label: "영등포구" },
              { x: "35%", y: "68%", label: "동작구" },
            ].map((r) => (
              <div
                key={r.label}
                className="absolute text-xs font-medium text-gray-400 pointer-events-none"
                style={{ left: r.x, top: r.y }}
              >
                {r.label}
              </div>
            ))}

            {/* District pins */}
            {filteredDistricts.map((d) => {
              const pos = MAP_PINS[d.id];
              if (!pos) return null;
              const isSelected = selectedDistrict === d.id;
              const scoreColor =
                d.score >= 80 ? "#16a34a" : d.score >= 70 ? "#2563eb" : "#d97706";

              return (
                <button
                  key={d.id}
                  onClick={() => handlePinClick(d.id)}
                  className="absolute transform -translate-x-1/2 -translate-y-full group"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                >
                  {/* Pin */}
                  <div
                    className={`relative flex flex-col items-center transition-transform duration-200 ${
                      isSelected ? "scale-125" : "hover:scale-110"
                    }`}
                  >
                    <div
                      className={`px-2.5 py-1.5 rounded-xl text-white text-xs font-bold shadow-lg mb-1 ${
                        isSelected ? "ring-2 ring-offset-1 ring-white" : ""
                      }`}
                      style={{ backgroundColor: scoreColor }}
                    >
                      {d.score}
                    </div>
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: scoreColor }}
                    />
                  </div>
                  {/* Label */}
                  <div
                    className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-8 whitespace-nowrap bg-white border border-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-lg shadow-md pointer-events-none transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {d.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Map controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button className="w-9 h-9 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-center text-gray-600 hover:bg-gray-50 font-bold text-lg">
              +
            </button>
            <button className="w-9 h-9 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-center text-gray-600 hover:bg-gray-50 font-bold text-lg">
              −
            </button>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white border border-gray-100 rounded-xl p-3 shadow-md">
            <p className="text-xs font-semibold text-gray-600 mb-2">종합 추천 점수</p>
            <div className="space-y-1.5">
              {[
                { color: "#16a34a", label: "80점 이상 (우수)" },
                { color: "#2563eb", label: "70~79점 (양호)" },
                { color: "#d97706", label: "70점 미만 (주의)" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: l.color }}
                  />
                  <span className="text-xs text-gray-600">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Agent panel (right side, expandable) */}
        <div
          className={`flex-shrink-0 bg-white border-l border-gray-100 flex flex-col transition-all duration-300 ${
            aiOpen ? "w-80" : "w-12"
          }`}
        >
          <button
            onClick={() => setAiOpen(!aiOpen)}
            className={`p-3 border-b border-gray-100 flex items-center gap-2 hover:bg-gray-50 transition-colors ${
              aiOpen ? "justify-start px-4" : "justify-center"
            }`}
          >
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
            {aiOpen && (
              <span className="text-sm font-medium text-gray-700">AI 에이전트</span>
            )}
          </button>

          {aiOpen && (
            <div className="flex-1 overflow-hidden">
              <AiAgentWidget
                initialContext={activeDistrict?.name}
              />
            </div>
          )}

          {!aiOpen && (
            <div className="flex-1 flex items-center justify-center">
              <div
                className="text-xs text-gray-400 font-medium"
                style={{ writingMode: "vertical-rl" }}
              >
                AI 에이전트
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
