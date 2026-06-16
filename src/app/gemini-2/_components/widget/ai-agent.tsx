"use client";

import React, { useState, useEffect, useRef } from "react";
import { District } from "../fixture/districts";
import { SparklesIcon, SendIcon, FileTextIcon } from "../ui/icons";

interface Message {
  id: string;
  sender: "user" | "agent";
  text: string;
  timestamp: Date;
}

interface AiAgentProps {
  district: District | null;
  onNavigateToReport: (districtId: string, conversation: string[]) => void;
}

export const AiAgent: React.FC<AiAgentProps> = ({
  district,
  onNavigateToReport,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 상권이 바뀔 때 최초 환영 인사 자동 발송
  useEffect(() => {
    if (district) {
      setMessages([
        {
          id: "welcome",
          sender: "agent",
          text: `안녕하세요! 창업 분석 파트너 AI 에이전트입니다. 
지금 선택하신 [${district.districtName}] 상권에 대해 궁금하신 점이 있으신가요? 

우측 하단의 추천 질문들을 클릭하시거나 직접 물어보세요!`,
          timestamp: new Date(),
        },
      ]);
    } else {
      setMessages([
        {
          id: "welcome-default",
          sender: "agent",
          text: `안녕하세요! 창업을 준비 중이신가요? 
지도의 마커를 누르시거나 좌측 창업자 조건 폼을 통해 관심 상권을 찾으시면 맞춤형 분석을 도와드릴게요!`,
          timestamp: new Date(),
        },
      ]);
    }
  }, [district]);

  // 대화 스크롤 하단 유지
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // 유저 메시지 추가
    const userMsg: Message = {
      id: `user-${messages.length + 1}-${text.length}`,
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // 에이전트 자동 응답 시뮬레이션
    setTimeout(() => {
      let replyText = "";
      const distName = district ? district.name : "이 상권";

      if (text.includes("연령층") || text.includes("인구")) {
        replyText = `${distName} 상권의 주 유동인구 비중은 ${
          district ? district.stats.ageDistribution.find((a) => a.range === "20대")?.ratio : "40"
        }%가 20대이며, 주 타겟 소비 역시 청년층 여성이 주도하고 있습니다. 이들을 매료할 디자인이나 SNS 브랜딩이 절대적 요인입니다.`;
      } else if (text.includes("예산") || text.includes("브랜드") || text.includes("추천")) {
        replyText = `가용 창업 예산 내에서 ${distName}에 추천되는 브랜드로는 [${
          district ? district.franchises.map((f) => (f === "mega-coffee" ? "메가커피" : "샐러드데이즈")).join(", ") : "메가커피"
        }]가 꼽힙니다. 회전율 확보와 보증금 포지션을 줄이는 매장 배치를 설계하셔야 성공 확률을 늘릴 수 있습니다.`;
      } else if (text.includes("시세") || text.includes("임대료") || text.includes("비용")) {
        replyText = `현재 ${distName}의 표준 권리금 평균가는 약 5,000만 원 선이며, 보증금 3,000만 ~ 7,000만 원대에 임대차 계약이 주로 체결되고 있습니다. 이면 도로나 2층을 공략하면 고정 월세를 30% 이상 경감할 수 있습니다.`;
      } else {
        replyText = `${distName} 상권에 대한 심층적 검토 결과, 현재 경쟁 점포 밀도가 임계점에 다다랐으나 트렌디 테마 F&B는 여전히 1.8배 이상의 월별 성장 잠재력을 가지고 있습니다. 보다 구체적인 내용을 포함한 상세 사업 분석 보고서를 발행해 보시는 것은 어떨까요?`;
      }

      const agentMsg: Message = {
        id: `agent-${Date.now()}`,
        sender: "agent",
        text: replyText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const suggestions = district
    ? [
        `이 상권의 주요 연령층은 어떻게 되나요?`,
        `예산 1억으로 창업 추천하는 브랜드는?`,
        `${district.name} 상권 임대료 및 시세는 어떤가요?`,
      ]
    : [
        "창업 가이드라인을 알려주세요.",
        "소자본 창업에 유리한 상권은 어디인가요?",
      ];

  const handleCreateReport = () => {
    if (!district) return;
    // 이전 대화 내용을 텍스트화하여 리포트 빌더에 전달
    const conversationHistory = messages.map(
      (m) => `[${m.sender === "user" ? "사용자" : "AI 에이전트"}] ${m.text}`
    );
    onNavigateToReport(district.id, conversationHistory);
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col h-full overflow-hidden">
      {/* 에이전트 헤더 */}
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-zinc-950 flex items-center justify-center">
            <SparklesIcon size={14} className="text-white" />
          </div>
          <div>
            <h3 className="font-extrabold text-zinc-900 text-sm">상권 AI 카운셀러</h3>
            <span className="text-[10px] text-zinc-400 font-medium">
              {district ? `${district.name} 분석 대기 중` : "상권 분석 서비스"}
            </span>
          </div>
        </div>

        {district && (
          <button
            onClick={handleCreateReport}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            <FileTextIcon size={13} className="text-white" />
            <span>이 대화로 리포트 생성</span>
          </button>
        )}
      </div>

      {/* 대화 스크롤 영역 */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto my-4 pr-1 flex flex-col gap-3.5 min-h-[200px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.sender === "user" ? "self-end items-end" : "self-start items-start"
            }`}
          >
            <span className="text-[9px] text-zinc-400 font-bold mb-1">
              {msg.sender === "user" ? "나" : "AI 비서"}
            </span>
            <div
              className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                msg.sender === "user"
                  ? "bg-zinc-950 text-white rounded-tr-none font-medium"
                  : "bg-zinc-100 text-zinc-800 rounded-tl-none border border-zinc-200"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="self-start flex flex-col items-start max-w-[85%]">
            <span className="text-[9px] text-zinc-400 font-bold mb-1">AI 비서</span>
            <div className="bg-zinc-100 border border-zinc-200 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce delay-150" />
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce delay-300" />
            </div>
          </div>
        )}
      </div>

      {/* 추천 질문 칩 */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(suggestion)}
            className="text-[10px] font-bold text-zinc-700 bg-zinc-50 border border-zinc-200 hover:border-zinc-950 py-1.5 px-3 rounded-xl transition-all cursor-pointer text-left leading-normal"
          >
            {suggestion}
          </button>
        ))}
      </div>

      {/* 대화 입력 창 */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputValue);
        }}
        className="flex gap-2 border border-zinc-200 p-1.5 rounded-xl bg-zinc-50 focus-within:border-zinc-950 transition-colors"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={
            district
              ? `${district.name} 상권 분석에 대해 물어보세요...`
              : "지도에서 상권을 선택하시면 맞춤형 대화가 가능합니다."
          }
          disabled={!district}
          className="flex-1 bg-transparent px-2.5 py-1 text-xs text-zinc-800 focus:outline-none placeholder-zinc-400 disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || !district}
          className="w-8 h-8 rounded-lg bg-zinc-950 hover:bg-zinc-800 disabled:bg-zinc-200 text-white flex items-center justify-center cursor-pointer transition-colors disabled:cursor-not-allowed"
        >
          <SendIcon size={14} className="text-white" />
        </button>
      </form>
    </div>
  );
};
