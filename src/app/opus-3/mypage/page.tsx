"use client";
import React, { useState } from "react";
import Link from "next/link";
import Card from "../_components/ui/Card";
import Badge from "../_components/ui/Badge";
import Button from "../_components/ui/Button";
import ProgressBar from "../_components/ui/ProgressBar";
import {
  reports,
  calendarEvents,
  startupChecklist,
  loanOptions,
  insuranceOptions,
} from "../_components/fixture/data";

type MenuKey = "reports" | "calendar" | "checklist" | "finance" | "onboarding";

const menuItems: { key: MenuKey; label: string; icon: string }[] = [
  { key: "reports", label: "내 리포트", icon: "📊" },
  { key: "calendar", label: "창업 캘린더", icon: "📅" },
  { key: "checklist", label: "창업 준비", icon: "✅" },
  { key: "finance", label: "대출 · 보험", icon: "💰" },
  { key: "onboarding", label: "성향 재분석", icon: "🧭" },
];

export default function MyPage() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>("reports");
  const [checklist, setChecklist] = useState(startupChecklist);

  const toggleCheck = (id: string) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const doneCount = checklist.filter((c) => c.done).length;

  // Calendar helpers
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-indexed
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const calendarDays: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const eventDates = calendarEvents.map((e) => {
    const d = new Date(e.date);
    return { ...e, day: d.getDate(), eventMonth: d.getMonth() };
  });

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        minHeight: "calc(100vh - 60px)",
      }}
    >
      {/* ── Left Sidebar ── */}
      <div
        style={{
          width: "260px",
          minWidth: "260px",
          borderRight: "1px solid #F3F4F6",
          backgroundColor: "#fff",
          padding: "28px 16px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        {/* Profile Card */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "24px",
            padding: "20px 0",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              backgroundColor: "#E0E7FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#4F46E5",
              margin: "0 auto 12px",
            }}
          >
            김
          </div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#111827",
              marginBottom: "4px",
            }}
          >
            김예비
          </div>
          <div style={{ fontSize: "13px", color: "#9CA3AF" }}>
            소자본 안정형 창업가
          </div>
          <div
            style={{
              display: "flex",
              gap: "6px",
              justifyContent: "center",
              marginTop: "10px",
            }}
          >
            <Badge color="#4F46E5" size="sm">
              카페·디저트
            </Badge>
            <Badge color="#059669" size="sm">
              초보 창업
            </Badge>
          </div>
        </div>

        {/* Menu */}
        {menuItems.map((item) => {
          const isActive = activeMenu === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActiveMenu(item.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "12px 16px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: isActive ? "#EEF2FF" : "transparent",
                color: isActive ? "#4F46E5" : "#6B7280",
                fontSize: "14px",
                fontWeight: isActive ? 700 : 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                textAlign: "left",
              }}
            >
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </div>

      {/* ── Main Content ── */}
      <div
        style={{
          flex: 1,
          padding: "32px",
          overflowY: "auto",
          backgroundColor: "#F9FAFB",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {/* ── Reports ── */}
          {activeMenu === "reports" && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "24px",
                }}
              >
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: 0,
                  }}
                >
                  📊 내 리포트
                </h2>
                <Link href="/opus-3/report">
                  <Button variant="primary" size="sm">
                    + 새 리포트
                  </Button>
                </Link>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                  gap: "16px",
                }}
              >
                {reports.map((r) => (
                  <Card key={r.id} hoverable>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "12px",
                      }}
                    >
                      <Badge
                        color={
                          r.status === "완료"
                            ? "#059669"
                            : r.status === "분석중"
                            ? "#D97706"
                            : "#6B7280"
                        }
                        size="sm"
                      >
                        {r.status}
                      </Badge>
                      <span
                        style={{
                          fontSize: "20px",
                          fontWeight: 800,
                          color: "#4F46E5",
                        }}
                      >
                        {r.score}
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 500,
                            color: "#9CA3AF",
                          }}
                        >
                          점
                        </span>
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
                      {r.title}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        gap: "6px",
                        marginBottom: "12px",
                      }}
                    >
                      <Badge color="#6B7280" size="sm">
                        {r.district}
                      </Badge>
                      <Badge color="#6B7280" size="sm">
                        {r.industry}
                      </Badge>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{ fontSize: "12px", color: "#9CA3AF" }}
                      >
                        {r.createdAt}
                      </span>
                      <Button variant="ghost" size="sm">
                        보기 →
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ── Calendar ── */}
          {activeMenu === "calendar" && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  color: "#111827",
                  margin: "0 0 24px",
                }}
              >
                📅 창업 캘린더
              </h2>
              <Card padding="28px" style={{ marginBottom: "24px" }}>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#111827",
                    marginBottom: "20px",
                    textAlign: "center",
                  }}
                >
                  {year}년 {month + 1}월
                </div>
                {/* Day headers */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    gap: "4px",
                    marginBottom: "8px",
                  }}
                >
                  {["일", "월", "화", "수", "목", "금", "토"].map((d) => (
                    <div
                      key={d}
                      style={{
                        textAlign: "center",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "#9CA3AF",
                        padding: "6px 0",
                      }}
                    >
                      {d}
                    </div>
                  ))}
                </div>
                {/* Days */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    gap: "4px",
                  }}
                >
                  {calendarDays.map((day, i) => {
                    const isToday = day === today.getDate();
                    const eventsForDay = day
                      ? eventDates.filter(
                          (e) => e.day === day && e.eventMonth === month
                        )
                      : [];
                    const hasEvent = eventsForDay.length > 0;
                    return (
                      <div
                        key={i}
                        style={{
                          position: "relative",
                          textAlign: "center",
                          padding: "10px 4px",
                          borderRadius: "10px",
                          backgroundColor: isToday
                            ? "#4F46E5"
                            : hasEvent
                            ? "#EEF2FF"
                            : "transparent",
                          color: isToday
                            ? "#fff"
                            : day
                            ? "#374151"
                            : "transparent",
                          fontSize: "13px",
                          fontWeight: isToday ? 700 : 500,
                          cursor: day ? "pointer" : "default",
                          transition: "background-color 0.2s",
                          minHeight: "40px",
                        }}
                      >
                        {day || ""}
                        {hasEvent && !isToday && (
                          <div
                            style={{
                              position: "absolute",
                              bottom: "4px",
                              left: "50%",
                              transform: "translateX(-50%)",
                              width: "5px",
                              height: "5px",
                              borderRadius: "50%",
                              backgroundColor:
                                eventsForDay[0].type === "deadline"
                                  ? "#EF4444"
                                  : eventsForDay[0].type === "meeting"
                                  ? "#4F46E5"
                                  : "#10B981",
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* Upcoming events */}
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: "0 0 16px",
                }}
              >
                다가오는 일정
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {calendarEvents.map((event) => (
                  <Card key={event.id} hoverable padding="16px">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "10px",
                          backgroundColor:
                            event.type === "deadline"
                              ? "#FEF2F2"
                              : event.type === "meeting"
                              ? "#EEF2FF"
                              : event.type === "milestone"
                              ? "#ECFDF5"
                              : "#FEF3C7",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          flexShrink: 0,
                        }}
                      >
                        {event.type === "deadline"
                          ? "🔴"
                          : event.type === "meeting"
                          ? "🔵"
                          : event.type === "milestone"
                          ? "🟢"
                          : "🟡"}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 700,
                            color: "#111827",
                            marginBottom: "2px",
                          }}
                        >
                          {event.title}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#9CA3AF",
                          }}
                        >
                          {event.description}
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#6B7280",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {event.date.slice(5).replace("-", "/")}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ── Checklist ── */}
          {activeMenu === "checklist" && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  color: "#111827",
                  margin: "0 0 8px",
                }}
              >
                ✅ 창업 준비 체크리스트
              </h2>
              <p style={{ fontSize: "14px", color: "#9CA3AF", margin: "0 0 16px" }}>
                {doneCount}/{checklist.length} 완료
              </p>
              <ProgressBar
                value={(doneCount / checklist.length) * 100}
                color="#4F46E5"
                height={8}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  marginTop: "24px",
                }}
              >
                {checklist.map((item) => (
                  <Card key={item.id} padding="16px">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      <button
                        onClick={() => toggleCheck(item.id)}
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "7px",
                          border: `2px solid ${
                            item.done ? "#4F46E5" : "#D1D5DB"
                          }`,
                          backgroundColor: item.done ? "#4F46E5" : "#fff",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "13px",
                          color: "#fff",
                          flexShrink: 0,
                          transition: "all 0.2s ease",
                        }}
                      >
                        {item.done ? "✓" : ""}
                      </button>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 600,
                            color: item.done ? "#9CA3AF" : "#111827",
                            textDecoration: item.done
                              ? "line-through"
                              : "none",
                          }}
                        >
                          {item.title}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#9CA3AF",
                            marginTop: "2px",
                          }}
                        >
                          {item.description}
                        </div>
                      </div>
                      <Badge color="#6B7280" size="sm">
                        {item.category}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ── Finance ── */}
          {activeMenu === "finance" && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  color: "#111827",
                  margin: "0 0 24px",
                }}
              >
                💰 대출 · 보험 정보
              </h2>

              {/* Loan */}
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: "0 0 16px",
                }}
              >
                🏦 대출 한도 조사
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  marginBottom: "36px",
                }}
              >
                {loanOptions.map((loan) => (
                  <Card key={loan.id} hoverable padding="20px">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div>
                        <h4
                          style={{
                            fontSize: "15px",
                            fontWeight: 700,
                            color: "#111827",
                            margin: "0 0 4px",
                          }}
                        >
                          {loan.name}
                        </h4>
                        <div
                          style={{
                            fontSize: "13px",
                            color: "#6B7280",
                            marginBottom: "8px",
                          }}
                        >
                          {loan.institution}
                        </div>
                        <p
                          style={{
                            fontSize: "13px",
                            color: "#9CA3AF",
                            margin: 0,
                            lineHeight: 1.6,
                          }}
                        >
                          {loan.description}
                        </p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0, marginLeft: "16px" }}>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 700,
                            color: "#4F46E5",
                            marginBottom: "4px",
                          }}
                        >
                          {loan.rate}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#059669",
                            fontWeight: 600,
                          }}
                        >
                          {loan.limit}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Insurance */}
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: "0 0 16px",
                }}
              >
                🔥 화재 보험
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {insuranceOptions.map((ins) => (
                  <Card key={ins.id} hoverable padding="20px">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                          <h4
                            style={{
                              fontSize: "15px",
                              fontWeight: 700,
                              color: "#111827",
                              margin: 0,
                            }}
                          >
                            {ins.name}
                          </h4>
                          {ins.provider === "의무가입" && (
                            <Badge color="#EF4444" size="sm">
                              의무
                            </Badge>
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: "13px",
                            color: "#6B7280",
                            marginBottom: "4px",
                          }}
                        >
                          {ins.provider !== "의무가입" && ins.provider}
                        </div>
                        <p
                          style={{
                            fontSize: "13px",
                            color: "#9CA3AF",
                            margin: 0,
                          }}
                        >
                          {ins.coverage}
                        </p>
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#D97706",
                          flexShrink: 0,
                        }}
                      >
                        {ins.premium}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ── Re-onboarding ── */}
          {activeMenu === "onboarding" && (
            <div
              style={{
                animation: "fadeIn 0.3s ease",
                textAlign: "center",
                padding: "60px 20px",
              }}
            >
              <div style={{ fontSize: "64px", marginBottom: "20px" }}>🧭</div>
              <h2
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#111827",
                  margin: "0 0 12px",
                }}
              >
                성향을 다시 분석해볼까요?
              </h2>
              <p
                style={{
                  fontSize: "15px",
                  color: "#6B7280",
                  lineHeight: 1.7,
                  maxWidth: "400px",
                  margin: "0 auto 32px",
                }}
              >
                관심 업종이나 상황이 바뀌었다면
                <br />
                새로운 추천을 받아보세요.
              </p>
              <Link href="/opus-3/onboarding">
                <Button variant="primary" size="lg">
                  성향 분석 다시 하기 →
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
