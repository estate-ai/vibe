"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { districtsData, District } from "../_components/fixture/districts";
import {
  FileTextIcon,
  PrinterIcon,
  SaveIcon,
  SendIcon,
  SparklesIcon,
} from "../_components/ui/icons";

interface ChatMessage {
  id: string;
  sender: "user" | "agent";
  text: string;
}

function ReportBuilderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [district, setDistrict] = useState<District | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // 리포트의 추가 섹션 상태관리 (사용자 채팅 피드백으로 동적 갱신됨)
  const [extraSections, setExtraSections] = useState<
    { title: string; content: string }[]
  >([]);

  useEffect(() => {
    const districtId = searchParams.get("district");
    const matched =
      districtsData.find((d) => d.id === districtId) || districtsData[0];
    setDistrict(matched);

    // 이전 지도 대화 기록이 연계되어 넘어왔는지 검토
    if (typeof window !== "undefined") {
      const historyStr = window.sessionStorage.getItem(`chat_${matched.id}`);
      if (historyStr) {
        try {
          const history = JSON.parse(historyStr);
          const formattedMsgs = history.map((line: string, index: number) => {
            const isUser = line.startsWith("[사용자]");
            const text = line.replace(/^\[사용자\] |^\[AI 에이전트\] /, "");
            return {
              id: `history-${index}`,
              sender: isUser ? "user" : "agent",
              text,
            };
          });
          setMessages(formattedMsgs);
          return;
        } catch (e) {
          console.error(e);
        }
      }
    }

    // 기본 환영 메시지
    setMessages([
      {
        id: "wel",
        sender: "agent",
        text: `선택하신 [${matched.districtName}] 상권 분석 보고서가 생성되었습니다. 
우측의 보고서를 검토해 보세요. 

피드백이 필요한 부분(예: "10대 마케팅 전략 추가해줘", "임대료 시세 비교 요약해줘")을 말씀하시면 보고서에 실시간으로 반영해 드리겠습니다!`,
      },
    ]);
  }, [searchParams]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${messages.length + 1}-${text.length}`,
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // 에이전트 분석 및 리포트 주입 시뮬레이션
    setTimeout(() => {
      let replyText = "";
      let newSection: { title: string; content: string } | null = null;

      if (
        text.includes("마케팅") ||
        text.includes("홍보") ||
        text.includes("SNS")
      ) {
        replyText = `보고서에 [추가 전략: 타겟 바이럴 마케팅]을 반영했습니다. 인스타그램 릴스를 활용한 방문자 이벤트 기획 가이드를 우측 보고서에 새로 삽입해 드렸으니 읽어보세요.`;
        newSection = {
          title: "5. [추가] 청년 타겟 숏폼 바이럴 홍보 방안",
          content: `
- **인스타그램 릴스 숏폼 이벤트**: 플레이팅 및 매장 내부 포토존 디자인에 부합하는 영상 제작 시 무료 시식권 또는 시그니처 굿즈 증정.
- **성수/홍대 골목 연계 로컬 인플루언서 마이크로 브랜딩**: 1만 팔로워 이하의 로컬 마이크로 크리에이터 10인에게 일일 무료 시식단을 연계해 오픈 2주간 상위 노출 획득.
          `,
        };
      } else if (
        text.includes("임대료") ||
        text.includes("시세") ||
        text.includes("비용") ||
        text.includes("수익")
      ) {
        replyText = `보고서에 [추가 분석: 보증금 및 평당 시세 요약]을 반영했습니다. 2026년 평균 공정 거래 시세를 도표 형태로 추가 갱신하였습니다.`;
        newSection = {
          title: "6. [추가] 2026 상권 임대 시세 비교표",
          content: `
| 구분 | 보증금 (평균) | 월차임 (평당) | 평균 권리금 |
| :--- | :---: | :---: | :---: |
| 메인 스트리트 A급 | 8,000만 원 | 45만 원 | 7,000만 원 |
| 이면 도로 골목 B급 | 4,000만 원 | 22만 원 | 3,000만 원 |
| 지하 / 2층 C급 | 2,500만 원 | 15만 원 | 1,000만 원 미만 |
          `,
        };
      } else {
        replyText = `피드백 주신 의견을 바탕으로 분석 보고서의 [7. 특수 사업 전략 보완안]을 작성해 본문에 통합 추가하였습니다.`;
        newSection = {
          title: "7. [추가] 사용자 피드백 반영 피보팅 방안",
          content: `
고객님의 사업 피드백 ("${text}")을 바탕으로 한 입지 재조정안:
- 매장의 목적형 방문율을 강화하여 가용 예산 한계 내에서도 효율을 최대치로 끌어올리는 하이브리드 리뉴얼 전략 제안.
- 고객 타겟 세분화를 통해 인근 고정 단골 유입 획득 설계 추가.
          `,
        };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: "agent",
          text: replyText,
        },
      ]);

      if (newSection) {
        setExtraSections((prev) => [...prev, newSection!]);
      }
      setIsTyping(false);
      setIsSaved(false); // 보고서가 갱신되었으므로 저장 상태 리셋
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSaveToProfile = () => {
    setIsSaved(true);
    if (typeof window !== "undefined") {
      const savedReportsStr =
        window.localStorage.getItem("saved_reports") || "[]";
      try {
        const savedReports = JSON.parse(savedReportsStr);
        // 이미 저장된 상권이면 갱신, 아니면 신규 삽입
        const existingIdx = savedReports.findIndex(
          (r: { id?: string }) => r.id === district?.id,
        );
        const newReport = {
          id: district?.id,
          name: district?.name,
          districtName: district?.districtName,
          date: new Date().toLocaleDateString("ko-KR"),
          extras: extraSections,
        };

        if (existingIdx > -1) {
          savedReports[existingIdx] = newReport;
        } else {
          savedReports.push(newReport);
        }

        window.localStorage.setItem(
          "saved_reports",
          JSON.stringify(savedReports),
        );
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="flex flex-col gap-5 flex-1 h-[calc(100vh-12rem)] min-h-[500px] print:h-auto print:my-0">
      {/* 액션 컨트롤 툴바 (인쇄 시 숨김) */}
      <div className="flex items-center justify-between bg-white border border-zinc-200 py-3 px-5 rounded-2xl shadow-sm text-xs font-medium print:hidden">
        <span className="text-zinc-500">
          AI 에이전트와 실시간 소통하며 우측의 상권 상세 분석 리포트를 보완할 수
          있습니다.
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 rounded-lg cursor-pointer"
          >
            <PrinterIcon size={13} />
            <span>PDF 인쇄 / 저장</span>
          </button>
          <button
            onClick={handleSaveToProfile}
            disabled={isSaved}
            className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
              isSaved
                ? "bg-emerald-50 border border-emerald-200 text-emerald-700 cursor-not-allowed"
                : "bg-zinc-950 hover:bg-zinc-800 text-white"
            }`}
          >
            <SaveIcon size={13} />
            <span>
              {isSaved ? "마이페이지에 저장 완료" : "내 분석함에 저장"}
            </span>
          </button>
        </div>
      </div>

      {/* 스플릿 뷰 */}
      <div className="flex-1 flex gap-5 overflow-hidden print:block print:overflow-visible">
        {/* 1단: 좌측 피드백 채팅 창 (인쇄 시 숨김) */}
        <div className="w-80 flex flex-col h-full bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm shrink-0 print:hidden overflow-hidden">
          <div className="flex items-center gap-2 border-b border-zinc-100 pb-3">
            <div className="w-6 h-6 rounded-lg bg-zinc-950 flex items-center justify-center text-white">
              <SparklesIcon size={12} />
            </div>
            <h3 className="font-extrabold text-zinc-900 text-xs">
              보고서 보완 실시간 대화
            </h3>
          </div>

          {/* 대화 구역 */}
          <div className="flex-1 overflow-y-auto my-4 pr-1 flex flex-col gap-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col max-w-[85%] ${
                  m.sender === "user"
                    ? "self-end items-end"
                    : "self-start items-start"
                }`}
              >
                <span className="text-[9px] text-zinc-400 font-bold mb-0.5">
                  {m.sender === "user" ? "나" : "AI 작가"}
                </span>
                <div
                  className={`p-2.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                    m.sender === "user"
                      ? "bg-zinc-950 text-white rounded-tr-none font-medium"
                      : "bg-zinc-100 text-zinc-800 rounded-tl-none border border-zinc-200"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="self-start flex flex-col items-start">
                <span className="text-[9px] text-zinc-400 font-bold mb-0.5">
                  AI 작가
                </span>
                <div className="bg-zinc-100 border border-zinc-200 px-3.5 py-2.5 rounded-xl rounded-tl-none flex items-center gap-1">
                  <span className="w-1 h-1 bg-zinc-400 rounded-full animate-bounce" />
                  <span className="w-1 h-1 bg-zinc-400 rounded-full animate-bounce delay-150" />
                  <span className="w-1 h-1 bg-zinc-400 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}
          </div>

          {/* 추천 제안 리스트 */}
          <div className="flex flex-col gap-1.5 mb-3">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">
              추천 지시어
            </span>
            {[
              "10대 타겟 바이럴 마케팅 보완해줘",
              "상권 임대료 시세 비교 넣어줘",
              "오피스 상권 리스크 예방법 추가해줘",
            ].map((pText, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(pText)}
                className="text-[10px] font-bold text-zinc-700 bg-zinc-50 border border-zinc-200 hover:border-zinc-950 py-1.5 px-3 rounded-lg text-left transition-all cursor-pointer leading-tight"
              >
                {pText}
              </button>
            ))}
          </div>

          {/* 챗 인풋 */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="flex gap-2 border border-zinc-200 p-1.5 rounded-xl bg-zinc-50 focus-within:border-zinc-950 transition-colors"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="보고서 추가 내용을 지시해보세요..."
              className="flex-1 bg-transparent px-2.5 py-1 text-xs text-zinc-800 focus:outline-none placeholder-zinc-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="w-8 h-8 rounded-lg bg-zinc-950 hover:bg-zinc-800 disabled:bg-zinc-200 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <SendIcon size={12} className="text-white" />
            </button>
          </form>
        </div>

        {/* 2단: 우측 정제된 레포트 용지 */}
        <div className="flex-1 h-full bg-white border border-zinc-200 rounded-2xl p-10 overflow-y-auto shadow-sm print:shadow-none print:border-none print:p-0 print:overflow-visible">
          {district ? (
            <div className="max-w-2xl mx-auto flex flex-col gap-6 text-xs text-zinc-800 font-medium">
              {/* 리포트 공식 헤더 */}
              <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-extrabold text-blue-700 uppercase tracking-widest">
                    VibeCommercial AI Report
                  </span>
                  <h1 className="text-2xl font-black text-zinc-950 tracking-tight leading-tight">
                    {district.districtName} 상권 종합 컨설팅 보고서
                  </h1>
                </div>
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center border border-zinc-200">
                  <FileTextIcon size={24} className="text-zinc-400" />
                </div>
              </div>

              {/* 기본 요약 정보 메타 데이터 */}
              <div className="grid grid-cols-2 gap-4 bg-zinc-50 border border-zinc-200 p-4 rounded-xl text-xs font-semibold">
                <div>
                  <span className="text-zinc-400 block mb-0.5">발행 주체</span>
                  <span className="text-zinc-900">
                    VibeCommercial AI 에이전트 (v2)
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block mb-0.5">분석 대상</span>
                  <span className="text-zinc-900">
                    {district.districtName} 상권
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block mb-0.5">보고서 ID</span>
                  <span className="text-zinc-900 font-mono">
                    REP-{district.id.toUpperCase()}-2026
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block mb-0.5">작성 날짜</span>
                  <span className="text-zinc-900">2026. 06. 16</span>
                </div>
              </div>

              {/* 원본 리포트 본문 렌더링 (Markdown 흉내) */}
              <div className="markdown-body flex flex-col gap-5 leading-relaxed">
                <h2 className="text-sm font-extrabold text-zinc-900 border-l-4 border-zinc-950 pl-2 mt-4">
                  1. 상권 개요 및 핵심 요약
                </h2>
                <p>
                  본 보고서는 {district.districtName} 상권의 유동인구 구조, 평균
                  결제 단가 및 연령별 매출 비중을 교차 계산하여 예산 포지션에
                  적합한 가이드라인을 제시합니다.
                </p>
                <p className="bg-zinc-50 p-3.5 rounded-xl border border-zinc-200 italic text-zinc-600">
                  &quot;{district.description}&quot;
                </p>

                <h2 className="text-sm font-extrabold text-zinc-900 border-l-4 border-zinc-950 pl-2 mt-4">
                  2. 인구 통계 및 매출 강점
                </h2>
                <p>
                  연령별 유동인구를 실시간 백터 매핑한 결과, 본 상권의 1순위
                  소비 타겟은{" "}
                  <strong>
                    {
                      district.stats.ageDistribution.sort(
                        (a, b) => b.ratio - a.ratio,
                      )[0].range
                    }
                  </strong>
                  으로 확인되었습니다. 주간 성별 소비 비중은{" "}
                  <strong>
                    남성 {district.stats.genderDistribution[0].ratio}% / 여성{" "}
                    {district.stats.genderDistribution[1].ratio}%
                  </strong>
                  로 집계되며 특정 요일에 쏠림 현상이 존재합니다.
                </p>

                <h2 className="text-sm font-extrabold text-zinc-900 border-l-4 border-zinc-950 pl-2 mt-4">
                  3. 추천 가맹 창업 후보군
                </h2>
                <p>
                  매장 보증금 규모와 매출 회전 잠재력을 조합했을 때 다음
                  프랜차이즈 도입이 추천됩니다.
                </p>
                <ul className="list-disc pl-5 flex flex-col gap-1 text-zinc-700">
                  {district.franchises.map((fId) => (
                    <li key={fId}>
                      <strong>
                        {fId === "life-four-cuts"
                          ? "인생네컷"
                          : fId === "baedduck"
                            ? "배떡 (배달 전문)"
                            : fId === "salad-day"
                              ? "샐러드데이즈"
                              : "메가커피"}
                      </strong>{" "}
                      (추천 가중치 적합)
                    </li>
                  ))}
                </ul>

                {/* 동적으로 추가된 섹션들 렌더링 */}
                {extraSections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-3 mt-4 border-t border-dashed border-zinc-200 pt-4"
                  >
                    <h2 className="text-sm font-extrabold text-zinc-900 border-l-4 border-blue-600 pl-2 ">
                      {sec.title}
                    </h2>
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {sec.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* 공식 풋노트 */}
              <div className="border-t border-zinc-200 pt-6 mt-8 flex justify-between items-center text-[10px] text-zinc-400 font-bold">
                <span>VibeCommercial (gemini-2) 상권분석본부</span>
                <span>공인 날인 생략</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-24 text-xs text-zinc-400">
              상권 정보가 누락되었습니다. 지도로 이동해 다시 선택해 주세요.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ReportBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center text-xs text-zinc-400">
          보고서 작성 중...
        </div>
      }
    >
      <ReportBuilderContent />
    </Suspense>
  );
}
