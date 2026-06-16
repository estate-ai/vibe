"use client";
import React, { useState, useRef, useEffect } from "react";
import Button from "../_components/ui/Button";
import Card from "../_components/ui/Card";
import Badge from "../_components/ui/Badge";
import Input from "../_components/ui/Input";
import {
  ChartCard,
  SimpleLineChart,
  GroupedBarChart,
  SimpleBarChart,
} from "../_components/ui/Charts";
import {
  rentTrendData,
  populationByAge,
  salesByIndustry,
  survivalRateData,
  riskData,
  type ChatMessage,
} from "../_components/fixture/data";
import ProgressBar from "../_components/ui/ProgressBar";

const initialChat: ChatMessage[] = [
  {
    id: "r1",
    role: "assistant",
    content:
      "안녕하세요! 상권 분석 리포트를 함께 만들어 볼까요?\n\n분석하고 싶은 상권명이나 조건을 알려주시면, 맞춤 리포트를 생성해 드리겠습니다.",
    timestamp: "14:00",
  },
  {
    id: "r2",
    role: "user",
    content: "성수동에서 카페 창업을 고려하고 있어요. 상세 분석 리포트를 만들어주세요.",
    timestamp: "14:01",
  },
  {
    id: "r3",
    role: "assistant",
    content:
      "성수동 카페 창업 분석 리포트를 생성하겠습니다.\n\n📍 분석 대상: 성수동 카페거리 상권\n📊 분석 항목: 유동인구, 업종분포, 매출추정, 임대료, 경쟁현황\n\n우측에 리포트가 실시간으로 생성됩니다. 추가 질문이 있으시면 편하게 물어보세요!",
    timestamp: "14:01",
  },
];

export default function ReportPage() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChat);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: chatInput,
      timestamp: new Date().toLocaleTimeString("ko-KR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content:
          "좋은 질문입니다! 리포트에 해당 내용을 반영하겠습니다. 성수동의 최근 상권 변화를 고려하면, 특히 주말 유동인구와 팝업스토어 연계 효과가 핵심 포인트입니다. 리포트를 업데이트했으니 확인해 주세요.",
        timestamp: new Date().toLocaleTimeString("ko-KR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setChatMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        height: "calc(100vh - 60px)",
        overflow: "hidden",
      }}
    >
      {/* ── Left: AI Chat ── */}
      <div
        style={{
          width: "400px",
          minWidth: "400px",
          borderRight: "1px solid #F3F4F6",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#fff",
        }}
      >
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid #F3F4F6",
          }}
        >
          <h3
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#111827",
              margin: "0 0 4px",
            }}
          >
            🤖 AI 리포트 어시스턴트
          </h3>
          <p style={{ fontSize: "12px", color: "#9CA3AF", margin: 0 }}>
            대화를 통해 리포트를 구체화하세요
          </p>
        </div>

        {/* Chat messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              {msg.role === "assistant" && (
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "#EEF2FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    marginRight: "8px",
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  🤖
                </div>
              )}
              <div
                style={{
                  maxWidth: "80%",
                  padding: "12px 16px",
                  borderRadius:
                    msg.role === "user"
                      ? "16px 16px 4px 16px"
                      : "16px 16px 16px 4px",
                  backgroundColor:
                    msg.role === "user" ? "#4F46E5" : "#F3F4F6",
                  color: msg.role === "user" ? "#fff" : "#1F2937",
                  fontSize: "13.5px",
                  lineHeight: 1.7,
                  whiteSpace: "pre-wrap",
                }}
              >
                {msg.content}
                <div
                  style={{
                    fontSize: "11px",
                    opacity: 0.5,
                    marginTop: "6px",
                    textAlign: "right",
                  }}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Quick actions */}
        <div
          style={{
            padding: "8px 16px",
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
          }}
        >
          {["주변 경쟁 분석", "타겟 연령 상세", "임대료 예측", "창업 가이드"].map(
            (label) => (
              <button
                key={label}
                onClick={() => setChatInput(label + "에 대해 알려주세요")}
                style={{
                  padding: "6px 12px",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#4F46E5",
                  backgroundColor: "#EEF2FF",
                  border: "none",
                  borderRadius: "20px",
                  cursor: "pointer",
                  transition: "opacity 0.2s",
                }}
              >
                {label}
              </button>
            )
          )}
        </div>

        {/* Input */}
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid #F3F4F6",
            display: "flex",
            gap: "8px",
          }}
        >
          <Input
            placeholder="질문을 입력하세요..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendChat();
            }}
            style={{ flex: 1 }}
          />
          <Button variant="primary" size="sm" onClick={sendChat}>
            전송
          </Button>
        </div>
      </div>

      {/* ── Right: Report Preview ── */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          backgroundColor: "#F9FAFB",
          padding: "32px",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {/* Report Header */}
          <div style={{ marginBottom: "32px", animation: "slideUp 0.5s ease" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <Badge color="#4F46E5" size="md">
                AI 분석 리포트
              </Badge>
              <Badge color="#059669" size="md">
                완료
              </Badge>
            </div>
            <h1
              style={{
                fontSize: "28px",
                fontWeight: 800,
                color: "#111827",
                margin: "0 0 8px",
                letterSpacing: "-0.02em",
              }}
            >
              성수동 카페 창업 가능성 분석
            </h1>
            <p
              style={{
                fontSize: "14px",
                color: "#9CA3AF",
                margin: "0 0 16px",
              }}
            >
              생성일: 2026.06.16 · 분석 대상: 성수동 카페거리 상권 반경 500m
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <Button variant="secondary" size="sm">
                📥 PDF 다운로드
              </Button>
              <Button variant="secondary" size="sm">
                🔗 공유
              </Button>
            </div>
          </div>

          {/* Section 1: Population */}
          <section style={{ marginBottom: "32px", animation: "slideUp 0.6s ease" }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#1E40AF",
                margin: "0 0 12px",
              }}
            >
              1. 연령 및 성별 유동인구 구성비
            </h2>
            <Card padding="24px" style={{ marginBottom: "16px" }}>
              <p
                style={{
                  fontSize: "14px",
                  color: "#374151",
                  lineHeight: 1.8,
                  margin: "0 0 20px",
                }}
              >
                성수동 카페거리 상권의 가장 큰 특징은 구매 전환율이 높은{" "}
                <strong>20대와 30대 인구 비율이 전체의 58.4%</strong>를 차지한다는
                점입니다. 특히 금요일 오후와 토요일/일요일 주말 상권의 집객력이
                매우 뛰어납니다.
              </p>

              {/* Table */}
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "13px",
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: "2px solid #E5E7EB" }}>
                      <th
                        style={{
                          padding: "10px 12px",
                          textAlign: "left",
                          color: "#6B7280",
                          fontWeight: 600,
                        }}
                      >
                        구분
                      </th>
                      {["20대 이하", "30대", "40대", "50대 이상"].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "10px 12px",
                            textAlign: "center",
                            color: "#6B7280",
                            fontWeight: 600,
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
                      <td
                        style={{
                          padding: "10px 12px",
                          fontWeight: 600,
                          color: "#374151",
                        }}
                      >
                        남성 비율
                      </td>
                      {[12.5, 15.8, 10.2, 8.4].map((v, i) => (
                        <td
                          key={i}
                          style={{
                            padding: "10px 12px",
                            textAlign: "center",
                            color: "#374151",
                          }}
                        >
                          {v}%
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td
                        style={{
                          padding: "10px 12px",
                          fontWeight: 600,
                          color: "#374151",
                        }}
                      >
                        여성 비율
                      </td>
                      {[16.4, 18.7, 11.1, 6.9].map((v, i) => (
                        <td
                          key={i}
                          style={{
                            padding: "10px 12px",
                            textAlign: "center",
                            color: "#374151",
                          }}
                        >
                          {v}%
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
            <ChartCard title="연령/성별 유동인구 차트" subtitle="일 평균 비율">
              <GroupedBarChart
                data={populationByAge}
                xKey="age"
                keys={[
                  { key: "male", color: "#4F46E5", name: "남성" },
                  { key: "female", color: "#F472B6", name: "여성" },
                ]}
                height={200}
              />
            </ChartCard>
          </section>

          {/* Section 2: Industry */}
          <section style={{ marginBottom: "32px", animation: "slideUp 0.7s ease" }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#1E40AF",
                margin: "0 0 12px",
              }}
            >
              2. 업종 분포 및 평균 매출 추정
            </h2>
            <Card padding="24px" style={{ marginBottom: "16px" }}>
              <p
                style={{
                  fontSize: "14px",
                  color: "#374151",
                  lineHeight: 1.8,
                  margin: "0 0 16px",
                }}
              >
                현재 성수 상권 반경 500m 이내에 등록된 카페 및 디저트 가맹점 수는
                약 180여 개에 달해, <strong>경쟁 밀도 자체는 대단히 높은 편</strong>
                입니다. 그러나 브랜드 커피 전문점의 월평균 매출은{" "}
                <strong>3,800만 원 선</strong>으로 집계되어, 서울시 전체 커피 가맹점
                평균 월매출(2,400만 원)을 상회하고 있습니다.
              </p>
              <div
                style={{
                  padding: "16px 20px",
                  borderLeft: "4px solid #4F46E5",
                  backgroundColor: "#EEF2FF",
                  borderRadius: "0 10px 10px 0",
                  fontSize: "13.5px",
                  color: "#374151",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                }}
              >
                &ldquo;성수 상권은 단순 식음료를 넘어 편집숍, 팝업스토어, 문화
                전시가 맞물린 복합 문화 복도(Corridor) 상권입니다. 따라서
                일반적인 프랜차이즈 창업 시 본사의 차별화된 인테리어 컨셉과 MZ
                맞춤 시그니처 굿즈 마케팅이 필수 요건입니다.&rdquo;
              </div>
            </Card>
            <ChartCard title="업종별 평균 매출" subtitle="월 평균 (만원)">
              <SimpleBarChart
                data={salesByIndustry}
                xKey="industry"
                yKey="sales"
                color="#059669"
                height={200}
              />
            </ChartCard>
          </section>

          {/* Section 3: Startup Guide */}
          <section style={{ marginBottom: "32px", animation: "slideUp 0.8s ease" }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#1E40AF",
                margin: "0 0 12px",
              }}
            >
              3. 창업 희망 점주를 위한 실전 가이드
            </h2>
            <Card padding="24px" style={{ marginBottom: "16px" }}>
              <p
                style={{
                  fontSize: "14px",
                  color: "#374151",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                성수동은 서울 내 타 발달 상권 대비{" "}
                <strong>평당 임차료가 최고 평당 15만 원을 초과</strong>하여 고정
                비용 부담이 상당합니다. 따라서 무리하게 대형 평수로 창업하기
                보다는, 8~12평 내외의 테이크아웃 및 스탠딩 중심 구조를 확보하고
                회전율을 끌어올려 고정 임대료 비율을 낮추는 구조가 생존에 더
                유리합니다.
              </p>
            </Card>
          </section>

          {/* Section 4: Rent Trend */}
          <section style={{ marginBottom: "32px", animation: "slideUp 0.85s ease" }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#1E40AF",
                margin: "0 0 12px",
              }}
            >
              4. 임대료 변동 추이
            </h2>
            <ChartCard
              title="최근 5개년 상업 임대료 변동 추이"
              subtitle="연도별 평균 임대 지출 성장률 (평당 기준)"
              badge="📈 +18.5%"
            >
              <SimpleLineChart
                data={rentTrendData}
                xKey="year"
                yKey="rent"
                height={220}
              />
            </ChartCard>
          </section>

          {/* Section 5: Survival Rate */}
          <section style={{ marginBottom: "32px", animation: "slideUp 0.9s ease" }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#1E40AF",
                margin: "0 0 12px",
              }}
            >
              5. 업종별 생존율
            </h2>
            <ChartCard title="카페·디저트 업종 연차별 생존율" subtitle="전국 평균 기준">
              <SimpleLineChart
                data={survivalRateData}
                xKey="year"
                yKey="rate"
                color="#EF4444"
                height={200}
              />
            </ChartCard>
          </section>

          {/* Risk Assessment */}
          <section style={{ marginBottom: "32px", animation: "slideUp 0.95s ease" }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#1E40AF",
                margin: "0 0 12px",
              }}
            >
              6. 입지 리스크 종합 진단
            </h2>
            <Card padding="24px">
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {riskData.map((r) => (
                  <ProgressBar
                    key={r.label}
                    label={r.label}
                    value={r.value}
                    color={r.color}
                    showValue
                    height={10}
                  />
                ))}
              </div>
              <div
                style={{
                  marginTop: "20px",
                  padding: "16px",
                  backgroundColor: "#F9FAFB",
                  borderRadius: "10px",
                }}
              >
                <h4
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#4F46E5",
                    margin: "0 0 6px",
                  }}
                >
                  분석관 한줄 총평
                </h4>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#374151",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  팝업스토어 및 유통가 배후 밀집으로 유동인구 안정성은 최상이나,
                  최근 젠트리피케이션으로 인한 연평균 10% 수준의 임대료 수직
                  상승이 주요 창업 장벽입니다.
                </p>
              </div>
            </Card>
          </section>

          {/* Actions */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              marginBottom: "40px",
            }}
          >
            <Button variant="primary" size="lg">
              📥 PDF 다운로드
            </Button>
            <Button variant="secondary" size="lg">
              🔗 공유하기
            </Button>
            <Button variant="secondary" size="lg">
              ❤️ 저장하기
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
