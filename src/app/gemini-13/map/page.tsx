'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Sliders, MessageSquare, X, Sparkles, AlertCircle } from 'lucide-react';
import { DISTRICTS, District } from '../_components/fixture/mockData';
import { MapWidget } from '../_components/widget/MapWidget';
import { ChatWidget } from '../_components/widget/ChatWidget';
import { DistrictDetailWidget } from '../_components/widget/DistrictDetailWidget';


function MapPageContent() {
  const searchParams = useSearchParams();
  
  // Filtering states
  const [budgetFilter, setBudgetFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [targetFilter, setTargetFilter] = useState<string>('all');

  // Selected district & Highlights
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [highlightedDistrictIds, setHighlightedDistrictIds] = useState<string[]>([]);
  const [activePersonaName, setActivePersonaName] = useState<string | null>(null);

  // Chat toggle
  const [isChatOpen, setIsChatOpen] = useState(true);

  // Parse query params on load
  useEffect(() => {
    const qDistrict = searchParams.get('district');
    const qBudget = searchParams.get('budget');
    const qPersona = searchParams.get('persona');
    const timer = setTimeout(() => {
      if (qBudget === "all" || qBudget === "low" || qBudget === "medium" || qBudget === "high") {
        setBudgetFilter(qBudget);
      }
      if (qPersona) {
        setActivePersonaName(decodeURIComponent(qPersona));
      }
      if (qDistrict) {
        const match = DISTRICTS.find((d) => d.id === qDistrict);
        if (match) {
          setSelectedDistrict(match);
        }
      } else {
        setSelectedDistrict(DISTRICTS[0]);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [searchParams]);

  // Compute matched districts based on filters
  useEffect(() => {
    const matches = DISTRICTS.filter((district) => {
      const budgetMatch = budgetFilter === 'all' || district.budgetRange === budgetFilter;
      const sectorMatch = sectorFilter === 'all' || district.bestSectors.some(s => s.includes(sectorFilter));
      const targetMatch = targetFilter === 'all' || district.targetDemographics.some(t => t.includes(targetFilter));
      return budgetMatch && sectorMatch && targetMatch;
    }).map((d) => d.id);

    setTimeout(() => setHighlightedDistrictIds(matches), 0);
  }, [budgetFilter, sectorFilter, targetFilter]);

  const handleSelectDistrict = (district: District) => {
    setSelectedDistrict(district);
  };

  const handleChatSuggestDistrict = (name: string) => {
    const found = DISTRICTS.find((d) => d.name === name);
    if (found) {
      setSelectedDistrict(found);
    }
  };

  const resetFilters = () => {
    setBudgetFilter('all');
    setSectorFilter('all');
    setTargetFilter('all');
    setActivePersonaName(null);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row relative h-[calc(100vh-68px)] overflow-hidden">
      {/* Left Sidebar: Filter Form (길찾기 경험 상권검색) */}
      <aside className="w-full md:w-80 border-r border-zinc-200 bg-white flex flex-col justify-between overflow-y-auto shrink-0 z-10">
        <div className="p-5 flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-zinc-950 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-600" />
              상권 필터 조건
            </h2>
            {(budgetFilter !== 'all' || sectorFilter !== 'all' || targetFilter !== 'all' || activePersonaName) && (
              <button
                onClick={resetFilters}
                className="text-[10px] text-zinc-400 hover:text-indigo-600 font-semibold cursor-pointer"
              >
                초기화
              </button>
            )}
          </div>

          {/* Persona Sync Banner */}
          {activePersonaName && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-md p-3 flex gap-2 items-start">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <div className="flex-1 text-[11px] leading-relaxed text-indigo-950 font-medium">
                성향 페르소나와 동기화됨: <br />
                <span className="font-extrabold text-indigo-700">&quot;{activePersonaName}&quot;</span>
              </div>
            </div>
          )}

          {/* Budget Range Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-zinc-700">창업 예산 범위</label>
            <div className="grid grid-cols-4 border border-zinc-200 rounded-md p-0.5 bg-zinc-50">
              {(['all', 'low', 'medium', 'high'] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => setBudgetFilter(b)}
                  className={`text-[10px] py-1.5 rounded-sm font-semibold transition-all cursor-pointer ${
                    budgetFilter === b
                      ? 'bg-white text-zinc-900 border border-zinc-200/50 shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  {b === 'all' ? '전체' : b === 'low' ? '소형' : b === 'medium' ? '중형' : '대형'}
                </button>
              ))}
            </div>
          </div>

          {/* Sector Category Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-zinc-700">선호 업종 카테고리</label>
            <select
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-zinc-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 focus:border-indigo-600 text-zinc-800"
            >
              <option value="all">전체 업종</option>
              <option value="카페">카페/디저트</option>
              <option value="다이닝">일반 요식업 (다이닝)</option>
              <option value="배달">배달전문점</option>
              <option value="무인">무인/기오스크 매장</option>
              <option value="패션">패션/뷰티/소품</option>
            </select>
          </div>

          {/* Target Demographic Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-zinc-700">주 타겟 연령/고객층</label>
            <select
              value={targetFilter}
              onChange={(e) => setTargetFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-zinc-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 focus:border-indigo-600 text-zinc-800"
            >
              <option value="all">전체 타겟</option>
              <option value="20대">20대 젊은 소비자</option>
              <option value="직장인">오피스 직장인</option>
              <option value="1인 가구">1인 가구/청년층</option>
              <option value="고소득층">고소득층 배후세대</option>
              <option value="가족">가족단위 거주민</option>
            </select>
          </div>
        </div>

        {/* Dynamic Match Count Indicator */}
        <div className="p-5 border-t border-zinc-100 bg-zinc-50/50">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-zinc-400" />
            <span className="text-xs text-zinc-500 font-medium">
              조건 충족 행정동: <span className="font-bold text-indigo-600">{highlightedDistrictIds.length}개</span>
            </span>
          </div>
        </div>
      </aside>

      {/* Main Map View Area */}
      <section className="flex-1 relative flex flex-col">
        <div className="flex-1 p-4 flex flex-col min-h-0 bg-[#fafafc]">
          <MapWidget
            selectedDistrict={selectedDistrict}
            onSelectDistrict={handleSelectDistrict}
            highlightedDistrictIds={highlightedDistrictIds}
            budgetFilter={budgetFilter}
          />
        </div>

        {/* Selected District Overlay - Fixed Bottom of Center Area */}
        {selectedDistrict && (
          <div className="absolute bottom-6 left-6 right-6 z-10 max-w-xl">
            <DistrictDetailWidget district={selectedDistrict} />
          </div>
        )}
      </section>

      {/* Right Sidebar: AI Chat Assistant (Toggle-able) */}
      <div
        className={`bg-white border-l border-zinc-200 flex flex-col transition-all duration-300 relative z-25 shrink-0 ${
          isChatOpen ? 'w-full md:w-85' : 'w-0'
        }`}
      >
        {isChatOpen && (
          <ChatWidget onSuggestDistrict={handleChatSuggestDistrict} />
        )}

        {/* Chat Toggle tab */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`absolute top-1/2 -translate-y-1/2 -left-8 bg-white border border-zinc-200 border-r-0 hover:bg-zinc-50 p-2.5 rounded-l-md shadow-sm transition-all focus:outline-none cursor-pointer z-30 flex items-center justify-center`}
        >
          {isChatOpen ? (
            <X className="w-4 h-4 text-zinc-500" />
          ) : (
            <MessageSquare className="w-4 h-4 text-indigo-600 animate-bounce" />
          )}
        </button>
      </div>

      {/* Tiny floating help button if chat is collapsed */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-30 bg-indigo-600 text-white rounded-full p-4 hover:bg-indigo-700 shadow-md cursor-pointer flex items-center justify-center"
        >
          <MessageSquare className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense fallback={<div className="p-8 text-zinc-500 font-sans">상권지도를 불러오는 중...</div>}>
      <MapPageContent />
    </Suspense>
  );
}
