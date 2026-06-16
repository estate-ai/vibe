"use client";
import React, { useState } from "react";
import Link from "next/link";
import Card from "./_components/ui/Card";
import Badge from "./_components/ui/Badge";
import Button from "./_components/ui/Button";
import { articles, districts } from "./_components/fixture/data";

/* ── Quick-start cards data ── */
const quickCards = [
  {
    emoji: "🧭",
    title: "성향 분석으로 시작",
    desc: "간단한 질문에 답하고 나에게 맞는 상권을 추천받으세요",
    href: "/opus-3/onboarding",
    color: "#4F46E5",
  },
  {
    emoji: "🗺️",
    title: "지도에서 직접 찾기",
    desc: "예산, 업종, 타겟 조건으로 상권을 직접 검색하세요",
    href: "/opus-3/map",
    color: "#059669",
  },
  {
    emoji: "🤖",
    title: "AI에게 물어보기",
    desc: "AI 에이전트와 대화하며 맞춤 상권 분석을 받으세요",
    href: "/opus-3/map",
    color: "#D97706",
  },
];

export default function HomePage() {
  const [hoveredArticle, setHoveredArticle] = useState<string | null>(null);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px 80px", width: "100%" }}>
      {/* ── Hero Section ── */}
      <section
        style={{
          textAlign: "center",
          padding: "60px 20px 48px",
          animation: "slideUp 0.6s ease",
        }}
      >
        <Badge color="#4F46E5" size="md">
          🎯 AI 기반 상권 분석
        </Badge>
        <h1
          style={{
            fontSize: "42px",
            fontWeight: 800,
            color: "#111827",
            margin: "20px 0 16px",
            lineHeight: 1.3,
            letterSpacing: "-0.03em",
          }}
        >
          당신에게 딱 맞는
          <br />
          <span style={{ color: "#4F46E5" }}>상권</span>을 찾아보세요
        </h1>
        <p
          style={{
            fontSize: "17px",
            color: "#6B7280",
            maxWidth: "520px",
            margin: "0 auto 36px",
            lineHeight: 1.7,
          }}
        >
          성향 분석, 조건 검색, AI 에이전트까지.
          <br />
          데이터 기반으로 최적의 창업 위치를 발견하세요.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <Link href="/opus-3/onboarding">
            <Button variant="primary" size="lg">
              무료로 시작하기
            </Button>
          </Link>
          <Link href="/opus-3/map">
            <Button variant="secondary" size="lg">
              지도 둘러보기
            </Button>
          </Link>
        </div>
      </section>

      {/* ── Quick Start Cards ── */}
      <section style={{ marginTop: "24px", animation: "slideUp 0.7s ease" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {quickCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              style={{ textDecoration: "none" }}
            >
              <Card hoverable padding="28px">
                <span
                  style={{
                    fontSize: "32px",
                    display: "block",
                    marginBottom: "16px",
                  }}
                >
                  {card.emoji}
                </span>
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#111827",
                    margin: "0 0 8px",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#6B7280",
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  {card.desc}
                </p>
                <div
                  style={{
                    marginTop: "16px",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: card.color,
                  }}
                >
                  시작하기 →
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Curated Articles ── */}
      <section style={{ marginTop: "64px", animation: "slideUp 0.8s ease" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: 800,
                color: "#111827",
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              📰 오늘의 창업 인사이트
            </h2>
            <p style={{ fontSize: "14px", color: "#9CA3AF", margin: "6px 0 0" }}>
              예비 창업자를 위한 큐레이팅 콘텐츠
            </p>
          </div>
          <Button variant="ghost" size="sm">
            전체보기
          </Button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {articles.map((article) => (
            <Card
              key={article.id}
              hoverable
              padding="0"
              style={{
                overflow: "hidden",
                transform:
                  hoveredArticle === article.id
                    ? "translateY(-4px)"
                    : "translateY(0)",
              }}
            >
              <div
                onMouseEnter={() => setHoveredArticle(article.id)}
                onMouseLeave={() => setHoveredArticle(null)}
                style={{ cursor: "pointer" }}
              >
                {/* Thumbnail */}
                <div
                  style={{
                    height: "140px",
                    backgroundColor: "#F3F4F6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "48px",
                  }}
                >
                  {article.thumbnail}
                </div>
                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      marginBottom: "10px",
                    }}
                  >
                    <Badge
                      color={
                        article.category === "트렌드"
                          ? "#D97706"
                          : article.category === "가이드"
                          ? "#059669"
                          : "#4F46E5"
                      }
                    >
                      {article.category}
                    </Badge>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#9CA3AF",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {article.readTime}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#111827",
                      margin: "0 0 8px",
                      lineHeight: 1.5,
                    }}
                  >
                    {article.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#6B7280",
                      margin: 0,
                      lineHeight: 1.6,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {article.summary}
                  </p>
                  <div
                    style={{
                      marginTop: "12px",
                      fontSize: "12px",
                      color: "#9CA3AF",
                    }}
                  >
                    {article.date}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Popular Districts ── */}
      <section style={{ marginTop: "64px", animation: "slideUp 0.9s ease" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: 800,
                color: "#111827",
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              🔥 인기 상권 TOP 5
            </h2>
            <p style={{ fontSize: "14px", color: "#9CA3AF", margin: "6px 0 0" }}>
              이번 달 가장 관심받는 상권
            </p>
          </div>
          <Link href="/opus-3/map">
            <Button variant="ghost" size="sm">
              지도에서 보기
            </Button>
          </Link>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "16px",
          }}
        >
          {districts.slice(0, 5).map((d, i) => (
            <Card key={d.id} hoverable padding="20px">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "8px",
                    backgroundColor:
                      i === 0
                        ? "#FEF3C7"
                        : i === 1
                        ? "#F3F4F6"
                        : i === 2
                        ? "#FDE8D4"
                        : "#F9FAFB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: 800,
                    color:
                      i === 0
                        ? "#D97706"
                        : i === 1
                        ? "#6B7280"
                        : i === 2
                        ? "#EA580C"
                        : "#9CA3AF",
                  }}
                >
                  {i + 1}
                </span>
                <span
                  style={{
                    fontSize: "11px",
                    color: "#9CA3AF",
                  }}
                >
                  {d.subName}
                </span>
              </div>
              <h4
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: "0 0 6px",
                }}
              >
                {d.name}
              </h4>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "#4F46E5",
                  }}
                >
                  {d.score}
                </span>
                <span style={{ fontSize: "12px", color: "#9CA3AF" }}>점</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                {d.topIndustries.slice(0, 2).map((ind) => (
                  <Badge key={ind} color="#6B7280" size="sm">
                    {ind}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ marginTop: "64px", animation: "slideUp 1s ease" }}>
        <div
          style={{
            backgroundColor: "#4F46E5",
            borderRadius: "20px",
            padding: "48px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              fontWeight: 800,
              margin: "0 0 12px",
              letterSpacing: "-0.02em",
            }}
          >
            아직 고민 중이신가요?
          </h2>
          <p
            style={{
              fontSize: "16px",
              opacity: 0.85,
              margin: "0 0 28px",
              lineHeight: 1.7,
            }}
          >
            5가지 질문으로 당신의 창업가 유형을 분석하고
            <br />
            AI가 추천하는 상권을 무료로 확인해보세요.
          </p>
          <Link href="/opus-3/onboarding">
            <Button
              variant="accent"
              size="lg"
              style={{
                backgroundColor: "#fff",
                color: "#4F46E5",
                fontWeight: 800,
              }}
            >
              무료 성향 분석 시작 →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
