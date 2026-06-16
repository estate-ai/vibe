"use client";
import React, { useState } from "react";
import Link from "next/link";
import Button from "../_components/ui/Button";
import Card from "../_components/ui/Card";
import Badge from "../_components/ui/Badge";
import ProgressBar from "../_components/ui/ProgressBar";
import {
  onboardingQuestions,
  personalityTypes,
  districts,
  franchises,
} from "../_components/fixture/data";

type Phase = "questions" | "analyzing" | "result";

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [phase, setPhase] = useState<Phase>("questions");

  const question = onboardingQuestions[currentStep];
  const total = onboardingQuestions.length;
  const progress = ((currentStep + 1) / total) * 100;

  const selectedValues = answers[question?.id] || [];

  const toggleAnswer = (value: string) => {
    const current = answers[question.id] || [];
    if (question.multiple) {
      setAnswers({
        ...answers,
        [question.id]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      });
    } else {
      setAnswers({ ...answers, [question.id]: [value] });
    }
  };

  const canProceed = selectedValues.length > 0;

  const handleNext = () => {
    if (currentStep < total - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Start analysis animation
      setPhase("analyzing");
      setTimeout(() => setPhase("result"), 2200);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  // Pick a personality type based on answers (deterministic from input)
  const personality =
    personalityTypes[Object.keys(answers).length % personalityTypes.length];
  const recommendedDistricts = districts.slice(0, 3);
  const recommendedFranchises = franchises.slice(0, 3);

  /* ── Analyzing Phase ── */
  if (phase === "analyzing") {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 24px",
          animation: "fadeIn 0.5s ease",
        }}
      >
        <div
          style={{
            fontSize: "64px",
            marginBottom: "24px",
            animation: "float 1.5s ease-in-out infinite",
          }}
        >
          🔍
        </div>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: 800,
            color: "#111827",
            margin: "0 0 12px",
          }}
        >
          분석 중...
        </h2>
        <p
          style={{
            fontSize: "15px",
            color: "#6B7280",
            margin: "0 0 32px",
          }}
        >
          응답을 바탕으로 맞춤 상권을 찾고 있어요
        </p>
        <div style={{ width: "300px" }}>
          <div
            style={{
              height: "6px",
              borderRadius: "6px",
              backgroundColor: "#E5E7EB",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                backgroundColor: "#4F46E5",
                borderRadius: "6px",
                animation: "loading 2s ease-in-out",
                width: "100%",
              }}
            />
          </div>
        </div>
        <style>{`
          @keyframes loading {
            0% { width: 0%; }
            100% { width: 100%; }
          }
        `}</style>
      </div>
    );
  }

  /* ── Result Phase ── */
  if (phase === "result") {
    return (
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "48px 24px 80px",
          animation: "slideUp 0.5s ease",
        }}
      >
        {/* Personality Card */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              fontSize: "56px",
              marginBottom: "16px",
              animation: "scaleIn 0.4s ease",
            }}
          >
            🎉
          </div>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: 800,
              color: "#111827",
              margin: "0 0 8px",
              letterSpacing: "-0.03em",
            }}
          >
            당신은{" "}
            <span style={{ color: personality.color }}>
              {personality.title}
            </span>
          </h1>
          <div
            style={{
              display: "flex",
              gap: "8px",
              justifyContent: "center",
              margin: "16px 0",
            }}
          >
            {personality.keywords.map((kw) => (
              <Badge key={kw} color={personality.color} size="md">
                {kw}
              </Badge>
            ))}
          </div>
          <p
            style={{
              fontSize: "15px",
              color: "#6B7280",
              lineHeight: 1.7,
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            {personality.description}
          </p>
        </div>

        {/* Recommended Districts */}
        <section style={{ marginBottom: "48px" }}>
          <h2
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "#111827",
              margin: "0 0 20px",
            }}
          >
            🗺️ 추천 상권
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "16px",
            }}
          >
            {recommendedDistricts.map((d, i) => (
              <Card key={d.id} hoverable>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      color: "#fff",
                      backgroundColor: i === 0 ? "#4F46E5" : i === 1 ? "#D97706" : "#059669",
                      borderRadius: "6px",
                      padding: "2px 8px",
                    }}
                  >
                    {i + 1}위
                  </span>
                  <span style={{ fontSize: "12px", color: "#9CA3AF" }}>
                    {d.subName}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#111827",
                    margin: "0 0 8px",
                  }}
                >
                  {d.name}
                </h3>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <span style={{ fontSize: "12px", color: "#6B7280" }}>
                    적합도
                  </span>
                  <span
                    style={{
                      fontSize: "20px",
                      fontWeight: 800,
                      color: "#4F46E5",
                    }}
                  >
                    {d.score}점
                  </span>
                </div>
                <ProgressBar value={d.score} color="#4F46E5" height={6} />
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "4px",
                    marginTop: "12px",
                  }}
                >
                  {d.topIndustries.map((ind) => (
                    <Badge key={ind} color="#6B7280" size="sm">
                      {ind}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Recommended Franchises */}
        <section style={{ marginBottom: "48px" }}>
          <h2
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "#111827",
              margin: "0 0 20px",
            }}
          >
            🏪 추천 프랜차이즈
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {recommendedFranchises.map((f) => (
              <Card key={f.id} hoverable padding="20px">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                      <h4 style={{ fontSize: "16px", fontWeight: 700, color: "#111827", margin: 0 }}>
                        {f.name}
                      </h4>
                      <Badge color="#4F46E5" size="sm">{f.category}</Badge>
                    </div>
                    <div style={{ display: "flex", gap: "20px", fontSize: "13px", color: "#6B7280" }}>
                      <span>초기비용 {f.initialCost}</span>
                      <span>월매출 {f.avgMonthlySales}</span>
                      <span>생존율 {f.survivalRate}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ fontSize: "14px" }}>⭐</span>
                    <span style={{ fontSize: "15px", fontWeight: 700, color: "#111827" }}>
                      {f.rating}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <Link href="/opus-3/map">
            <Button variant="primary" size="lg">
              지도에서 상세 확인 →
            </Button>
          </Link>
          <Link href="/opus-3/report">
            <Button variant="secondary" size="lg">
              AI 리포트 생성
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => {
              setPhase("questions");
              setCurrentStep(0);
              setAnswers({});
            }}
          >
            다시 하기
          </Button>
        </div>
      </div>
    );
  }

  /* ── Question Phase ── */
  return (
    <div
      style={{
        maxWidth: "640px",
        margin: "0 auto",
        padding: "48px 24px 80px",
        width: "100%",
      }}
    >
      {/* Progress */}
      <div style={{ marginBottom: "40px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <span style={{ fontSize: "13px", fontWeight: 600, color: "#6B7280" }}>
            {currentStep + 1} / {total}
          </span>
          <span style={{ fontSize: "13px", fontWeight: 600, color: "#4F46E5" }}>
            {Math.round(progress)}%
          </span>
        </div>
        <ProgressBar value={progress} color="#4F46E5" height={6} />
      </div>

      {/* Question */}
      <div
        key={question.id}
        style={{ animation: "slideUp 0.4s ease" }}
      >
        <h2
          style={{
            fontSize: "26px",
            fontWeight: 800,
            color: "#111827",
            margin: "0 0 8px",
            letterSpacing: "-0.02em",
          }}
        >
          {question.question}
        </h2>
        <p
          style={{
            fontSize: "14px",
            color: "#9CA3AF",
            margin: "0 0 32px",
          }}
        >
          {question.subtitle}
        </p>

        {/* Options */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {question.options.map((opt) => {
            const isSelected = selectedValues.includes(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => toggleAnswer(opt.value)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "16px 20px",
                  borderRadius: "14px",
                  border: `2px solid ${isSelected ? "#4F46E5" : "#E5E7EB"}`,
                  backgroundColor: isSelected ? "#EEF2FF" : "#fff",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: "24px" }}>{opt.emoji}</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: isSelected ? 700 : 500,
                    color: isSelected ? "#4F46E5" : "#374151",
                  }}
                >
                  {opt.label}
                </span>
                {isSelected && (
                  <span
                    style={{
                      marginLeft: "auto",
                      fontSize: "18px",
                      color: "#4F46E5",
                    }}
                  >
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "40px",
        }}
      >
        <Button
          variant="ghost"
          onClick={handleBack}
          disabled={currentStep === 0}
        >
          ← 이전
        </Button>
        <Button
          variant="primary"
          onClick={handleNext}
          disabled={!canProceed}
        >
          {currentStep === total - 1 ? "분석 시작 🚀" : "다음 →"}
        </Button>
      </div>
    </div>
  );
}
