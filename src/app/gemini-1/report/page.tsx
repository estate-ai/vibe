"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DISTRICTS, FRANCHISES, District } from "../_components/fixture/data";
import { LineChart, RadarChart } from "../_components/ui/charts";

function ReportPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const districtId = searchParams.get("district");
  const initialDistrict =
    (districtId && DISTRICTS.find((d) => d.id === districtId)) || DISTRICTS[0];
  
  // Select initial district based on URL
  const [district] = useState<District>(initialDistrict);
  
  // State for AI customization of the report
  const [focusArea, setFocusArea] = useState<"standard" | "survival" | "sales" | "swot">("standard");
  const [isGenerating, setIsGenerating] = useState(false);
  const [customNotes, setCustomNotes] = useState("");
  const [chatInput, setChatInput] = useState("");
  
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "ai"; text: string }[]>([
    {
      sender: "ai",
      text: `안녕하세요! 현재 선택하신 [${initialDistrict.name}] 상권에 대한 기본 분석 보고서 초안이 우측에 생성되었습니다. \n\n"생존율 심층 분석 추가", "주말 매출 분석 강화", "SWOT 분석 내용 추가" 등의 명령을 통해 보고서 내용을 동적으로 맞춤 구성하실 수 있습니다.`
    }
  ]);

  // Simulate AI document modification
  const handleSendChat = (e?: React.FormEvent, presetCommand?: string) => {
    if (e) e.preventDefault();
    const cmd = presetCommand || chatInput;
    if (!cmd.trim()) return;

    setChatMessages(prev => [...prev, { sender: "user", text: cmd }]);
    setChatInput("");
    setIsGenerating(true);

    setTimeout(() => {
      let response = "";
      if (cmd.includes("생존율") || cmd.includes("survival")) {
        setFocusArea("survival");
        response = `[${district.name}] 상권의 2년차 업종별 생존율 정밀 지표를 추가하고 리포트 분석에 반영했습니다. 업종 분포 밀도와 비교해 안전 마진을 판단하는 섹션을 강화했습니다.`;
      } else if (cmd.includes("매출") || cmd.includes("sales")) {
        setFocusArea("sales");
        response = `[${district.name}] 상권의 매출액 추이 지표 분석을 강화했습니다. 특히 주중/주말 매출 비율 및 단가 기여 요인 상세 내용을 요약표 하단에 연동했습니다.`;
      } else if (cmd.includes("SWOT") || cmd.includes("분석") || cmd.includes("swot")) {
        setFocusArea("swot");
        response = `상권의 내부 역량과 외부 요인을 조합한 SWOT(강점/약점/기회/위협) 프레임워크 매트릭스를 정밀 분석 보고서에 추가 통합했습니다.`;
      } else {
        response = `요청하신 사항 "${cmd}"을(를) 반영하여 보고서 서술을 최적화하고 있습니다. 세부 항목에 대해 궁금하신 점이 있으시면 언제든지 편하게 조언을 구하세요.`;
      }

      setChatMessages(prev => [...prev, { sender: "ai", text: response }]);
      setIsGenerating(false);
    }, 600);
  };

  // Save report to localStorage
  const handleSaveReport = () => {
    const savedReports = JSON.parse(localStorage.getItem("saved_ai_reports") || "[]");
    const newReport = {
      id: `rep_${Date.now()}`,
      districtId: district.id,
      districtName: district.name,
      focusArea,
      customNotes,
      createdAt: new Date().toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };
    localStorage.setItem("saved_ai_reports", JSON.stringify([newReport, ...savedReports]));
    alert(`${district.name} 상권 분석 AI 리포트가 성공적으로 저장되었습니다. 마이페이지에서 다시 열어볼 수 있습니다.`);
    router.push("/gemini-1/mypage");
  };

  // SWOT descriptions dynamic base on district and focusArea
  const getSWOT = () => {
    if (district.id === "d1") {
      return {
        S: "풍부한 유동인구 및 높은 평균 테이블 단가. 안정적인 주중 오피스 직장인 수요.",
        W: "동종 업계 밀집도 극도로 높음. 주말 공동화 현상에 따른 주말 매출 공백.",
        O: "직장인 간편 결제 및 단체 모임 회식 부문 타겟 브랜드 입점 기회.",
        T: "상가 임대료 지속 상승세 및 인건비 가중 리스크."
      };
    } else if (district.id === "d2") {
      return {
        S: "20대 젊은 고객층의 공간/디자인 소비 경험에 대한 강력한 구매 충성도.",
        W: "SNS 트렌드 교체 주기가 빨라 지속적인 매장 컨셉 리브랜딩 요구.",
        O: "콜라보 팝업 마케팅 및 한정판 굿즈 마케팅을 통한 외곽지 유입 가능성.",
        T: "젠트리피케이션 장벽 및 주거/준공업 혼합에 따른 민원 발생 가능성."
      };
    } else {
      return {
        S: "주거 배후 상권 특유의 탄탄하고 유연한 주 7일 고정 수요 기반.",
        W: "고단가 프리미엄 메뉴의 한계. 평균 매출의 드라마틱한 급상승 기대 어려움.",
        O: "인근 교육 시설 연계 분식 가맹점 혹은 가성비 높은 가족 외식 배달 세트.",
        T: "가구수 정체에 따른 신규 고객 확보 둔화 및 인근 신축 단지 신규 상가로의 분산."
      };
    }
  };

  const swot = getSWOT();

  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden h-[calc(100vh-4rem)]">
      
      {/* LEFT: AI Chat Agent refiner */}
      <div className="w-full lg:w-[400px] border-r border-zinc-150 bg-zinc-50 flex flex-col h-1/2 lg:h-full">
        <div className="p-4 border-b border-zinc-150 bg-white">
          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">AI REPORT BUILDER</span>
          <h2 className="text-sm font-bold text-zinc-800 mt-1">리포트 다듬기 에이전트</h2>
          <p className="text-[11px] text-zinc-400 mt-0.5">대화를 통해 보고서에 담을 지표와 서술을 자유롭게 조정하세요.</p>
        </div>

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs leading-relaxed">
          {chatMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`p-3.5 rounded-xl max-w-[90%] shadow-xs ${
                msg.sender === "user" ? "bg-blue-600 text-white rounded-tr-none" : "bg-white border border-zinc-100 text-zinc-800 rounded-tl-none whitespace-pre-line"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isGenerating && (
            <div className="flex justify-start">
              <div className="bg-white border border-zinc-100 p-3 rounded-xl rounded-tl-none flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-150"></div>
                <span className="text-[10px] text-zinc-400">보고서 실시간 반영 중...</span>
              </div>
            </div>
          )}
        </div>

        {/* Canned Commands */}
        <div className="p-3 bg-white border-t border-zinc-100 space-y-2">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-1">추천 보고서 커스텀</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => handleSendChat(undefined, "업종별 생존율 심층 분석 추가")}
              className="text-[10px] font-semibold border border-zinc-200 text-zinc-600 hover:border-blue-500 hover:text-blue-600 px-2 py-1.5 rounded-lg bg-zinc-50 transition-colors"
            >
              📈 생존율 강화
            </button>
            <button
              onClick={() => handleSendChat(undefined, "매출 추이 분석 고도화")}
              className="text-[10px] font-semibold border border-zinc-200 text-zinc-600 hover:border-blue-500 hover:text-blue-600 px-2 py-1.5 rounded-lg bg-zinc-50 transition-colors"
            >
              💰 매출 지표 강화
            </button>
            <button
              onClick={() => handleSendChat(undefined, "SWOT 프레임워크 리포트 연동")}
              className="text-[10px] font-semibold border border-zinc-200 text-zinc-600 hover:border-blue-500 hover:text-blue-600 px-2 py-1.5 rounded-lg bg-zinc-50 transition-colors"
            >
              🔮 SWOT 분석 추가
            </button>
          </div>
        </div>

        {/* Input box */}
        <form onSubmit={handleSendChat} className="p-3 bg-white border-t border-zinc-150 flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="예: 성수동 대신 상계동으로 대상 변경해줘"
            className="flex-1 text-xs border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-blue-500"
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 rounded-xl transition-colors">
            반영
          </button>
        </form>
      </div>

      {/* RIGHT: Document view */}
      <div className="flex-1 bg-zinc-100/30 overflow-y-auto p-4 sm:p-8 flex justify-center h-1/2 lg:h-full">
        <div className="w-full max-w-3xl bg-white border border-zinc-150 rounded-2xl shadow-sm p-6 sm:p-10 flex flex-col justify-between relative overflow-visible">
          
          {/* Save Action Floating Button */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 flex gap-2">
            <button
              onClick={handleSaveReport}
              className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              내 보관함에 리포트 저장 💾
            </button>
          </div>

          {/* Document Header */}
          <div className="border-b border-zinc-200 pb-6 mb-6">
            <span className="text-[10px] font-bold text-blue-600 border border-blue-200 px-2 py-0.5 rounded-md uppercase tracking-wider">
              AI Generated Feasibility Study
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-zinc-950 mt-3">
              [{district.name}] 상권 창업 타당성 AI 정밀 종합 보고서
            </h1>
            <p className="text-xs text-zinc-400 mt-2">
              대상 지역: {district.city} {district.district} {district.name} | 분석 모드: {
                focusArea === "standard" ? "기본 분석" :
                focusArea === "survival" ? "생존 안전도 특화" :
                focusArea === "sales" ? "매출 성장력 특화" : "SWOT 전략 특화"
              }
            </p>
          </div>

          {/* Document Content Sections */}
          <div className="space-y-6 flex-1">
            
            {/* Section 1: Executive Summary */}
            <div className="space-y-2 text-xs text-zinc-600 leading-relaxed">
              <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-blue-600 rounded"></span>
                1. 상권 개요 및 총평
              </h3>
              <p>
                본 리포트는 {district.city} {district.district} {district.name}의 공공 경제 지표 및 신용카드 가맹점 매출 시세를 토대로 작성되었습니다.
                해당 지역은 주로 <strong>{district.mainClientAge}</strong> 연령층의 집객율이 강력하며, 평균 임대 단가는 평당 <strong>{district.avgRent}만 원</strong> 선으로 입지 등급상 {
                  district.rentLevel === "High" ? "고임대료 오피스/핫플레이스 복합 구역" : "실속형 주거밀착 및 상근 활성화 구역"
                }에 속합니다.
              </p>
              <p>{district.description}</p>
            </div>

            {/* Section 2: Charts Embed */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-blue-600 rounded"></span>
                2. 주요 상권 시각 지표
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <LineChart
                  data={district.salesTrend.map(s => ({ label: s.month, value: s.sales }))}
                  title={`${district.name} 월평균 매출 변동 추이`}
                />
                <RadarChart
                  data={district.sectorSurvivals.map(s => ({ subject: s.sector, value: s.rate }))}
                  title="업종별 생존 지표 레이더"
                />
              </div>
            </div>

            {/* Dynamic sections based on FocusArea */}
            {focusArea === "survival" && (
              <div className="bg-blue-50/30 border border-blue-100 rounded-xl p-4 space-y-2 text-xs">
                <h4 className="font-bold text-blue-800">📊 AI 생존 지표 밀착 분석</h4>
                <p className="text-zinc-600 leading-relaxed">
                  현재 해당 구역 내 업종 중 2년차 생존율이 가장 유력한 분야는 <strong>
                    {district.sectorSurvivals.sort((a, b) => b.rate - a.rate)[0]?.sector}
                  </strong>(생존율 {district.sectorSurvivals.sort((a, b) => b.rate - a.rate)[0]?.rate}%)로 집계됩니다.
                  임대 비용 장벽과 신규 경쟁점 진입 밀도가 높으므로, 동종 업종 경쟁 밀도가 &apos;High&apos; 인 업종은 창업 시 보증금/권리금 회수 회전율을 엄밀히 고려해야 합니다.
                </p>
              </div>
            )}

            {focusArea === "sales" && (
              <div className="bg-emerald-50/30 border border-emerald-100 rounded-xl p-4 space-y-2 text-xs">
                <h4 className="font-bold text-emerald-800">💰 AI 매출 변동성 분석</h4>
                <p className="text-zinc-600 leading-relaxed">
                  최근 6개월간 해당 상권의 평균 상업 월 매출은 1월 {district.salesTrend[0]?.sales}만 원 선에서 6월 {district.salesTrend[5]?.sales}만 원 선으로 지속 상승세입니다.
                  연령대 집객률이 {district.mainClientAge}에 몰려있어 모바일 예약 및 픽업 편의성이 전체 단가 성장에 크게 작용합니다.
                </p>
              </div>
            )}

            {/* SWOT Matrix Section */}
            {(focusArea === "swot" || focusArea === "standard") && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-3.5 bg-blue-600 rounded"></span>
                  3. 입지 타당성 SWOT 매트릭스
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="border border-green-100 bg-green-50/20 p-3 rounded-lg">
                    <span className="font-bold text-green-700 block mb-1">Strength (강점)</span>
                    <p className="text-zinc-600 leading-relaxed">{swot.S}</p>
                  </div>
                  <div className="border border-red-100 bg-red-50/20 p-3 rounded-lg">
                    <span className="font-bold text-red-700 block mb-1">Weakness (약점)</span>
                    <p className="text-zinc-600 leading-relaxed">{swot.W}</p>
                  </div>
                  <div className="border border-blue-100 bg-blue-50/20 p-3 rounded-lg">
                    <span className="font-bold text-blue-700 block mb-1">Opportunity (기회)</span>
                    <p className="text-zinc-600 leading-relaxed">{swot.O}</p>
                  </div>
                  <div className="border border-yellow-100 bg-yellow-50/20 p-3 rounded-lg">
                    <span className="font-bold text-yellow-700 block mb-1">Threat (위협)</span>
                    <p className="text-zinc-600 leading-relaxed">{swot.T}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Section 4: Final Recommendation */}
            <div className="space-y-2 text-xs text-zinc-600 leading-relaxed">
              <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-blue-600 rounded"></span>
                4. 최종 매칭 프랜차이즈 추천안
              </h3>
              <p>
                상기 분석 요건 및 SWOT 매트릭스를 대입한 결과, 예비 창업주님의 안정적인 가동 조건에 가장 어울리는 브랜드 모델은 다음과 같이 판정되었습니다.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-2">
                {district.franchiseRecommendations.map(fid => {
                  const f = FRANCHISES.find(item => item.id === fid);
                  if (!f) return null;
                  return (
                    <div key={f.id} className="border border-zinc-100 p-3 rounded-xl flex items-center gap-3">
                      <span className="text-2xl">{f.logo}</span>
                      <div>
                        <p className="font-bold text-zinc-800 text-xs">{f.name}</p>
                        <p className="text-[10px] text-zinc-400 mt-0.5">최저 자본: {f.minCapital}만원 | 가맹 기간: {f.contractPeriod}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* User Custom Notes */}
            <div className="space-y-2 pt-4 border-t border-zinc-100">
              <label className="text-xs font-bold text-zinc-600 block">창업주 개인 메모 및 보완점 기록</label>
              <textarea
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="여기에 상권을 실사 방문하고 느낀 점이나 보증금 협의 내용 등을 자유롭게 메모해 두세요."
                className="w-full text-xs p-3 border border-zinc-200 rounded-xl outline-none focus:border-blue-500 h-20 resize-none font-medium bg-zinc-50/50"
              />
            </div>

          </div>

          {/* Document Footer */}
          <div className="border-t border-zinc-200 pt-4 mt-8 flex justify-between items-center text-[10px] text-zinc-400 font-semibold">
            <span>VIBE AI Intelligence System v1.2</span>
            <span>본 문서는 사용자 선택 조건에 근거한 검토용 시뮬레이션입니다.</span>
          </div>

        </div>
      </div>

    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-sm text-zinc-500">리포트 에이전트를 불러오는 중...</div>}>
      <ReportPageContent />
    </Suspense>
  );
}
