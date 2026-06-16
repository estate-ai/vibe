"use client";

import { useState } from "react";
import { District } from "../fixture/data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

interface DistrictDetailWidgetProps {
  district: District;
  chosenSector: string;
}

export default function DistrictDetailWidget({ district, chosenSector }: DistrictDetailWidgetProps) {
  const [activeSubTab, setActiveSubTab] = useState<"sales" | "demographics" | "franchises">("sales");

  // Format currencies
  const formatRent = (val: number) => `${val}만원`;
  const formatTicket = (val: number) => `${val.toLocaleString()}원`;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Title */}
      <div className="border-b border-zinc-950 pb-4 mb-4">
        <span className="text-[9px] font-mono bg-zinc-950 text-white px-2 py-0.5 tracking-wider inline-block mb-2">
          {district.engName.toUpperCase()} ANALYTICS
        </span>
        <h2 className="text-lg font-extrabold text-zinc-950">{district.name}</h2>
        <p className="text-xs text-zinc-500 leading-relaxed mt-1">{district.description}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="border border-zinc-950 p-3 bg-zinc-50 rounded-none">
          <span className="block text-[10px] font-mono text-zinc-400">5년 생존율</span>
          <span className="text-base font-extrabold text-zinc-950 font-mono">{district.survivalRate}%</span>
        </div>
        <div className="border border-zinc-950 p-3 bg-zinc-50 rounded-none">
          <span className="block text-[10px] font-mono text-zinc-400">평균 임대료(평당)</span>
          <span className="text-base font-extrabold text-blue-600 font-mono">{formatRent(district.avgRent)}</span>
        </div>
        <div className="border border-zinc-950 p-3 bg-zinc-50 rounded-none">
          <span className="block text-[10px] font-mono text-zinc-400">평균 결제 객단가</span>
          <span className="text-base font-extrabold text-zinc-950 font-mono">{formatTicket(district.avgTicket)}</span>
        </div>
        <div className="border border-zinc-950 p-3 bg-zinc-50 rounded-none">
          <span className="block text-[10px] font-mono text-zinc-400">경쟁 등급</span>
          <span className="text-base font-extrabold text-zinc-950 font-mono">{district.competitionScore} / 10</span>
        </div>
      </div>

      {/* Sub tabs */}
      <div className="flex border-b border-zinc-200 mb-4 bg-zinc-50">
        <button
          onClick={() => setActiveSubTab("sales")}
          className={`flex-1 py-2 text-[10px] font-mono font-bold transition-all rounded-none border-r border-zinc-200 ${
            activeSubTab === "sales"
              ? "bg-white text-zinc-950 border-b-2 border-b-blue-600"
              : "text-zinc-400 hover:text-zinc-950"
          }`}
        >
          SALES TREND
        </button>
        <button
          onClick={() => setActiveSubTab("demographics")}
          className={`flex-1 py-2 text-[10px] font-mono font-bold transition-all rounded-none border-r border-zinc-200 ${
            activeSubTab === "demographics"
              ? "bg-white text-zinc-950 border-b-2 border-b-blue-600"
              : "text-zinc-400 hover:text-zinc-950"
          }`}
        >
          DEMO & POP
        </button>
        <button
          onClick={() => setActiveSubTab("franchises")}
          className={`flex-1 py-2 text-[10px] font-mono font-bold transition-all rounded-none ${
            activeSubTab === "franchises"
              ? "bg-white text-zinc-950 border-b-2 border-b-blue-600"
              : "text-zinc-400 hover:text-zinc-950"
          }`}
        >
          FRANCHISES
        </button>
      </div>

      {/* Sub tab contents */}
      <div className="flex-1 min-h-0 overflow-y-auto mb-4">
        {activeSubTab === "sales" && (
          <div className="flex flex-col gap-4 h-full">
            <h4 className="text-xs font-mono font-bold text-zinc-400 flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              MONTHLY SALES TREND (월평균 매출 추이)
            </h4>
            <div className="h-44 w-full border border-zinc-200 p-2 bg-white">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={district.salesTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#f4f4f5" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 9, fontFamily: 'monospace' }} stroke="#71717a" />
                  <YAxis tick={{ fontSize: 9, fontFamily: 'monospace' }} stroke="#71717a" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #09090b",
                      borderRadius: "0px",
                      fontSize: "11px",
                      fontFamily: "monospace"
                    }}
                    cursor={{ fill: '#f4f4f5' }}
                  />
                  <Bar dataKey="sales" fill="#2563eb" radius={0} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-zinc-400 font-mono leading-relaxed">
              *단위: 만원. 최근 1년 카드 가맹점 결제 데이터를 시뮬레이션한 수치입니다.
            </p>
          </div>
        )}

        {activeSubTab === "demographics" && (
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono font-bold text-zinc-400 flex items-center gap-1.5">
              <Users className="h-4 w-4 text-blue-600" />
              DEMOGRAPHICS RATIO (연령 분포 및 유동성)
            </h4>

            {/* Age groups bars */}
            <div className="border border-zinc-200 p-4 bg-white flex flex-col gap-3">
              {district.demographics.map((demo) => (
                <div key={demo.ageGroup} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs font-bold text-zinc-900 font-mono">
                    <span>{demo.ageGroup}</span>
                    <span>{demo.ratio}%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-100 border border-zinc-300">
                    <div
                      className="h-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${demo.ratio}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Gender ratios */}
            <div className="border border-zinc-200 p-4 bg-white flex justify-between items-center">
              <span className="text-xs font-mono font-bold text-zinc-500">GENDER DISTRIBUTION</span>
              <div className="flex items-center gap-4 text-xs font-mono font-bold">
                <span className="text-zinc-950">남성 {district.genderRatio.male}%</span>
                <span className="text-zinc-300">|</span>
                <span className="text-blue-600">여성 {district.genderRatio.female}%</span>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === "franchises" && (
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono font-bold text-zinc-400 flex items-center gap-1.5 mb-1">
              <ShoppingBag className="h-4 w-4 text-blue-600" />
              RECOMMENDED BRAND MATCHING (매칭 프랜차이즈)
            </h4>

            {district.franchises.map((fran) => (
              <div
                key={fran.name}
                className="border border-zinc-200 p-3 bg-white flex flex-col gap-2 rounded-none hover:border-zinc-950 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="inline-block text-[9px] font-mono text-zinc-400 border border-zinc-300 px-1 py-0.2 mb-1">
                      {fran.category}
                    </span>
                    <h5 className="text-xs font-extrabold text-zinc-950">{fran.name}</h5>
                  </div>
                  <span className="text-xs font-mono font-bold text-blue-600">
                    최소 {fran.minBudget}천만원
                  </span>
                </div>
                <div className="flex gap-4 text-[10px] font-mono text-zinc-500 pt-1 border-t border-zinc-100">
                  <span>
                    가맹생존율: <strong className="text-zinc-800">{fran.survivalRate}%</strong>
                  </span>
                  <span>
                    영업이익율: <strong className="text-zinc-800">{fran.profitMargin}%</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Generate report trigger CTA */}
      <div className="border-t border-zinc-950 pt-4">
        <Link
          href={`/gemini-10/report?district=${district.id}&sector=${encodeURIComponent(chosenSector)}`}
          className="w-full flex items-center justify-center gap-2 bg-zinc-950 hover:bg-blue-600 text-white font-mono text-xs font-bold py-3.5 transition-colors border border-zinc-950 rounded-none group"
        >
          <span>GENERATE AI REPORT</span>
          <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
        </Link>
      </div>
    </div>
  );
}
