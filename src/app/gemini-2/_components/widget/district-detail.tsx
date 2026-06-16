"use client";

import React, { useState, useEffect } from "react";
import { District } from "../fixture/districts";
import { Franchise, franchisesData } from "../fixture/franchises";
import {
  TrendingUpIcon,
  InfoIcon,
  ChevronRightIcon,
  FileTextIcon,
  CalculatorIcon,
} from "../ui/icons";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface DistrictDetailProps {
  district: District;
  onCreateReport: (districtId: string, conversation?: string[]) => void;
}

export const DistrictDetail: React.FC<DistrictDetailProps> = ({
  district,
  onCreateReport,
}) => {
  const [activeTab, setActiveTab] = useState<"sales" | "traffic" | "franchise">("sales");
  const [selectedFranchise, setSelectedFranchise] = useState<Franchise | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // 상권에 해당되는 프랜차이즈 데이터 가져오기
  const matchingFranchises = franchisesData.filter((f) =>
    district.franchises.includes(f.id)
  );

  return (
    <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col h-full overflow-hidden">
      {/* 상권 헤더 */}
      <div className="flex flex-col gap-1 border-b border-zinc-100 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-zinc-900 tracking-tight">
            {district.districtName}
          </h2>
          <button
            onClick={() => onCreateReport(district.id)}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-sm"
          >
            <FileTextIcon size={13} className="text-white" />
            <span>AI 리포트 생성</span>
          </button>
        </div>
        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{district.description}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          {district.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold bg-zinc-100 text-zinc-600 px-2.5 py-0.5 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* 분석 탭 버튼 */}
      <div className="flex border-b border-zinc-100 mt-4">
        {[
          { id: "sales", label: "매출 분석" },
          { id: "traffic", label: "유동인구 분석" },
          { id: "franchise", label: "추천 프랜차이즈" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as "sales" | "traffic" | "franchise")}
            className={`flex-1 py-2.5 text-center text-xs font-bold transition-all relative cursor-pointer ${
              activeTab === tab.id
                ? "text-zinc-900"
                : "text-zinc-400 hover:text-zinc-600"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-950" />
            )}
          </button>
        ))}
      </div>

      {/* 탭 내용 영역 */}
      <div className="flex-1 overflow-y-auto mt-4 pr-1 min-h-[220px]">
        {isClient ? (
          <>
            {/* 1. 매출 분석 탭 */}
            {activeTab === "sales" && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-1.5 text-xs text-zinc-700 font-bold bg-zinc-50 p-2.5 rounded-xl">
                  <TrendingUpIcon size={14} className="text-zinc-600" />
                  <span>최근 6개월간 해당 업종 평균 월 매출 추이 (단위: 만원)</span>
                </div>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={district.stats.salesTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                      <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          fontSize: "11px",
                          borderRadius: "12px",
                          border: "1px solid #e4e4e7",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
                        }}
                        formatter={(value: number | string | null) => [value != null ? `${value} 만원` : "", "평균 매출"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="sales"
                        stroke="#18181b"
                        strokeWidth={2.5}
                        dot={{ r: 4, strokeWidth: 1, stroke: "#ffffff" }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                {/* 연령별 소비 비율 */}
                <div className="border-t border-zinc-100 pt-4 flex flex-col gap-2">
                  <span className="text-xs font-bold text-zinc-800">소비 연령대 비중 (%)</span>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={district.stats.ageDistribution} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                        <XAxis dataKey="range" tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{
                            fontSize: "11px",
                            borderRadius: "12px",
                            border: "1px solid #e4e4e7",
                          }}
                          formatter={(value: number | string | null) => [value != null ? `${value}%` : "", "소비 비중"]}
                        />
                        <Bar dataKey="ratio" fill="#71717a" radius={[6, 6, 0, 0]}>
                          {district.stats.ageDistribution.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={entry.range === "20대" || entry.range === "30대" ? "#18181b" : "#d4d4d8"}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* 2. 유동인구 분석 탭 */}
            {activeTab === "traffic" && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-1.5 text-xs text-zinc-700 font-bold bg-zinc-50 p-2.5 rounded-xl">
                  <InfoIcon size={14} className="text-zinc-600" />
                  <span>요일별 평균 유동인구 (단위: 명)</span>
                </div>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={district.stats.weeklyTraffic} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                      <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          fontSize: "11px",
                          borderRadius: "12px",
                          border: "1px solid #e4e4e7",
                        }}
                        formatter={(value: number | string | null) => [value != null ? `${Number(value).toLocaleString()} 명` : "", "유동인구"]}
                      />
                      <Bar dataKey="traffic" fill="#27272a" radius={[4, 4, 0, 0]}>
                        {district.stats.weeklyTraffic.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.day === "금" || entry.day === "토" || entry.day === "일" ? "#3b82f6" : "#71717a"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* 남녀 유동인구 비율 */}
                <div className="border-t border-zinc-100 pt-4 flex flex-col gap-2">
                  <span className="text-xs font-bold text-zinc-800">성별 유동인구 비율</span>
                  <div className="flex items-center gap-4 bg-zinc-50 p-3 rounded-xl">
                    <div className="flex-1 flex flex-col gap-1.5">
                      <div className="flex justify-between text-xs font-bold text-zinc-700">
                        <span>남성 {district.stats.genderDistribution[0].ratio}%</span>
                        <span>여성 {district.stats.genderDistribution[1].ratio}%</span>
                      </div>
                      <div className="h-3.5 w-full bg-zinc-200 rounded-full overflow-hidden flex">
                        <div
                          className="bg-blue-500 h-full transition-all duration-500"
                          style={{ width: `${district.stats.genderDistribution[0].ratio}%` }}
                        />
                        <div
                          className="bg-pink-400 h-full transition-all duration-500"
                          style={{ width: `${district.stats.genderDistribution[1].ratio}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. 추천 프랜차이즈 탭 */}
            {activeTab === "franchise" && (
              <div className="flex flex-col gap-3">
                <div className="text-xs text-zinc-500 font-medium">
                  해당 상권의 입지 특성, 인구분포 및 매출 데이터를 기반으로 AI가 매칭한 프랜차이즈입니다.
                </div>
                {matchingFranchises.length > 0 ? (
                  matchingFranchises.map((franchise) => (
                    <div
                      key={franchise.id}
                      onClick={() => setSelectedFranchise(franchise)}
                      className="flex items-center justify-between p-3.5 border border-zinc-200 hover:border-zinc-950 hover:bg-zinc-50 rounded-xl cursor-pointer transition-all duration-200 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-[10px] font-bold font-mono tracking-wider shadow-inner"
                          style={{ backgroundColor: franchise.themeColor }}
                        >
                          {franchise.logoText}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-zinc-900">{franchise.name}</h4>
                          <span className="text-[10px] text-zinc-500 font-medium">{franchise.sector}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="text-right">
                          <span className="text-[10px] text-zinc-400 block">예상 창업비용</span>
                          <span className="text-xs font-extrabold text-zinc-900">
                            약 {franchise.cost.total.toLocaleString()}만 원
                          </span>
                        </div>
                        <ChevronRightIcon size={14} className="text-zinc-400" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-xs text-zinc-400">
                    현재 상권에 맞는 추천 브랜드가 매칭되지 않았습니다.
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-xs text-zinc-400">
            차트 로딩 중...
          </div>
        )}
      </div>

      {/* 프랜차이즈 창업비용 상세 모달 */}
      {selectedFranchise && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white max-w-md w-full rounded-2xl border border-zinc-200 shadow-2xl p-6 flex flex-col gap-5 max-h-[85vh] overflow-y-auto">
            {/* 모달 헤더 */}
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[9px] font-bold font-mono shadow-inner"
                  style={{ backgroundColor: selectedFranchise.themeColor }}
                >
                  {selectedFranchise.logoText}
                </div>
                <div>
                  <h3 className="font-extrabold text-zinc-900 text-sm">{selectedFranchise.name}</h3>
                  <span className="text-[10px] text-zinc-500">{selectedFranchise.sector}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedFranchise(null)}
                className="text-zinc-400 hover:text-zinc-700 font-bold text-lg cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            {/* 브랜드 설명 */}
            <p className="text-xs text-zinc-600 leading-relaxed bg-zinc-50 p-3 rounded-xl border border-zinc-100">
              {selectedFranchise.description}
            </p>

            {/* 창업 비용 표 */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
                <CalculatorIcon size={14} className="text-zinc-600" />
                창업비용 세부 산출서
              </span>
              <div className="border border-zinc-200 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 border-b border-zinc-200">
                      <th className="p-2.5 font-bold text-zinc-700">항목</th>
                      <th className="p-2.5 font-bold text-zinc-700 text-right">금액 (만원)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    <tr>
                      <td className="p-2.5 text-zinc-600 font-medium">가맹비 (소멸성)</td>
                      <td className="p-2.5 text-zinc-950 font-bold text-right">
                        {selectedFranchise.cost.franchiseFee.toLocaleString()}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 text-zinc-600 font-medium">교육비 (소멸성)</td>
                      <td className="p-2.5 text-zinc-950 font-bold text-right">
                        {selectedFranchise.cost.educationFee.toLocaleString()}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 text-zinc-600 font-medium">계약 이행 보증금 (반환성)</td>
                      <td className="p-2.5 text-zinc-950 font-bold text-right">
                        {selectedFranchise.cost.deposit.toLocaleString()}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 text-zinc-600 font-medium">
                        인테리어비 ({selectedFranchise.minArea} 기준)
                      </td>
                      <td className="p-2.5 text-zinc-950 font-bold text-right">
                        {selectedFranchise.cost.interiorFee.toLocaleString()}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 text-zinc-600 font-medium">기타 설비 & 장비 도입비</td>
                      <td className="p-2.5 text-zinc-950 font-bold text-right">
                        {selectedFranchise.cost.etcFee.toLocaleString()}
                      </td>
                    </tr>
                    <tr className="bg-zinc-950 text-white font-extrabold">
                      <td className="p-3 text-zinc-100">총 개설 합계 (임차료 제외)</td>
                      <td className="p-3 text-white text-right">
                        약 {selectedFranchise.cost.total.toLocaleString()}만 원
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[10px] text-zinc-400 mt-1">
                * 위 개설비는 최초 개설에 따른 표준 비용이며 상가 임차료(보증금, 권리금)는 제외되어 있습니다.
              </p>
            </div>

            {/* 재무 요약 */}
            <div className="grid grid-cols-2 gap-3 bg-zinc-50 p-4 rounded-xl border border-zinc-100 text-xs">
              <div className="flex flex-col gap-1">
                <span className="text-zinc-500 font-medium">전국 평균 월 매출</span>
                <span className="font-extrabold text-zinc-900 text-base">
                  {selectedFranchise.averageRevenue.toLocaleString()} 만원
                </span>
              </div>
              <div className="flex flex-col gap-1 border-l border-zinc-200 pl-4">
                <span className="text-zinc-500 font-medium">예상 마진율 (영업이익)</span>
                <span className="font-extrabold text-zinc-900 text-base">
                  {selectedFranchise.marginRatio}%
                </span>
              </div>
            </div>

            {/* 닫기 버튼 */}
            <button
              onClick={() => setSelectedFranchise(null)}
              className="py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer text-center"
            >
              상세 창 닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
