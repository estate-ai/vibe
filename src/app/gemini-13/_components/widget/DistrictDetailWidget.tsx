'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, ShieldCheck, DollarSign, Store, TrendingUp } from 'lucide-react';
import { District, Franchise, FRANCHISES } from '../fixture/mockData';
import { Button } from '../ui/Button';

interface DistrictDetailWidgetProps {
  district: District | null;
}

export const DistrictDetailWidget: React.FC<DistrictDetailWidgetProps> = ({ district }) => {
  const [selectedFranchise, setSelectedFranchise] = useState<Franchise | null>(null);

  if (!district) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white border border-zinc-200/80 rounded-xl min-h-[300px]">
        <div className="w-12 h-12 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 mb-4">
          <Compass className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-sm font-semibold text-zinc-800">선택된 상권이 없습니다</h3>
        <p className="text-xs text-zinc-400 mt-1.5 max-w-[200px] leading-relaxed">
          지도상의 행정동을 클릭하거나 좌측 찾기 폼을 통해 관심 상권을 탐색해보세요.
        </p>
      </div>
    );
  }

  // Find franchises matching this district
  const matchedFranchises = FRANCHISES.filter((franchise) =>
    franchise.matchingDistricts.includes(district.name)
  );

  return (
    <div className="bg-white border border-zinc-200/80 rounded-xl p-5 flex flex-col gap-6 text-left h-full justify-between">
      {/* District Title & Description */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-zinc-150">
          <div>
            <h3 className="text-base font-extrabold text-zinc-950 flex items-center gap-1.5">
              <span>{district.name}</span>
              <span className="text-xs text-zinc-400 font-mono font-normal">({district.engName})</span>
            </h3>
            <p className="text-[10px] text-zinc-400 font-semibold mt-0.5">상권 상세 프로필</p>
          </div>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded-sm">
            {district.budgetRange === 'high' ? '고투자 상권' : district.budgetRange === 'medium' ? '중투자 상권' : '소자본 추천'}
          </span>
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed mt-4">
          {district.description}
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-100 flex flex-col gap-1">
          <span className="text-[9px] font-bold text-zinc-400 uppercase flex items-center gap-1">
            <DollarSign className="w-3 h-3 text-emerald-600" /> 월평균 매출
          </span>
          <span className="text-sm font-extrabold text-zinc-900 tracking-tight font-mono">
            {district.monthlySales.toLocaleString()}만원
          </span>
        </div>

        <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-100 flex flex-col gap-1">
          <span className="text-[9px] font-bold text-zinc-400 uppercase flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-indigo-600" /> 성장 트렌드
          </span>
          <span className="text-sm font-extrabold text-indigo-600 tracking-tight font-mono">
            +{district.growthTrend}%
          </span>
        </div>

        <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-100 flex flex-col gap-1">
          <span className="text-[9px] font-bold text-zinc-400 uppercase flex items-center gap-1">
            <Store className="w-3 h-3 text-blue-600" /> 밀집 매장수
          </span>
          <span className="text-sm font-extrabold text-zinc-900 tracking-tight font-mono">
            {district.operatingDensity}개
          </span>
        </div>

        <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-100 flex flex-col gap-1">
          <span className="text-[9px] font-bold text-zinc-400 uppercase flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-teal-600" /> 3년 생존율
          </span>
          <span className="text-sm font-extrabold text-zinc-900 tracking-tight font-mono">
            {district.survivalRate}%
          </span>
        </div>
      </div>

      {/* Franchise Matchmakers */}
      <div className="flex-1 min-h-[140px] flex flex-col gap-3">
        <h4 className="text-xs font-bold text-zinc-400 tracking-wide uppercase flex items-center gap-1">
          <Store className="w-3.5 h-3.5 text-indigo-600" /> 추천 프랜차이즈 후보군
        </h4>
        <div className="flex flex-wrap gap-2">
          {matchedFranchises.map((franchise) => (
            <button
              key={franchise.id}
              onClick={() => setSelectedFranchise(franchise)}
              className={`text-xs px-2.5 py-1.5 rounded-md border transition-all cursor-pointer ${
                selectedFranchise?.id === franchise.id
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
              }`}
            >
              {franchise.name}
            </button>
          ))}
        </div>

        {/* Selected Franchise details */}
        {selectedFranchise && (
          <div className="bg-indigo-50/30 p-3 rounded-lg border border-indigo-100 text-xs flex flex-col gap-2 animate-fade-in">
            <div className="flex justify-between items-center font-bold text-indigo-950">
              <span>{selectedFranchise.name}</span>
              <span className="text-[10px] text-zinc-500 font-normal">{selectedFranchise.category}</span>
            </div>
            <p className="text-zinc-500 leading-relaxed text-[11px]">
              {selectedFranchise.description}
            </p>
            <div className="grid grid-cols-2 gap-2 mt-1 border-t border-indigo-100/50 pt-2 text-[10px]">
              <div>
                <span className="text-zinc-400 font-medium">창업 비용: </span>
                <span className="font-semibold text-zinc-800 font-mono">{(selectedFranchise.startupCost / 10000).toFixed(1)}억원</span>
              </div>
              <div>
                <span className="text-zinc-400 font-medium">최소 평수: </span>
                <span className="font-semibold text-zinc-800 font-mono">{selectedFranchise.minSpace}㎡</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Trigger Report Page */}
      <div className="pt-4 border-t border-zinc-150">
        <Link href={`/gemini-13/report?district=${district.id}`} className="block">
          <Button fullWidth className="flex items-center justify-center gap-1.5">
            이 상권 AI 정밀 보고서 조회
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
};
