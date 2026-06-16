"use client";

import { useState, useEffect, useRef } from "react";
import { District } from "../fixture/districts";
import { Send, Bot, User, HelpCircle, Loader2, ArrowRight } from "lucide-react";

interface AIAgentWidgetProps {
  district: District | null;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIAgentWidget({ district }: AIAgentWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Suggested questions based on selected district
  const quickQuestions = [
    "직장인 매출 비중과 피크 시간대는 언제인가요?",
    "상권 내 임대료 대비 예상 리스크가 무엇인가요?",
    "추천된 브랜드들의 실제 마진율 차이가 어때요?",
    "이 상권에서 가장 높은 생존율을 보이는 마케팅은?"
  ];

  // Auto-welcome message when selected district changes
  useEffect(() => {
    if (district) {
      setMessages([
        {
          role: "assistant",
          content: `반갑습니다! **${district.name}** 상권에 대해 궁금하신 점을 상담해 드릴 AI 창업 에이전트입니다.\n\n현재 이 지역의 생존율은 **${district.survivalRate}%**, 평당 임대료는 약 **${district.avgRent}만원**입니다. \n\n이 상권의 요일별 유동인구 특징이나 업종별 강점을 물어보시거나 아래의 추천 질문을 눌러 빠르게 답변을 얻으실 수 있습니다.`
        }
      ]);
    } else {
      setMessages([
        {
          role: "assistant",
          content: "안녕하세요! 지도의 상권 마커를 클릭하시면 해당 상권에 맞춘 AI 1:1 맞춤 창업 상담을 시작할 수 있습니다."
        }
      ]);
    }
  }, [district]);

  // Scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim() || !district) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // AI Response generation simulation
    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();

      if (lower.includes("임대료") || lower.includes("리스크") || lower.includes("비싸")) {
        reply = `**${district.name}** 상권의 평당 임대료는 **${district.avgRent}만원** 수준입니다.\n\n- **주요 리스크**: 강한 경쟁 강도 (경쟁도 지수: ${district.competitionScore}/10). 임대료 고정비 부담이 상대적으로 ${district.avgRent > 200 ? "높은 편" : "저렴한 편"}이므로 초기 3개월 동안 브랜드 안착 실패 시 매달 고정비 출혈이 우려됩니다.\n- **해결 방안**: 평균 객단가인 **${district.avgTicket.toLocaleString()}원** 선에 맞춰 매출 회전율을 최소 2.5회전 이상 확보하기 위해 모바일 예약 주문이나 주간 정기 구독권 판매 방식을 연동하는 모델을 권장합니다.`;
      } else if (lower.includes("직장인") || lower.includes("피크") || lower.includes("시간")) {
        const peak = district.floatingPopulation.reduce((prev, current) => 
          (prev.population > current.population) ? prev : current
        );
        reply = `**${district.name}**의 유동인구 피크 타임은 **${peak.time}**입니다. (유동인구 지표: ${peak.population.toLocaleString()}명)\n\n특히 성비 분포는 남성 ${district.genderRatio.male}%, 여성 ${district.genderRatio.female}%로 나타납니다.\n\n**[창업 꿀팁 - RAG 추천]**\n- 직장인이 많은 구역의 경우 주중 11시반~13시 점심 러시에 전체 일 매출의 45%가 발생합니다.\n- 주문 후 조리 완료까지 대기 시간을 7분 이내로 감축시키는 간소화 메뉴 구성이 필수적입니다.`;
      } else if (lower.includes("마진") || lower.includes("브랜드") || lower.includes("프랜차이즈")) {
        const topFran = district.franchises[0];
        reply = `현재 이 상권에 강력 추천되는 매칭 브랜드는 **${topFran.name}** 등입니다.\n\n- **가맹점 평균 생존율**: ${topFran.survivalRate}%\n- **예상 영업 마진율**: 약 ${topFran.profitMargin}%\n- **상세 제언**: 최소 창업자금인 **${topFran.minBudget}천만원** 외에 보증금 여유 예비 비용으로 3천만 원가량이 추가 확보되어야 손익분기 도달 기간을 견딜 수 있습니다.`;
      } else if (lower.includes("마케팅") || lower.includes("생존")) {
        reply = `**${district.name}** 상권은 ${district.demographics[0].ageGroup} 고객 비중이 **${district.demographics[0].ratio}%**로 가장 많습니다.\n\n따라서 해당 타겟에게 특화된 채널 마케팅이 유일한 생존 방법입니다.\n\n- **20대 타겟 상권 (마포·성동)**: 인스타그램 쇼츠 릴스 마케팅 및 오프라인 영수증 이색 리뷰 뽑기 이벤트 추천.\n- **30/40대 타겟 상권 (강남·여의도)**: 네이버 스마트플레이스 키워드 광고 상위 노출 및 인근 오피스 빌딩 단체 제휴 할인 프로모션 필수.`;
      } else {
        reply = `**${district.name}**에 대해 질문해주신 내용 확인했습니다.\n\n해당 상권의 5년 생존율인 **${district.survivalRate}%**를 고려했을 때, 핵심 타겟 연령인 **${district.demographics[0].ageGroup}**층을 겨냥한 오프라인 맞춤 브랜딩과 시그니처 시식 행사가 효과적입니다.\n\n이와 관련해 구체적인 손익 시뮬레이션을 돌려보고 싶으시다면, 우측 하단의 **[AI 심층 리포트 생성]** 버튼을 통해 최종 요약 문서를 다운로드하실 것을 권장합니다!`;
      }

      setIsTyping(false);
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-zinc-50/30 overflow-hidden min-h-0">
      
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 min-h-0">
        {messages.map((msg, i) => {
          const isAi = msg.role === "assistant";
          return (
            <div
              key={i}
              className={`flex gap-2.5 max-w-[85%] ${
                isAi ? "self-start" : "self-end flex-row-reverse"
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-xl text-xs border ${
                  isAi
                    ? "bg-indigo-50 border-indigo-100 text-indigo-600"
                    : "bg-zinc-800 border-zinc-700 text-white"
                }`}
              >
                {isAi ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>

              {/* Bubble */}
              <div
                className={`rounded-2xl px-4 py-3 text-xs sm:text-sm shadow-sm border whitespace-pre-wrap leading-relaxed ${
                  isAi
                    ? "bg-white border-zinc-200 text-zinc-800"
                    : "bg-indigo-600 border-indigo-500 text-white"
                }`}
              >
                {msg.content}
              </div>
            </div>
          );
        })}

        {/* Typing loading indicator */}
        {isTyping && (
          <div className="flex gap-2.5 max-w-[80%] self-start">
            <div className="flex h-7.5 w-7.5 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl px-4 py-3 bg-white border border-zinc-200 text-zinc-500 shadow-sm flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
              <span className="text-xs font-semibold">AI 상권 데이터를 연산 중입니다...</span>
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Suggested Quick Buttons */}
      {district && messages.length <= 1 && !isTyping && (
        <div className="p-3 border-t border-zinc-150 bg-white">
          <span className="text-[10px] font-bold text-zinc-400 flex items-center gap-1.5 mb-2 px-1">
            <HelpCircle className="h-3.5 w-3.5 text-indigo-600" />
            추천 질문 칩 클릭 시 즉시 상담
          </span>
          <div className="flex flex-col gap-1.5">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-left text-xs font-semibold text-zinc-700 bg-zinc-50 border border-zinc-200 p-2.5 rounded-xl hover:bg-indigo-50/40 hover:border-indigo-200 hover:text-indigo-950 transition-all flex items-center justify-between"
              >
                <span className="truncate pr-2">{q}</span>
                <ArrowRight className="h-3 w-3 shrink-0 text-zinc-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Text Form Input */}
      <div className="p-3 border-t border-zinc-200 bg-white shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            disabled={!district}
            onChange={(e) => setInput(e.target.value)}
            placeholder={district ? "상권과 창업에 대해 질문해보세요..." : "먼저 상권을 지도에서 선택해주세요"}
            className="flex-1 h-10 px-4 rounded-xl border border-zinc-200 text-xs font-medium bg-zinc-50/50 outline-none focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 disabled:cursor-not-allowed transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || !district}
            className="h-10 w-10 shrink-0 flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow shadow-indigo-150 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.03] active:scale-[0.97]"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>
      </div>

    </div>
  );
}
