"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { District } from "../fixture/districts";
import { SavedReport } from "../fixture/reports";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import {
  TrendingUp,
  Users2,
  Award,
  FileText,
  ChevronRight,
  Loader2,
} from "lucide-react";

interface DistrictDetailWidgetProps {
  district: District;
  chosenSector: string;
}

export default function DistrictDetailWidget({
  district,
  chosenSector,
}: DistrictDetailWidgetProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "overview" | "sales" | "demographic" | "franchise"
  >("overview");
  const [isMounted, setIsMounted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Recharts hydration fix
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  const handleGenerateReport = () => {
    setIsGenerating(true);

    // Simulate AI thinking and drafting report
    setTimeout(() => {
      // Create a temporary new report in localStorage
      const newReportId = `rep-${Date.now()}`;

      const newReport: SavedReport = {
        id: newReportId,
        districtId: district.id,
        districtName: district.name,
        userType: localStorage.getItem("g9_user_tower")
          ? localStorage.getItem("g9_user_tower") === "delivery"
            ? "소자본 배달선호형"
            : localStorage.getItem("g9_user_tower") === "trendy"
              ? "MZ 타겟 트렌디형"
              : localStorage.getItem("g9_user_tower") === "stable"
                ? "안정추구 대형 매장형"
                : "오토 운영 직장인형"
          : "일반 창업 성향",
        title: `${district.name.split(" ")[0]} 상권 내 ${chosenSector} 심층 분석 및 창업 전략 리포트`,
        date: new Date().toISOString().split("T")[0],
        summary: `본 리포트는 ${district.name} 상권의 주거 및 유동 인프라를 분석한 보고서입니다. ${chosenSector} 카테고리에 한해 분석한 결과, 해당 상권의 5년 생존율은 ${district.survivalRate}%로 집계되며 평균 객단가는 ${district.avgTicket.toLocaleString()}원입니다. 이 지역은 특히 ${district.demographics[0].ageGroup}대 매출 점유율이 돋보입니다.`,
        sector: chosenSector,
        targetBudget: district.avgRent > 200 ? "2억 2천만원" : "1억 1천만원",
        chatHistory: [
          {
            role: "assistant",
            content: `안녕하세요! AI 컨설턴트입니다. ${district.name} 상권에서 ${chosenSector} 매장을 창업하기 위한 상세 분석 리포트를 준비했습니다. 아래 리포트 하단의 시뮬레이터를 통해 가상의 객단가와 테이블 회전율을 변경해가며 모의 수익성을 산출해보세요.`,
          },
        ],
      };

      // Save to localStorage
      const savedListRaw = localStorage.getItem("g9_saved_reports");
      let currentList: SavedReport[] = [];
      if (savedListRaw) {
        try {
          currentList = JSON.parse(savedListRaw);
        } catch (_e) {
          currentList = [];
        }
      }
      currentList.unshift(newReport);
      localStorage.setItem("g9_saved_reports", JSON.stringify(currentList));

      setIsGenerating(false);
      router.push(`/gemini-9/report/${newReportId}`);
    }, 1800);
  };

  const getCompetitionLevel = (score: number) => {
    if (score >= 9)
      return {
        label: "매우 치열",
        color: "text-red-600 bg-red-50 border-red-100",
      };
    if (score >= 7)
      return {
        label: "다소 치열",
        color: "text-amber-600 bg-amber-50 border-amber-100",
      };
    return {
      label: "보통",
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    };
  };

  const competition = getCompetitionLevel(district.competitionScore);

  // COLORS for Demographics Bar Chart cells
  const COLORS = ["#6366f1", "#4f46e5", "#818cf8", "#c7d2fe"];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* District Title */}
      <div className="mb-4">
        <div className="flex justify-between items-start gap-2">
          <h2 className="text-lg font-extrabold text-zinc-900 tracking-tight">
            {district.name}
          </h2>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
            {district.engName}
          </span>
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed mt-1">
          {district.description}
        </p>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-zinc-150 mb-4 text-xs font-bold gap-1 bg-zinc-50/50 p-1 rounded-xl">
        {["overview", "sales", "demographic", "franchise"].map((tab) => {
          const labels: Record<string, string> = {
            overview: "종합 분석",
            sales: "매출 동향",
            demographic: "인구 분석",
            franchise: "추천 브랜드",
          };
          return (
            <button
              key={tab}
              onClick={() =>
                setActiveTab(
                  tab as "overview" | "sales" | "demographic" | "franchise",
                )
              }
              className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                activeTab === tab
                  ? "bg-white text-indigo-600 shadow-sm border border-zinc-200"
                  : "text-zinc-500 hover:text-zinc-950"
              }`}
            >
              {labels[tab]}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto min-h-0 mb-4 pr-1">
        {activeTab === "overview" && (
          <div className="flex flex-col gap-4">
            {/* Key stats row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4 flex flex-col">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  5년 평균 생존율
                </span>
                <span className="text-xl font-extrabold text-indigo-600 mt-1">
                  {district.survivalRate}%
                </span>
                <span className="text-[9px] text-zinc-400 mt-1">
                  서울 평균: 46.5%
                </span>
              </div>
              <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4 flex flex-col">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  상권 내 경쟁 강도
                </span>
                <span
                  className={`text-sm font-bold px-2 py-0.5 rounded-md border w-fit mt-1.5 ${competition.color}`}
                >
                  {competition.label} ({district.competitionScore}/10)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4 flex flex-col">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  평균 평당 임대료
                </span>
                <span className="text-base font-extrabold text-zinc-800 mt-1">
                  {district.avgRent} 만원
                </span>
                <span className="text-[9px] text-zinc-400 mt-1">
                  3.3㎡ (1평) 기준 월세
                </span>
              </div>
              <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4 flex flex-col">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  상권 평균 결제 객단가
                </span>
                <span className="text-base font-extrabold text-zinc-800 mt-1">
                  {district.avgTicket.toLocaleString()} 원
                </span>
                <span className="text-[9px] text-zinc-400 mt-1">
                  1회 결제 시 소비금액
                </span>
              </div>
            </div>

            {/* Recommendations categories */}
            <div className="border border-zinc-150 rounded-2xl p-4 bg-indigo-50/20">
              <h4 className="text-xs font-bold text-indigo-950 flex items-center gap-1.5 mb-2.5">
                <Award className="h-4 w-4 text-indigo-600" />이 상권의 추천 창업
                카테고리
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {district.recommendedCategories.map((cat, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold bg-white border border-indigo-100 text-indigo-600 px-2.5 py-1 rounded-lg"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-zinc-500 mt-2 leading-relaxed">
                해당 상권의 유동인구 시간대 분포와 타 지역 대비 높은 매출
                점유율을 기록한 카테고리 매칭입니다.
              </p>
            </div>
          </div>
        )}

        {activeTab === "sales" && (
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold text-zinc-700 flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-indigo-600" />
              최근 12개월 평균 매출 추이 (만원)
            </h4>

            <div className="h-52 w-full border border-zinc-150 rounded-2xl p-3 bg-zinc-50/50">
              {isMounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={district.salesTrend}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 9, fontWeight: 600, fill: "#71717a" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 9, fontWeight: 600, fill: "#71717a" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        borderRadius: "12px",
                        border: "1px solid #e4e4e7",
                        fontSize: "11px",
                        fontWeight: "bold",
                      }}
                      labelStyle={{ color: "#18181b" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      name="매출액"
                      stroke="#4f46e5"
                      strokeWidth={2.5}
                      dot={{ r: 3, strokeWidth: 1.5, fill: "#ffffff" }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-zinc-400">
                  차트 준비 중...
                </div>
              )}
            </div>
            <p className="text-[10px] text-zinc-400 leading-relaxed">
              * 상권 내 전체 동일 업종의 신용카드 결제 및 매출 전표 기반 월 평균
              매출액 정보입니다. (연말 및 가정의달 시즌 결제 집중 현상 확인
              가능)
            </p>
          </div>
        )}

        {activeTab === "demographic" && (
          <div className="flex flex-col gap-5">
            {/* Age groups */}
            <div>
              <h4 className="text-xs font-bold text-zinc-700 flex items-center gap-1.5 mb-2.5">
                <Users2 className="h-4 w-4 text-indigo-600" />
                소비자 연령별 인구 분포 (%)
              </h4>
              <div className="h-40 w-full border border-zinc-150 rounded-2xl p-3 bg-zinc-50/50">
                {isMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={district.demographics}
                      layout="vertical"
                      margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
                    >
                      <XAxis type="number" hide />
                      <YAxis
                        dataKey="ageGroup"
                        type="category"
                        tick={{ fontSize: 9, fontWeight: 600, fill: "#71717a" }}
                        axisLine={false}
                        tickLine={false}
                        width={65}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          borderRadius: "12px",
                          border: "1px solid #e4e4e7",
                          fontSize: "11px",
                          fontWeight: "bold",
                        }}
                      />
                      <Bar
                        dataKey="ratio"
                        name="비율"
                        radius={[0, 4, 4, 0]}
                        barSize={12}
                      >
                        {district.demographics.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-zinc-400">
                    차트 준비 중...
                  </div>
                )}
              </div>
            </div>

            {/* Time of day population */}
            <div>
              <h4 className="text-xs font-bold text-zinc-700 flex items-center gap-1.5 mb-2.5">
                <TrendingUp className="h-4 w-4 text-indigo-600" />
                시간대별 평균 유동인구 지수
              </h4>
              <div className="h-40 w-full border border-zinc-150 rounded-2xl p-3 bg-zinc-50/50">
                {isMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={district.floatingPopulation}
                      margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                    >
                      <XAxis
                        dataKey="time"
                        tick={{ fontSize: 8, fontWeight: 600, fill: "#71717a" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 9, fontWeight: 600, fill: "#71717a" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          borderRadius: "12px",
                          border: "1px solid #e4e4e7",
                          fontSize: "10px",
                          fontWeight: "bold",
                        }}
                      />
                      <Bar
                        dataKey="population"
                        name="유동인구"
                        fill="#818cf8"
                        radius={[4, 4, 0, 0]}
                        barSize={18}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-zinc-400">
                    차트 준비 중...
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "franchise" && (
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-zinc-700 mb-1">
              상권 매칭 추천 프랜차이즈 브랜드
            </h4>
            {district.franchises.map((fran, idx) => {
              const matchesSector = fran.category === chosenSector;
              return (
                <div
                  key={idx}
                  className={`p-4 border rounded-2xl transition-all ${
                    matchesSector
                      ? "border-indigo-200 bg-indigo-50/20 shadow-sm"
                      : "border-zinc-200 bg-white"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-zinc-900 text-sm">
                          {fran.name}
                        </span>
                        {matchesSector && (
                          <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.2 rounded-md">
                            추천 업종 매칭
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-zinc-400 font-semibold">
                        {fran.category}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 font-bold">
                        최소 창업 자금
                      </span>
                      <p className="text-xs font-extrabold text-zinc-800">
                        {fran.minBudget}천만원~
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-zinc-100 text-[10px] font-bold text-zinc-500">
                    <div className="flex items-center gap-1">
                      <span>가맹 생존율</span>
                      <strong className="text-emerald-600">
                        {fran.survivalRate}%
                      </strong>
                    </div>
                    <div className="flex items-center gap-1 justify-end">
                      <span>예상 마진율</span>
                      <strong className="text-indigo-600">
                        {fran.profitMargin}%
                      </strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Action footer */}
      <div className="pt-4 border-t border-zinc-150 shrink-0">
        <button
          onClick={handleGenerateReport}
          disabled={isGenerating}
          className="w-full flex h-11 items-center justify-center gap-2 rounded-2xl bg-indigo-600 text-xs font-extrabold text-white shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-85 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-white" />
              AI 상권 분석 리포트 설계 중...
            </>
          ) : (
            <>
              <FileText className="h-4 w-4 text-white" />
              {district.name.split(" ")[0]} AI 심층 리포트 생성하기
              <ChevronRight className="h-4.5 w-4.5 text-white/80" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
