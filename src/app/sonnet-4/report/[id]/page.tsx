"use client";

import { use, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { districts } from "../../_components/fixture/data";

interface Message {
  role: "user" | "assistant";
  content: string;
  isReport?: boolean;
}

function generateReportSection(districtName: string): string {
  return `# ${districtName} 상권 분석 리포트

## 1. 연령 및 성별 유동인구 구성비

성수동 카페거리 상권의 가장 큰 특징은 구매 전환율이 높은 **20대와 30대 인구 비율이 전체의 58.4%**를 차지한다는 점입니다. 특히 금요일 오후와 토요일/일요일 주말 상권의 집객력이 매우 뛰어납니다.

| 구분 | 20대 이하 | 30대 | 40대 | 50대 이상 |
|------|-----------|------|------|-----------|
| 남성 비율 | 12.5% | 15.8% | 10.2% | 8.4% |
| 여성 비율 | 16.4% | 18.7% | 11.1% | 6.9% |

## 2. 업종 분포 및 평균 매출 추정

현재 ${districtName} 반경 500m 이내에 등록된 카페 및 디저트 가맹점 수는 180여 개에 달해, **경쟁 밀도 자체는 대단히 높은 편**입니다. 그러나 브랜드 커피 전문점의 월평균 매출은 3,800만 원 선으로 집계되어, 서울시 전체 커피 가맹점 평균 월매출(2,400만원)을 상회하고 있습니다.

> "${districtName} 상권은 단순 식음료를 넘어 편집숍, 팝업스토어, 문화 전시가 맞물린 복합 문화 복도(Corridor) 상권입니다. 따라서 일반적인 프랜차이즈 창업 시 본사의 차별화된 인테리어 컨셉과 MZ 맞춤 시그니처 굿즈 마케팅이 필수 요건입니다."

## 3. 창업 희망 점주를 위한 실전 가이드

${districtName}은 서울 내 타 발달 상권 대비 **평당 임차료가 최고 평당 15만 원을 초과**하여 고정 비용 부담이 상당합니다. 따라서 무리하게 대형 평수로 창업하기 보다는, 8~12평 내외의 테이크아웃 및 스탠딩 중심 구조를 확보하고 회전율을 끌어올려 고정 임대료 비율을 낮추는 구조가 생존에 더 유리합니다.`;
}

function generateResponse(msg: string, districtName: string): string {
  const lm = msg.toLowerCase();

  if (lm.includes("리포트") || lm.includes("생성")) {
    return `**${districtName} 상권 분석 리포트를 생성합니다.**\n\n잠시 후 상세 리포트가 생성됩니다...`;
  }
  if (lm.includes("임대료") || lm.includes("rent")) {
    return `${districtName}의 현재 평균 임대료는 평당 약 25만원 수준입니다. 최근 5년간 연평균 8~10% 상승했으며, 이는 서울 평균(3~5%)을 크게 상회합니다. 20평 기준 월 임대료는 약 500만원 내외로 예상하시면 됩니다.`;
  }
  if (lm.includes("경쟁") || lm.includes("업종")) {
    return `${districtName} 내 카페·디저트 업종은 180여 개로 경쟁 밀도가 매우 높습니다. 단, 월평균 매출이 3,800만원으로 서울 평균(2,400만원)을 상회해 시장 자체는 충분히 큽니다. 차별화된 콘셉트가 핵심입니다.`;
  }

  const replies = [
    `${districtName} 상권에 대해 더 구체적으로 분석해드릴 수 있습니다. 예산, 업종, 타겟 고객 등을 말씀해주시면 맞춤 조언을 드리겠습니다.`,
    `좋은 질문입니다! ${districtName}은 독특한 상권 특성을 가지고 있습니다. 어떤 측면이 가장 궁금하신가요? 임대료, 경쟁 분석, 타겟 고객, 추천 업종 등을 상세히 안내해드릴 수 있습니다.`,
    `${districtName}에서 창업을 준비하고 계신군요. 성공적인 창업을 위해서는 입지 선정뿐만 아니라 콘셉트 차별화, 초기 마케팅 전략도 중요합니다. 구체적인 계획이 있으시면 공유해주세요.`,
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

export default function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const district = districts.find((d) => d.id === id);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: district
        ? `**${district.name}** 상권 AI 리포트 생성 세션입니다.\n\n대화를 통해 리포트를 구체화하거나, "리포트 생성"이라고 입력하면 바로 분석 리포트를 작성해드립니다.`
        : "상권을 선택하고 리포트를 생성해보세요.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!district) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">상권을 찾을 수 없습니다.</p>
        <Link href="/sonnet-4/map" className="text-blue-600 hover:underline mt-2 block">
          지도로 돌아가기
        </Link>
      </div>
    );
  }

  const generateReport = () => {
    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: generateReportSection(district.name),
          isReport: true,
        },
      ]);
      setReportGenerated(true);
      setLoading(false);
    }, 1500);
  };

  const send = () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);

    if (userMsg.includes("리포트") || userMsg.includes("생성")) {
      setLoading(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: generateReportSection(district.name),
            isReport: true,
          },
        ]);
        setReportGenerated(true);
        setLoading(false);
      }, 1500);
    } else {
      setLoading(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: generateResponse(userMsg, district.name) },
        ]);
        setLoading(false);
      }, 900);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Header */}
      <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Link href="/sonnet-4" className="hover:text-gray-700">홈</Link>
          <span>/</span>
          <Link href={`/sonnet-4/district/${district.id}`} className="hover:text-gray-700">
            {district.name}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">AI 리포트</span>
        </nav>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-bold text-gray-900 text-lg">
              {district.name} — AI 분석 리포트
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              AI와 대화하며 맞춤 리포트를 완성하세요
            </p>
          </div>
          {!reportGenerated && (
            <button
              onClick={generateReport}
              disabled={loading}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              리포트 바로 생성
            </button>
          )}
          {reportGenerated && (
            <button className="inline-flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              리포트 저장
            </button>
          )}
        </div>
      </div>

      {/* Chat area */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden flex flex-col" style={{ height: "calc(100vh - 280px)" }}>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                  <span className="text-blue-700 text-xs font-bold">AI</span>
                </div>
              )}
              <div
                className={[
                  "max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-tr-sm"
                    : msg.isReport
                      ? "bg-gray-50 border border-gray-200 rounded-tl-sm text-gray-800 font-mono text-xs whitespace-pre-wrap"
                      : "bg-gray-50 text-gray-800 border border-gray-100 rounded-tl-sm whitespace-pre-line",
                ].join(" ")}
              >
                {msg.isReport ? (
                  <div className="prose prose-sm max-w-none whitespace-pre-line">{msg.content}</div>
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                <span className="text-blue-700 text-xs font-bold">AI</span>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-sm px-5 py-4">
                <div className="flex gap-1.5 items-center">
                  <span className="text-xs text-gray-400 mr-2">리포트 생성 중</span>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"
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
        <div className="px-6 pb-2 flex gap-2 overflow-x-auto">
          {[
            "리포트 생성해줘",
            `${district.name} 임대료 알려줘`,
            "경쟁 업체 현황은?",
            "창업 예산 추천해줘",
          ].map((q) => (
            <button
              key={q}
              onClick={() => setInput(q)}
              className="flex-shrink-0 text-xs bg-gray-50 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="리포트에 추가할 내용이나 궁금한 점을 입력하세요..."
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition"
            />
            <button
              onClick={send}
              disabled={!input.trim() || loading}
              className="w-10 h-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
