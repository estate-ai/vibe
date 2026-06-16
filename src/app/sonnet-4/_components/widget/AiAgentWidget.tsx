"use client";

import { useState, useRef, useEffect } from "react";


interface Message {
  role: "user" | "assistant";
  content: string;
}

// 간단한 룰-베이스 AI 응답 생성기
function generateResponse(userMessage: string): string {
  const lm = userMessage.toLowerCase();

  if (lm.includes("성수") || lm.includes("seongsu")) {
    return "성수동은 MZ세대의 성지로 월 유동인구 34만명의 핫플레이스입니다. 단, 평당 임대료가 25만원으로 서울 상위권이며 젠트리피케이션으로 연 10% 이상 상승 중입니다. 카페·팝업 중심이라면 경쟁 밀도(82%)가 매우 높아 차별화된 콘셉트 없이는 진입이 어렵습니다.";
  }

  if (lm.includes("망원")) {
    return "망원동은 합리적인 임대료(평당 14만원)와 탄탄한 30대 직장인 상주인구를 기반으로 안정적인 운영이 가능합니다. 젠트리피케이션 속도가 느려 장기 창업에 적합하며, 생존율은 71%로 서울 평균보다 높습니다.";
  }

  if (lm.includes("배달")) {
    return "배달 창업은 입지보다 배달 앱 리뷰 수와 메뉴 경쟁력이 더 중요합니다. 임대료가 낮은 노량진·문래·신림 권역이 고정비 측면에서 유리합니다. 초기 리뷰 확보를 위한 마케팅 예산을 창업비의 10~15% 확보하는 걸 추천드립니다.";
  }

  if (lm.includes("예산") || lm.includes("비용") || lm.includes("자금")) {
    return "초기 창업 예산 구성 예시(카페 기준):\n• 보증금: 2,000~5,000만원\n• 권리금: 0~3,000만원 (상권별 차이 큼)\n• 인테리어: 1,000~3,000만원 (규모·콘셉트에 따라)\n• 시설·집기: 500~1,500만원\n• 운영자금(3개월): 500~1,000만원\n소상공인진흥공단 정책자금(연 2~3%)을 활용하면 자기자본 부담을 줄일 수 있습니다.";
  }

  if (lm.includes("프랜차이즈")) {
    return "프랜차이즈 창업은 브랜드 인지도와 운영 시스템을 얻는 대신 로열티와 본사 의존도가 높습니다. 최근 3년 생존율: 프랜차이즈 68% vs 독립 창업 54%. 단, 임대료 높은 핫플레이스보다 중소형 상권에서 프랜차이즈 효과가 더 크게 나타납니다.";
  }

  if (lm.includes("추천") || lm.includes("어디")) {
    return "현재 등록된 분석 상권 중 안전성 기준 TOP3입니다:\n1. 망원동 (종합점수 74점) — 합리적 임대료, 안정적 유동인구\n2. 문래 예술촌 (70점) — 성장 중인 숨은 상권, 낮은 임대료\n3. 성수동 (82점, 리스크 주의) — 높은 점수지만 임대료·경쟁 리스크\n\n구체적인 예산과 업종을 말씀해주시면 더 정확한 추천이 가능합니다!";
  }

  const responses = [
    "좋은 질문입니다. 상권 분석 시 가장 중요한 지표는 유동인구, 임대료 수준, 그리고 동종업 경쟁 밀도입니다. 어떤 업종과 지역을 고려하고 계신가요?",
    "창업을 준비하고 계신군요. 성수동, 망원동, 홍대, 문래동 등 주요 상권 정보를 분석해드릴 수 있습니다. 구체적인 지역명이나 예산을 알려주시면 더 정확한 답변이 가능합니다.",
    "상권 분석에서 '생존율'은 핵심 지표입니다. 서울 평균 3년 생존율은 약 58%이며, 상권과 업종에 따라 크게 달라집니다. 특정 상권의 생존율이 궁금하신가요?",
    "소상공인 정책금융(소진공, 기업은행 소상공인특별대출)을 활용하면 연 2~3% 저금리로 최대 1억원까지 창업자금을 조달할 수 있습니다. 자세히 안내해드릴까요?",
  ];
  return responses[Math.floor(Math.random() * responses.length)];
}

interface AiAgentWidgetProps {
  initialContext?: string;
}

export default function AiAgentWidget({ initialContext }: AiAgentWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: initialContext
        ? `안녕하세요! **${initialContext}** 상권에 대해 궁금한 점이 있으신가요? 임대료, 경쟁 밀도, 생존율, 추천 업종 등 무엇이든 물어보세요.`
        : "안녕하세요! 상권 분석 AI 에이전트입니다. 창업하려는 지역이나 업종에 대해 궁금한 점을 물어보세요. 성수동 임대료, 배달 창업 적합 상권, 예산별 추천 등 다양한 질문에 답해드립니다.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: generateResponse(userMsg) },
      ]);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                <span className="text-blue-700 text-xs font-bold">AI</span>
              </div>
            )}
            <div
              className={[
                "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line",
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-tr-sm"
                  : "bg-gray-50 text-gray-800 border border-gray-100 rounded-tl-sm",
              ].join(" ")}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center mr-2 flex-shrink-0">
              <span className="text-blue-700 text-xs font-bold">AI</span>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
        {["성수동 임대료 알려줘", "배달 창업 추천 상권", "예산 1억으로 가능한가?"].map(
          (q) => (
            <button
              key={q}
              onClick={() => {
                setInput(q);
              }}
              className="flex-shrink-0 text-xs bg-gray-50 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            >
              {q}
            </button>
          )
        )}
      </div>

      {/* Input */}
      <div className="p-4 pt-2 border-t border-gray-100">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="상권에 대해 질문하세요..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition"
          />
          <button
            onClick={send}
            disabled={!input.trim() || loading}
            className="w-10 h-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
