"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  
  Send,
  
  Share2,
  Printer,
  Sparkles,
  ArrowLeft,
  CheckCircle,
  FileSpreadsheet,
  
  Save
} from "lucide-react";

import { Button } from "../_components/ui/button";
import { mockDistricts, mockFranchises } from "../_components/fixture/reports";

export default function ReportPage() {
  return (
    <React.Suspense fallback={<div className="space-y-6" />}>
      <ReportPageContent />
    </React.Suspense>
  );
}

function ReportPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const districtId = searchParams?.get("district") || "gangnam";
  const franchiseId = searchParams?.get("franchise") || "mega-coffee";

  const district = mockDistricts.find((d) => d.id === districtId) || mockDistricts[0];
  const franchise = mockFranchises.find((f) => f.id === franchiseId) || mockFranchises[0];

  const [chatInput, setChatInput] = React.useState("");
  const [isSaved, setIsSaved] = React.useState(false);
  const [reportTitle, setReportTitle] = React.useState(
    `[창업 리포트] ${district.name} 상권 기반 ${franchise.name} 성공 전략`
  );

  const [swot, setSwot] = React.useState({
    strength: "압도적인 직장인 및 유동 인구 밀집도로 고정 테이크아웃 매출이 확실함.",
    weakness: "주말 점심/저녁 공동화 현상 및 높은 평당 임대 비용 부담.",
    opportunity: "모바일 예약 테이크아웃 및 직장인 단체 회식/케이터링 오더 연계 가능.",
    threat: "이미 형성된 동일 업종 경쟁사 밀도와 저가 프랜차이즈 브랜드들의 지속적 진입."
  });

  const [chatMessages, setChatMessages] = React.useState([
    {
      sender: "ai",
      text: `안녕하세요! '${district.name}' 상권 및 '${franchise.name}' 조건에 맞춘 분석 리포트가 생성되었습니다. 오른쪽 리포트를 보시고 보완하거나 추가하고 싶으신 내용이 있다면 여기에 입력해 주세요 (예: 'SWOT 약점 보완책 추가해줘', '목표 매출 상향조정').`
    }
  ]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput;
    setChatMessages((prev) => [...prev, { sender: "user", text: msg }]);
    setChatInput("");

    setTimeout(() => {
      let aiReply = "";
      if (msg.includes("약점") || msg.includes("보완")) {
        setSwot((prev) => ({
          ...prev,
          weakness: "주말 공동화 현상이 있으나 배달 권역 확대(2km 이내 거주 단지 타겟) 및 단체 간식 주문을 연동하여 주말 매출을 보정함."
        }));
        aiReply = "SWOT 분석의 약점 부분을 주말 공동화 대응 오더 확보 전략으로 수정 및 보완하였습니다. 오른쪽 리포트가 실시간 업데이트되었습니다.";
      } else if (msg.includes("제목") || msg.includes("수정")) {
        setReportTitle(`[상세 리포트] ${district.name} - ${franchise.name} 프리미엄 창업 분석`);
        aiReply = "리포트의 공식 제목을 프리미엄 분석 사양으로 업데이트했습니다.";
      } else {
        aiReply = "지시 사항을 바탕으로 리포트 내역을 반영하였습니다. 리포트를 개인 드라이브에 저장하시려면 오른쪽 상단의 '내 보관함에 저장' 버튼을 눌러주세요.";
      }
      setChatMessages((prev) => [...prev, { sender: "ai", text: aiReply }]);
    }, 1000);
  };

  const handleSaveReport = () => {
    setIsSaved(true);
    // Simulating writing to local storage so MyPage can show it
    const newReport = {
      id: `rep-${Date.now()}`,
      title: reportTitle,
      district: district.name,
      franchise: franchise.name,
      date: new Date().toLocaleDateString("ko-KR"),
    };
    const saved = JSON.parse(localStorage.getItem("g8_saved_reports") || "[]");
    saved.push(newReport);
    localStorage.setItem("g8_saved_reports", JSON.stringify(saved));

    setTimeout(() => {
      setIsSaved(false);
      alert("리포트가 성공적으로 '마이 오피스' 보관함에 저장되었습니다!");
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-150 dark:border-zinc-800 pb-4">
        <div className="flex items-center gap-2">
          <Link href="/gemini-8/map">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              AI 협업 리포트 스튜디오
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              AI 에이전트와 실시간 대화를 통해 기획서를 보완하고 최종 리포트를 완성하십시오.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSaveReport} className="text-xs font-bold flex items-center gap-1">
            <Save className="h-3.5 w-3.5" />
            내 보관함에 저장
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()} className="text-xs font-bold flex items-center gap-1">
            <Printer className="h-3.5 w-3.5" />
            인쇄/PDF
          </Button>
        </div>
      </div>

      {/* Main Grid: Chat vs Document */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Agent Chat Helper (4 cols) */}
        <div className="lg:col-span-4 flex flex-col h-[600px] bg-slate-50 rounded-2xl border border-zinc-150 p-5 dark:bg-zinc-900 dark:border-zinc-800 justify-between">
          <div className="flex items-center gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-3 mb-4">
            <Sparkles className="h-4 w-4 text-zinc-800 dark:text-zinc-200" />
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">리포트 보정 에이전트</span>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 space-y-4 overflow-y-auto pr-1 text-xs mb-4">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                  msg.sender === "ai"
                    ? "bg-white border border-zinc-200 text-zinc-800 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300"
                    : "bg-zinc-900 text-white self-end ml-auto dark:bg-zinc-50 dark:text-zinc-950"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Quick instructions */}
          <div className="flex flex-wrap gap-1.5 pb-3 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-[10px]">
            {["약점 보완책 추가", "제목 프리미엄으로 변경", "경쟁 밀도 분석 추가"].map((cmd) => (
              <button
                key={cmd}
                onClick={() => setChatInput(cmd)}
                className="px-2 py-1 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-100 cursor-pointer dark:bg-zinc-950 dark:border-zinc-800 dark:hover:bg-zinc-850"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="flex gap-2">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="리포트 내용 수정 지시하기..."
              className="flex-1 text-xs p-2.5 rounded-lg border border-zinc-200 bg-white focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-950"
            />
            <Button size="icon" onClick={handleSendMessage} className="h-9 w-9 shrink-0">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Right Side: Structured Report Document (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-zinc-150 rounded-2xl p-8 shadow-xs dark:bg-zinc-950 dark:border-zinc-800 h-[600px] overflow-y-auto">
          {/* Document Content */}
          <article className="space-y-6 text-sm text-zinc-800 dark:text-zinc-300 leading-relaxed font-sans">
            {/* Header / Title block */}
            <div className="text-center space-y-2 pb-6 border-b border-zinc-100 dark:border-zinc-800">
              <span className="text-[10px] tracking-widest uppercase font-black text-zinc-400">AI Commercial Analysis Report</span>
              <h2 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                {reportTitle}
              </h2>
              <div className="flex justify-center items-center gap-4 text-xs text-zinc-400 mt-4">
                <span>대상 상권: <strong>{district.name}</strong></span>
                <span>매칭 브랜드: <strong>{franchise.name}</strong></span>
                <span>일자: <strong>{new Date().toLocaleDateString("ko-KR")}</strong></span>
              </div>
            </div>

            {/* Section 1: Executive Summary */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 border-l-2 border-zinc-900 pl-2 dark:border-zinc-100">
                1. 개요 및 적합도 매칭 결과
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                본 기획서는 사용자 성향 조사 결과와 서울시 자치구 행정동 단위 상권 빅데이터를 교차 분석하여 수립되었습니다.
                &apos;{district.name}&apos; 상권은 {district.mainDemographic} 중심의 소비 패턴을 보이며, {franchise.name} 브랜드의
                예산 조건 및 배달/테크아웃 편의성과 적합 스코어 <strong>{franchise.score}%</strong>로 강하게 부합합니다.
              </p>
            </div>

            {/* Section 2: Market Performance Info */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 border-l-2 border-zinc-900 pl-2 dark:border-zinc-100">
                2. 상권 핵심 지표
              </h3>
              <table className="w-full text-xs text-left border-collapse border border-zinc-100 dark:border-zinc-800">
                <thead>
                  <tr className="bg-slate-50 dark:bg-zinc-900 text-[10px] text-zinc-500 font-bold border-b border-zinc-100 dark:border-zinc-800">
                    <th className="p-2 border-r border-zinc-100 dark:border-zinc-800">지표명</th>
                    <th className="p-2">분석치 / 분포</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-zinc-100 dark:border-zinc-850">
                    <td className="p-2 font-semibold border-r border-zinc-100 dark:border-zinc-800">평균 월 매출액</td>
                    <td className="p-2">{district.salesVolume} (동일 업종 평균 대비 상위 15%)</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-850">
                    <td className="p-2 font-semibold border-r border-zinc-100 dark:border-zinc-800">일평균 유동인구</td>
                    <td className="p-2">{district.floatingPop} (주말 대비 평일 집중률 68%)</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-850">
                    <td className="p-2 font-semibold border-r border-zinc-100 dark:border-zinc-800">평균 임대 부담금</td>
                    <td className="p-2">{district.rentCost} (중심 대로변 1층 전용면적 15평 기준)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold border-r border-zinc-100 dark:border-zinc-800">1년 매장 생존율</td>
                    <td className="p-2">{district.survivalRate}%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Section 3: SWOT Analysis */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 border-l-2 border-zinc-900 pl-2 dark:border-zinc-100">
                3. 상권-브랜드 매칭 SWOT 분석
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-emerald-50/50 p-3 rounded-lg border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900">
                  <span className="block font-bold text-emerald-800 dark:text-emerald-400 mb-1">STRENGTH (강점)</span>
                  <p className="text-[11px] leading-relaxed text-emerald-700 dark:text-emerald-300">{swot.strength}</p>
                </div>
                <div className="bg-red-50/50 p-3 rounded-lg border border-red-100 dark:bg-red-950/20 dark:border-red-900">
                  <span className="block font-bold text-red-800 dark:text-red-400 mb-1">WEAKNESS (약점)</span>
                  <p className="text-[11px] leading-relaxed text-red-700 dark:text-red-300">{swot.weakness}</p>
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100 dark:bg-blue-950/20 dark:border-blue-900">
                  <span className="block font-bold text-blue-800 dark:text-blue-400 mb-1">OPPORTUNITY (기회)</span>
                  <p className="text-[11px] leading-relaxed text-blue-700 dark:text-blue-300">{swot.opportunity}</p>
                </div>
                <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-100 dark:bg-amber-950/20 dark:border-amber-900">
                  <span className="block font-bold text-amber-800 dark:text-amber-400 mb-1">THREAT (위협)</span>
                  <p className="text-[11px] leading-relaxed text-amber-700 dark:text-amber-300">{swot.threat}</p>
                </div>
              </div>
            </div>

            {/* Section 4: Budget & Next Steps */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 border-l-2 border-zinc-900 pl-2 dark:border-zinc-100">
                4. 창업 실천 가이드 & 정책 자금 연동
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                {franchise.name}의 가맹 정보공개서 상 총 소요 예산은 약 {franchise.minBudget} 수준이며,
                정부 정책자금(소상공인 진흥공단 신규 성장 촉진 기금)을 활용할 경우, 최대 1억원 한도 내에서
                연 2.8% ~ 3.2%의 우대금리로 레버리지 조달이 가능하여 예산 부족분을 일부 상쇄할 수 있습니다.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
