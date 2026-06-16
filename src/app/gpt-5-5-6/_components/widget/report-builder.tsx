"use client";

import { Bot, FileCheck2, Send, UserRound } from "lucide-react";
import { useState } from "react";
import { districts, reportSections } from "../fixture/data";
import { Button } from "../ui/button";

const baseMessages = [
  {
    role: "ai",
    text: "강남역 11번 출구 상권을 기준으로 리포트를 시작할게요. 업종은 커피와 샐러드를 우선 비교하겠습니다.",
  },
  {
    role: "user",
    text: "초기 투자금은 2억 초반이고, 야간 운영은 너무 길지 않았으면 합니다.",
  },
  {
    role: "ai",
    text: "그럼 임대료 상한을 월 780만 이하로 두고, 밤 10시 이전 매출 비중이 높은 후보를 우선하겠습니다.",
  },
];

export function ReportBuilder() {
  const [messages, setMessages] = useState(baseMessages);
  const [draft, setDraft] = useState("배달 비중은 어느 정도로 잡는 게 좋을까?");
  const district = districts[0];

  function sendMessage() {
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: draft },
      {
        role: "ai",
        text: "배달은 보수적으로 25-30%부터 보는 편이 좋습니다. 강남역은 포장 회전이 강해서 홀 좌석보다 픽업 동선을 먼저 설계하세요.",
      },
    ]);
    setDraft("");
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] w-full max-w-7xl px-4 py-6 pb-24 sm:px-6">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
        <section className="rounded-lg border border-zinc-200 bg-white">
          <div className="border-b border-zinc-200 p-5">
            <p className="text-sm font-bold text-emerald-700">AI 리포트 생성</p>
            <h1 className="mt-1 text-2xl font-black">{district.name} 창업 검토서</h1>
          </div>
          <div className="space-y-4 p-5">
            {reportSections.map((section, index) => (
              <article className="rounded-lg border border-zinc-200 p-4" key={section}>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-bold">
                    {index + 1}. {section}
                  </h2>
                  <FileCheck2 aria-hidden="true" className="text-emerald-700" size={19} />
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {index === 0
                    ? `${district.headline}. 핵심 고객은 ${district.audience}이며, 예상 투자금은 ${district.budget}으로 잡습니다.`
                    : "대화에서 확정한 조건을 문단, 표, 체크리스트 형태로 정리해 다운로드 가능한 문서 초안으로 만듭니다."}
                </p>
              </article>
            ))}
          </div>
        </section>

        <aside className="rounded-lg border border-zinc-200 bg-white">
          <div className="border-b border-zinc-200 p-4">
            <div className="flex items-center gap-2">
              <Bot aria-hidden="true" className="text-emerald-700" size={20} />
              <h2 className="font-bold">리포트 에이전트</h2>
            </div>
          </div>
          <div className="max-h-[560px] space-y-3 overflow-auto p-4">
            {messages.map((message, index) => {
              const ai = message.role === "ai";
              return (
                <div className={["flex gap-2", ai ? "items-start" : "items-start justify-end"].join(" ")} key={index}>
                  {ai ? (
                    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-emerald-50 text-emerald-700">
                      <Bot aria-hidden="true" size={17} />
                    </span>
                  ) : null}
                  <p
                    className={[
                      "max-w-[82%] rounded-lg p-3 text-sm leading-6",
                      ai ? "bg-zinc-100 text-zinc-700" : "bg-zinc-950 text-white",
                    ].join(" ")}
                  >
                    {message.text}
                  </p>
                  {!ai ? (
                    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-zinc-100 text-zinc-600">
                      <UserRound aria-hidden="true" size={17} />
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="border-t border-zinc-200 p-4">
            <label className="flex min-h-12 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3">
              <input
                className="min-w-0 flex-1 text-sm outline-none"
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") sendMessage();
                }}
                value={draft}
              />
              <Button aria-label="메시지 보내기" className="size-9 px-0" onClick={sendMessage}>
                <Send aria-hidden="true" size={16} />
              </Button>
            </label>
          </div>
        </aside>
      </div>
    </main>
  );
}
