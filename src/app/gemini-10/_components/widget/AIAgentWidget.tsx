"use client";

import { useState, useRef, useEffect } from "react";
import { District } from "../fixture/data";
import { Send } from "lucide-react";

interface AIAgentWidgetProps {
  district: District | null;
}

export default function AIAgentWidget({ district }: AIAgentWidgetProps) {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    {
      role: "assistant",
      content: district
        ? `안녕하세요! 선택하신 [${district.name}] 상권에 대한 심층 질의를 도와줄 AI 컨설턴트입니다. 초기 예산 및 창업 전략에 관해 질문해주세요.`
        : "안녕하세요! 지도의 상권을 먼저 선택하시면 AI가 실시간 데이터를 기반으로 구체적인 입지 컨설팅을 도와드립니다."
    }
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset conversation on district change
    if (district) {
      const timer = setTimeout(() => {
        setMessages([
          {
            role: "assistant",
            content: `[${district.name}] 상권에 맞춤형 데이터가 연동되었습니다. 연령층 분포가 ${district.demographics[0].ageGroup} (${district.demographics[0].ratio}%) 위주이며, 평균 평당 임대료는 ${district.avgRent}만 원 선입니다. 궁금하신 가맹 경쟁 환경이나 임대 조건 리스크에 대해 편하게 물어보세요.`
          }
        ]);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [district]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const newMsgs = [...messages, { role: "user" as const, content: textToSend }];
    setMessages(newMsgs);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = "";
      if (district) {
        if (textToSend.includes("임대료") || textToSend.includes("월세")) {
          aiResponse = `[${district.name}]의 평균 월 임대료는 평당 ${district.avgRent}만 원으로, 인근 서울 평균 대비 ${district.avgRent > 200 ? "높은 고비용" : "비교적 안정적인"} 수준에 속합니다. 특히 주요 도로면 1층 매장의 권리금이 평균 4~7천만 원 선으로 높게 관측되어, 이를 피해 안쪽 골목을 활용하는 가성비 전략이 유리할 수 있습니다.`;
        } else if (textToSend.includes("경쟁") || textToSend.includes("브랜드")) {
          aiResponse = `이 지역의 경쟁 강도 점수는 ${district.competitionScore}/10 점으로 집계됩니다. 추천 업종인 [${district.recommendedCategories.join(", ")}]의 밀집 비율은 최근 6개월간 약 4.2% 증가했습니다. 신규 진입 시에는 차별화된 인테리어 컨셉과 특화 디저트 단일 메뉴로 20대 여성의 SNS 소구력을 공략하는 것이 생존율 향상에 직결됩니다.`;
        } else {
          aiResponse = `요청하신 정보와 관련해, ${district.name} 상권은 연간 매출 트렌드가 다소 ${district.salesTrend[5].sales > district.salesTrend[0].sales ? "우상향 추세" : "보합 상태"}를 보이고 있으며, 주 소비층인 ${district.demographics[0].ageGroup} (${district.demographics[0].ratio}%)의 니즈에 부합하는 소형 창업이 투자 대비 회수 속도(BEP 약 10개월) 측면에서 적극 추천됩니다.`;
        }
      } else {
        aiResponse = "지도의 분석하고 싶으신 행정동 상권을 먼저 클릭해주시면 실시간 시뮬레이션 기반 대화가 진행됩니다.";
      }
      
      setMessages(prev => [...prev, { role: "assistant", content: aiResponse }]);
    }, 700);
  };

  const suggestions = district
    ? [
        "이 상권의 월세 인상 리스크와 권리금 수준은?",
        "주요 경쟁 브랜드 밀집 현황 및 대응책은?",
        "초기 손익분기점(BEP) 달성을 위한 예산 구성은?"
      ]
    : [
        "지도로 이동해서 상권 선택하는 방법 알려줘",
        "자본금 1억 이하 소규모 배달 상권은 어디가 좋나요?"
      ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Suggestions */}
      <div className="p-4 border-b border-zinc-200 bg-zinc-50 flex flex-col gap-2">
        <span className="text-[10px] font-mono font-bold text-zinc-400">RECOMMENDED QUESTIONS</span>
        <div className="flex flex-col gap-1.5">
          {suggestions.map((sug, i) => (
            <button
              key={i}
              onClick={() => handleSend(sug)}
              className="text-left text-[11px] font-mono font-semibold text-zinc-600 hover:text-blue-600 border border-zinc-200 hover:border-zinc-950 bg-white p-2 transition-colors rounded-none"
            >
              &gt; {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3.5 bg-white">
        {messages.map((msg, i) => {
          const isAi = msg.role === "assistant";
          return (
            <div
              key={i}
              className={`max-w-[85%] p-3.5 border text-xs leading-relaxed rounded-none ${
                isAi
                  ? "bg-zinc-50 border-zinc-300 text-zinc-900 self-start font-mono"
                  : "bg-zinc-950 border-zinc-950 text-white self-end"
              }`}
            >
              {isAi && (
                <span className="text-[9px] font-mono font-bold text-blue-600 block mb-1">
                  AI CONSULTANT
                </span>
              )}
              <p>{msg.content}</p>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Form Input */}
      <div className="p-3 border-t border-zinc-950 bg-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex border border-zinc-950 rounded-none overflow-hidden"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="상권 분석 의뢰 메시지를 입력하세요..."
            className="flex-1 h-10 px-3 text-xs outline-none bg-white text-zinc-950"
          />
          <button
            type="submit"
            className="w-10 flex items-center justify-center bg-zinc-950 text-white hover:bg-blue-600 hover:text-white border-l border-zinc-950 transition-colors rounded-none"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
