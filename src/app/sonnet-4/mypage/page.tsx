"use client";

import { useState } from "react";
import Link from "next/link";
import { myReports, calendarEvents, preparationChecklist } from "../_components/fixture/data";
import { districts } from "../_components/fixture/data";

export default function MyPage() {
  const [activeTab, setActiveTab] = useState<"reports" | "calendar" | "prep" | "loan">(
    "reports"
  );
  const [checklist, setChecklist] = useState(preparationChecklist);

  const toggleCheck = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const doneCount = checklist.filter((c) => c.done).length;
  const progress = Math.round((doneCount / checklist.length) * 100);

  const categories = [...new Set(checklist.map((c) => c.category))];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile header */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
            🧭
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900">창업 준비생</h1>
                <p className="text-sm text-gray-500 mt-0.5">소자본 배달선호 창업가</p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {["가성비", "배달중심", "저비용창업"].map((kw) => (
                    <span
                      key={kw}
                      className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-100 font-medium"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/sonnet-4/onboarding"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium border border-blue-200 hover:border-blue-300 px-3 py-1.5 rounded-lg transition-colors"
              >
                성향 재분석
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {[
            { key: "reports", label: "📁 내 리포트" },
            { key: "calendar", label: "📅 창업 캘린더" },
            { key: "prep", label: "✅ 준비 체크리스트" },
            { key: "loan", label: "🏦 대출 정보" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex-shrink-0 px-5 py-3.5 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab.key
                  ? "border-blue-600 text-blue-700 bg-blue-50/50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Reports tab */}
          {activeTab === "reports" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-900">생성된 리포트</h2>
                <Link
                  href="/sonnet-4/map"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  + 새 리포트 생성
                </Link>
              </div>
              {myReports.map((report) => {
                const district = districts.find((d) => d.id === report.districtId);
                return (
                  <div
                    key={report.id}
                    className="border border-gray-100 rounded-xl p-4 hover:border-blue-200 hover:bg-blue-50/30 transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          📄
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-gray-900 text-sm">
                              {report.districtName}
                            </p>
                            <span
                              className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                report.status === "완료"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-yellow-50 text-yellow-700"
                              }`}
                            >
                              {report.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">{report.summary}</p>
                          <p className="text-xs text-gray-400 mt-1">{report.createdAt}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        {report.status === "완료" && (
                          <Link
                            href={`/sonnet-4/report/${report.districtId}`}
                            className="text-xs text-blue-600 hover:text-blue-700 font-medium border border-blue-200 px-2.5 py-1 rounded-lg hover:border-blue-300 transition-colors"
                          >
                            열기
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              {myReports.length === 0 && (
                <div className="text-center py-10 text-gray-400">
                  <p className="text-3xl mb-2">📭</p>
                  <p className="text-sm">아직 생성된 리포트가 없습니다</p>
                  <Link
                    href="/sonnet-4/map"
                    className="mt-3 inline-block text-sm text-blue-600 hover:underline"
                  >
                    지도에서 상권 탐색하기
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Calendar tab */}
          {activeTab === "calendar" && (
            <div className="space-y-4" id="calendar">
              <h2 className="font-semibold text-gray-900">창업 캘린더</h2>
              <div className="space-y-2">
                {calendarEvents.map((event, idx) => {
                  const typeConfig = {
                    deadline: {
                      icon: "🔴",
                      bg: "bg-red-50",
                      border: "border-red-100",
                      text: "text-red-700",
                    },
                    personal: {
                      icon: "🔵",
                      bg: "bg-blue-50",
                      border: "border-blue-100",
                      text: "text-blue-700",
                    },
                    education: {
                      icon: "📚",
                      bg: "bg-purple-50",
                      border: "border-purple-100",
                      text: "text-purple-700",
                    },
                    milestone: {
                      icon: "🎯",
                      bg: "bg-emerald-50",
                      border: "border-emerald-100",
                      text: "text-emerald-700",
                    },
                  }[event.type] || {
                    icon: "📌",
                    bg: "bg-gray-50",
                    border: "border-gray-100",
                    text: "text-gray-700",
                  };

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-4 p-4 rounded-xl border ${typeConfig.bg} ${typeConfig.border}`}
                    >
                      <div className="text-xl flex-shrink-0">{typeConfig.icon}</div>
                      <div className="flex-1">
                        <p className={`font-medium text-sm ${typeConfig.text}`}>
                          {event.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{event.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-blue-300 hover:text-blue-600 transition-colors">
                + 일정 추가
              </button>
            </div>
          )}

          {/* Prep checklist tab */}
          {activeTab === "prep" && (
            <div id="prep">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">창업 준비 체크리스트</h2>
                <span className="text-sm text-gray-500">
                  {doneCount}/{checklist.length} 완료
                </span>
              </div>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-gray-600">전체 진행률</span>
                  <span className="font-semibold text-blue-700">{progress}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Items by category */}
              {categories.map((cat) => (
                <div key={cat} className="mb-5">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    {cat}
                  </h3>
                  <div className="space-y-2">
                    {checklist
                      .filter((c) => c.category === cat)
                      .map((item) => (
                        <label
                          key={item.id}
                          className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            item.done
                              ? "bg-emerald-50 border-emerald-100"
                              : "bg-white border-gray-100 hover:border-gray-200"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => toggleCheck(item.id)}
                            className="w-4 h-4 rounded text-blue-600 border-gray-300 cursor-pointer"
                          />
                          <span
                            className={`text-sm font-medium ${
                              item.done ? "line-through text-gray-400" : "text-gray-800"
                            }`}
                          >
                            {item.item}
                          </span>
                        </label>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Loan tab */}
          {activeTab === "loan" && (
            <div className="space-y-4">
              <h2 className="font-semibold text-gray-900">소상공인 정책금융 안내</h2>
              <p className="text-sm text-gray-500">
                창업 초기 자금을 정책금융으로 조달하면 이자 부담을 크게 줄일 수 있습니다.
              </p>
              {[
                {
                  name: "소진공 창업자금",
                  org: "소상공인진흥공단",
                  rate: "연 2.0~3.5%",
                  limit: "최대 7,000만원",
                  condition: "사업자 등록 후 3년 미만",
                  color: "blue",
                },
                {
                  name: "IBK 소상공인특별대출",
                  org: "IBK기업은행",
                  rate: "연 3.0~4.5%",
                  limit: "최대 1억원",
                  condition: "신용등급 6등급 이상",
                  color: "green",
                },
                {
                  name: "신보 창업보증",
                  org: "신용보증기금",
                  rate: "보증료 연 0.5~1.5%",
                  limit: "최대 5억원",
                  condition: "신용·기술력 평가 통과 필요",
                  color: "purple",
                },
                {
                  name: "청년창업특별보증",
                  org: "기술보증기금",
                  rate: "보증료 연 0.3%",
                  limit: "최대 1억원",
                  condition: "39세 이하 청년 창업자",
                  color: "orange",
                },
              ].map((loan) => {
                const colorMap = {
                  blue: "border-blue-100 bg-blue-50",
                  green: "border-emerald-100 bg-emerald-50",
                  purple: "border-purple-100 bg-purple-50",
                  orange: "border-orange-100 bg-orange-50",
                };
                const textMap = {
                  blue: "text-blue-700",
                  green: "text-emerald-700",
                  purple: "text-purple-700",
                  orange: "text-orange-700",
                };
                return (
                  <div
                    key={loan.name}
                    className={`border rounded-xl p-5 ${colorMap[loan.color as keyof typeof colorMap]}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p
                          className={`font-bold ${textMap[loan.color as keyof typeof textMap]}`}
                        >
                          {loan.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{loan.org}</p>
                      </div>
                      <span
                        className={`text-sm font-bold ${textMap[loan.color as keyof typeof textMap]}`}
                      >
                        {loan.limit}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white rounded-lg p-2.5">
                        <p className="text-xs text-gray-400">금리</p>
                        <p className="text-sm font-semibold text-gray-800">{loan.rate}</p>
                      </div>
                      <div className="bg-white rounded-lg p-2.5">
                        <p className="text-xs text-gray-400">조건</p>
                        <p className="text-sm font-medium text-gray-700">{loan.condition}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
