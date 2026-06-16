"use client";
import React, { useState } from "react";
import Card from "../_components/ui/Card";
import Badge from "../_components/ui/Badge";
import Button from "../_components/ui/Button";
import Tabs from "../_components/ui/Tabs";
import Input, { Select } from "../_components/ui/Input";
import ProgressBar from "../_components/ui/ProgressBar";
import {
  ChartCard,
  SimpleLineChart,
  SimpleBarChart,
  GroupedBarChart,
  SimpleAreaChart,
} from "../_components/ui/Charts";
import {
  districts,
  franchises,
  aiChatHistory,
  rentTrendData,
  populationByAge,
  salesByIndustry,
  monthlyTrafficData,
  riskData,
  type District,
  type ChatMessage,
} from "../_components/fixture/data";

export default function MapPage() {
  const [leftTab, setLeftTab] = useState<string>("search");
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(
    districts[0]
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(aiChatHistory);
  const [chatInput, setChatInput] = useState("");
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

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
    setChatMessages([...chatMessages, userMsg]);
    setChatInput("");

    // Simulated AI response
    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content:
          "좋은 질문이에요! 해당 지역의 데이터를 분석해 보겠습니다. 최근 3년간 유동인구 추이와 경쟁 업체 현황을 종합하면, 현재 시점이 진입하기에 적절한 타이밍으로 보입니다. 더 자세한 내용은 리포트를 생성해 드릴까요?",
        timestamp: new Date().toLocaleTimeString("ko-KR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setChatMessages((prev) => [...prev, aiMsg]);
    }, 1200);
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
      {/* ── Left Sidebar ── */}
      <div
        style={{
          width: "360px",
          minWidth: "360px",
          borderRight: "1px solid #F3F4F6",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#fff",
        }}
      >
        <div style={{ padding: "16px 16px 0" }}>
          <Tabs
            tabs={[
              { key: "search", label: "상권찾기", icon: "🔍" },
              { key: "ai", label: "AI 에이전트", icon: "🤖" },
            ]}
            activeKey={leftTab}
            onChange={setLeftTab}
          />
        </div>

        {leftTab === "search" ? (
          /* ── Search Form ── */
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "20px 16px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <h3
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#111827",
                margin: 0,
              }}
            >
              조건으로 상권 찾기
            </h3>
            <Select
              label="관심 업종"
              options={[
                { value: "", label: "선택하세요" },
                { value: "cafe", label: "카페·디저트" },
                { value: "restaurant", label: "음식점·식당" },
                { value: "bar", label: "주점·바" },
                { value: "retail", label: "편의점·소매" },
                { value: "beauty", label: "뷰티·헬스" },
              ]}
            />
            <Select
              label="투자 예산"
              options={[
                { value: "", label: "선택하세요" },
                { value: "under-30m", label: "3,000만원 미만" },
                { value: "30-50m", label: "3,000~5,000만원" },
                { value: "50-100m", label: "5,000만원~1억원" },
                { value: "over-100m", label: "1억원 이상" },
              ]}
            />
            <Select
              label="타겟 연령대"
              options={[
                { value: "", label: "선택하세요" },
                { value: "20s", label: "20대" },
                { value: "30s", label: "30대" },
                { value: "40s", label: "40대" },
                { value: "all", label: "전연령" },
              ]}
            />
            <Select
              label="선호 지역"
              options={[
                { value: "", label: "전체" },
                { value: "gangnam", label: "강남구" },
                { value: "mapo", label: "마포구" },
                { value: "seongdong", label: "성동구" },
                { value: "jongro", label: "종로구" },
              ]}
            />
            <Button variant="primary" fullWidth>
              상권 검색하기
            </Button>

            <hr style={{ border: "none", borderTop: "1px solid #F3F4F6", margin: "8px 0" }} />

            {/* District list */}
            <h4
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#6B7280",
                margin: 0,
              }}
            >
              추천 상권 {districts.length}개
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {districts.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDistrict(d)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 16px",
                    borderRadius: "12px",
                    border:
                      selectedDistrict?.id === d.id
                        ? "2px solid #4F46E5"
                        : "1px solid #F3F4F6",
                    backgroundColor:
                      selectedDistrict?.id === d.id ? "#EEF2FF" : "#fff",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    textAlign: "left",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#111827" }}>
                      {d.name}
                    </div>
                    <div style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "2px" }}>
                      {d.subName} · 평균매출 {d.avgSales}만원
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: 800,
                        color: "#4F46E5",
                      }}
                    >
                      {d.score}
                    </span>
                    <span style={{ fontSize: "11px", color: "#9CA3AF" }}>점</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* ── AI Agent Chat ── */
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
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
                    justifyContent:
                      msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "85%",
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
                    }}
                  >
                    {msg.content}
                    <div
                      style={{
                        fontSize: "11px",
                        opacity: 0.6,
                        marginTop: "6px",
                        textAlign: "right",
                      }}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
        )}
      </div>

      {/* ── Center: Map ── */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#F0F4F8",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* SVG Map placeholder with interactive dots */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
          }}
        >
          {/* Grid background */}
          <svg
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0 }}
          >
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Map title */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              left: "20px",
              zIndex: 10,
              backgroundColor: "rgba(255,255,255,0.9)",
              borderRadius: "12px",
              padding: "12px 16px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#111827" }}>
              서울시 상권 지도
            </div>
            <div style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "2px" }}>
              상권을 클릭하여 상세 정보를 확인하세요
            </div>
          </div>

          {/* District dots */}
          {districts.map((d) => {
            const isSelected = selectedDistrict?.id === d.id;
            const isHovered = hoveredDistrict === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelectedDistrict(d)}
                onMouseEnter={() => setHoveredDistrict(d.id)}
                onMouseLeave={() => setHoveredDistrict(null)}
                style={{
                  position: "absolute",
                  left: `${d.coordinates.x}%`,
                  top: `${d.coordinates.y}%`,
                  transform: `translate(-50%, -50%) scale(${isSelected || isHovered ? 1.15 : 1})`,
                  zIndex: isSelected ? 20 : 10,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  transition: "transform 0.2s ease",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                  padding: 0,
                }}
              >
                <div
                  style={{
                    width: isSelected ? "40px" : "32px",
                    height: isSelected ? "40px" : "32px",
                    borderRadius: "50%",
                    backgroundColor: isSelected
                      ? "#4F46E5"
                      : d.score >= 85
                      ? "#EEF2FF"
                      : "#F9FAFB",
                    border: `2.5px solid ${
                      isSelected
                        ? "#4F46E5"
                        : d.score >= 85
                        ? "#818CF8"
                        : "#CBD5E1"
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: isSelected ? "13px" : "11px",
                    fontWeight: 800,
                    color: isSelected ? "#fff" : "#4F46E5",
                    boxShadow: isSelected
                      ? "0 4px 14px rgba(79,70,229,0.35)"
                      : "0 2px 6px rgba(0,0,0,0.08)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {d.score}
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: isSelected ? "#4F46E5" : "#374151",
                    whiteSpace: "nowrap",
                    backgroundColor: "rgba(255,255,255,0.85)",
                    padding: "1px 6px",
                    borderRadius: "4px",
                  }}
                >
                  {d.name}
                </span>
                {/* Tooltip on hover */}
                {isHovered && !isSelected && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: "calc(100% + 8px)",
                      backgroundColor: "#fff",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
                      whiteSpace: "nowrap",
                      zIndex: 30,
                      animation: "fadeIn 0.15s ease",
                    }}
                  >
                    <div style={{ fontSize: "13px", fontWeight: 700, color: "#111827" }}>
                      {d.name}
                    </div>
                    <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "2px" }}>
                      {d.subName} · 월매출 {d.avgSales}만원
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Right Panel: District Detail ── */}
      <div
        style={{
          width: "420px",
          minWidth: "420px",
          borderLeft: "1px solid #F3F4F6",
          backgroundColor: "#fff",
          overflowY: "auto",
          padding: "24px",
        }}
      >
        {selectedDistrict ? (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            {/* Header */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <Badge
                  color={
                    selectedDistrict.riskLevel === "매우높음"
                      ? "#EF4444"
                      : selectedDistrict.riskLevel === "높음"
                      ? "#F59E0B"
                      : "#10B981"
                  }
                  size="sm"
                >
                  리스크 {selectedDistrict.riskLevel}
                </Badge>
                <span style={{ fontSize: "12px", color: "#9CA3AF" }}>
                  {selectedDistrict.subName}
                </span>
              </div>
              <h2
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#111827",
                  margin: "0 0 4px",
                }}
              >
                {selectedDistrict.name}
              </h2>
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  marginTop: "8px",
                }}
              >
                {selectedDistrict.topIndustries.map((ind) => (
                  <Badge key={ind} color="#6B7280" size="sm">
                    {ind}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              {[
                {
                  label: "적합도 점수",
                  value: `${selectedDistrict.score}점`,
                  color: "#4F46E5",
                },
                {
                  label: "월평균 매출",
                  value: `${selectedDistrict.avgSales}만원`,
                  color: "#059669",
                },
                {
                  label: "월 임대료",
                  value: `${selectedDistrict.avgRent}만원`,
                  color: "#D97706",
                },
                {
                  label: "유동인구",
                  value: `${(selectedDistrict.floatingPop / 10000).toFixed(1)}만명`,
                  color: "#8B5CF6",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: "14px",
                    borderRadius: "12px",
                    backgroundColor: "#F9FAFB",
                    border: "1px solid #F3F4F6",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#9CA3AF",
                      marginBottom: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: 800,
                      color: stat.color,
                    }}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Risk Assessment */}
            <Card
              padding="20px"
              style={{ marginBottom: "20px", border: "1px solid #FEF3C7" }}
            >
              <h4
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: "0 0 16px",
                }}
              >
                ⚠️ 입지 리스크 종합 진단
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {riskData.map((r) => (
                  <ProgressBar
                    key={r.label}
                    label={r.label}
                    value={r.value}
                    color={r.color}
                    showValue
                    height={8}
                  />
                ))}
              </div>
            </Card>

            {/* Rent Trend Chart */}
            <div style={{ marginBottom: "20px" }}>
              <ChartCard
                title="최근 5개년 임대료 추이"
                subtitle="연도별 평균 임대 지출 성장률 (평당 기준)"
                badge="📈 +18.5% (성수)"
              >
                <SimpleLineChart
                  data={rentTrendData}
                  xKey="year"
                  yKey="rent"
                  height={180}
                />
              </ChartCard>
            </div>

            {/* Population by Age */}
            <div style={{ marginBottom: "20px" }}>
              <ChartCard title="연령/성별 유동인구" subtitle="일 평균 유동인구 비율">
                <GroupedBarChart
                  data={populationByAge}
                  xKey="age"
                  keys={[
                    { key: "male", color: "#4F46E5", name: "남성" },
                    { key: "female", color: "#F472B6", name: "여성" },
                  ]}
                  height={180}
                />
              </ChartCard>
            </div>

            {/* Monthly Traffic */}
            <div style={{ marginBottom: "20px" }}>
              <ChartCard title="월별 유동인구 추이" subtitle="최근 12개월 유동인구 변화">
                <SimpleAreaChart
                  data={monthlyTrafficData}
                  xKey="month"
                  yKey="traffic"
                  color="#8B5CF6"
                  height={180}
                />
              </ChartCard>
            </div>

            {/* Sales by Industry */}
            <div style={{ marginBottom: "20px" }}>
              <ChartCard title="업종별 평균 매출" subtitle="월 평균 매출 (만원)">
                <SimpleBarChart
                  data={salesByIndustry}
                  xKey="industry"
                  yKey="sales"
                  color="#059669"
                  height={180}
                />
              </ChartCard>
            </div>

            {/* Recommended Franchises */}
            <Card padding="20px" style={{ marginBottom: "20px" }}>
              <h4
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: "0 0 14px",
                }}
              >
                🏪 추천 프랜차이즈
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {franchises.slice(0, 3).map((f) => (
                  <div
                    key={f.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px",
                      borderRadius: "10px",
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #F3F4F6",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700, color: "#111827" }}>
                        {f.name}
                      </div>
                      <div style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "2px" }}>
                        초기 {f.initialCost} · 생존율 {f.survivalRate}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                      <span style={{ fontSize: "12px" }}>⭐</span>
                      <span style={{ fontSize: "13px", fontWeight: 700, color: "#111827" }}>
                        {f.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Analysis Summary */}
            <Card
              padding="20px"
              style={{ backgroundColor: "#F9FAFB", marginBottom: "20px" }}
            >
              <h4
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#4F46E5",
                  margin: "0 0 8px",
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
                최근 젠트리피케이션으로 인한 연평균 10% 수준의 임대료 수직 상승이
                주요 창업 장벽입니다.
              </p>
            </Card>

            {/* Actions */}
            <div style={{ display: "flex", gap: "10px" }}>
              <Button variant="primary" fullWidth>
                📊 리포트 생성
              </Button>
              <Button variant="secondary" fullWidth>
                ❤️ 저장
              </Button>
            </div>
          </div>
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              color: "#9CA3AF",
              padding: "40px",
            }}
          >
            <div>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🗺️</div>
              <p style={{ fontSize: "14px", lineHeight: 1.7 }}>
                지도에서 상권을 클릭하거나
                <br />
                좌측에서 조건을 검색해주세요
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
