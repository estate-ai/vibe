"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MockMap } from "../_components/widget/mock-map";
import { BusinessPlannerForm } from "../_components/widget/planner-form";
import { DistrictDetail } from "../_components/widget/district-detail";
import { AiAgent } from "../_components/widget/ai-agent";
import { districtsData, District } from "../_components/fixture/districts";
import { ChevronLeftIcon, InfoIcon } from "../_components/ui/icons";

function MapDashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [highlightedIds, setHighlightedIds] = useState<string[]>([]);
  const [sidebarMode, setSidebarMode] = useState<"search" | "detail">("search");

  // Onboarding에서 넘어오는 추천 상권 파싱
  useEffect(() => {
    const rec = searchParams.get("rec");
    if (rec) {
      const ids = rec.split(",");
      setHighlightedIds(ids);
      // 가장 첫 번째 추천 상권을 기본으로 활성화
      const firstMatched = districtsData.find((d) => d.id === ids[0]);
      if (firstMatched) {
        setSelectedDistrict(firstMatched);
        setSidebarMode("detail");
      }
    } else {
      // 기본으로 서교동 하나를 디폴트로 띄워둠
      setSelectedDistrict(districtsData[0]);
      setSidebarMode("detail");
    }
  }, [searchParams]);

  const handleSearch = (recommendedIds: string[]) => {
    setHighlightedIds(recommendedIds);
  };

  const handleSelectDistrict = (district: District) => {
    setSelectedDistrict(district);
    setSidebarMode("detail");
  };

  const handleSelectDistrictById = (id: string) => {
    const dist = districtsData.find((d) => d.id === id);
    if (dist) {
      setSelectedDistrict(dist);
      setSidebarMode("detail");
    }
  };

  const handleNavigateToReport = (districtId: string, conversation: string[] = []) => {
    // 세션 임시 브릿지 저장 (간단히 window 세션스토리지에 전달)
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(`chat_${districtId}`, JSON.stringify(conversation));
    }
    router.push(`/gemini-2/report?district=${districtId}`);
  };

  return (
    <div className="flex flex-col gap-5 flex-1 h-[calc(100vh-12rem)] min-h-[500px]">
      {/* 서브 설명 바 */}
      <div className="flex items-center justify-between bg-white border border-zinc-200 py-3 px-5 rounded-2xl shadow-sm text-xs text-zinc-500 font-medium">
        <div className="flex items-center gap-2">
          <InfoIcon size={14} className="text-zinc-400" />
          <span>지도의 마커를 누르거나, 좌측 검색폼에 예산 및 타겟을 입력해 상권을 찾을 수 있습니다.</span>
        </div>
        {highlightedIds.length > 0 && (
          <span className="font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
            추천 매칭 지역: {highlightedIds.map((id) => districtsData.find((d) => d.id === id)?.name).join(", ")}
          </span>
        )}
      </div>

      {/* 메인 3단 스플릿 레이아웃 */}
      <div className="flex-1 flex gap-5 overflow-hidden">
        {/* 1단: 좌측 필터폼 / 상권 통계 */}
        <div className="w-80 flex flex-col h-full overflow-hidden shrink-0">
          {sidebarMode === "detail" && selectedDistrict ? (
            <div className="flex flex-col h-full gap-3">
              <button
                onClick={() => setSidebarMode("search")}
                className="flex items-center gap-1 text-xs font-bold text-zinc-500 hover:text-zinc-800 self-start p-1 cursor-pointer transition-colors"
              >
                <ChevronLeftIcon size={14} />
                <span>창업 길찾기 검색으로</span>
              </button>
              <div className="flex-1 overflow-hidden">
                <DistrictDetail
                  district={selectedDistrict}
                  onCreateReport={handleNavigateToReport}
                />
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto">
              <BusinessPlannerForm
                onSearch={handleSearch}
                onSelectDistrictById={handleSelectDistrictById}
              />
            </div>
          )}
        </div>

        {/* 2단: 중앙 인터랙티브 맵 */}
        <div className="flex-1 flex flex-col h-full relative">
          <MockMap
            selectedDistrict={selectedDistrict}
            onSelectDistrict={handleSelectDistrict}
            highlightedIds={highlightedIds}
          />
        </div>

        {/* 3단: 우측 AI 상담 비서 */}
        <div className="w-80 flex flex-col h-full shrink-0">
          <AiAgent
            district={selectedDistrict}
            onNavigateToReport={handleNavigateToReport}
          />
        </div>
      </div>
    </div>
  );
}

export default function MapDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center text-xs text-zinc-400">
          지도 로딩 중...
        </div>
      }
    >
      <MapDashboardContent />
    </Suspense>
  );
}
