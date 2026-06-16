"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/opus-3", label: "홈", icon: "🏠" },
  { href: "/opus-3/onboarding", label: "성향 분석", icon: "🧭" },
  { href: "/opus-3/map", label: "지도", icon: "🗺️" },
  { href: "/opus-3/report", label: "리포트", icon: "📊" },
  { href: "/opus-3/mypage", label: "마이페이지", icon: "👤" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "60px",
        padding: "0 32px",
        backgroundColor: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #F3F4F6",
      }}
    >
      {/* Logo */}
      <Link
        href="/opus-3"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          textDecoration: "none",
        }}
      >
        <span
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "10px",
            backgroundColor: "#4F46E5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            color: "#fff",
            fontWeight: 800,
          }}
        >
          S
        </span>
        <span
          style={{
            fontSize: "17px",
            fontWeight: 800,
            color: "#111827",
            letterSpacing: "-0.03em",
          }}
        >
          상권<span style={{ color: "#4F46E5" }}>나침반</span>
        </span>
      </Link>

      {/* Nav items */}
      <div style={{ display: "flex", gap: "6px" }}>
        {navItems.map((item) => {
          const isActive =
            item.href === "/opus-3"
              ? pathname === "/opus-3"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                fontSize: "13.5px",
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#4F46E5" : "#6B7280",
                textDecoration: "none",
                borderRadius: "10px",
                backgroundColor: isActive ? "#EEF2FF" : "transparent",
                transition: "all 0.2s ease",
              }}
            >
              <span style={{ fontSize: "15px" }}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Profile */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <button
          style={{
            position: "relative",
            background: "none",
            border: "none",
            fontSize: "18px",
            cursor: "pointer",
            padding: "4px",
          }}
          aria-label="알림"
        >
          🔔
          <span
            style={{
              position: "absolute",
              top: "2px",
              right: "2px",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#EF4444",
              border: "2px solid #fff",
            }}
          />
        </button>
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            backgroundColor: "#E0E7FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            fontWeight: 700,
            color: "#4F46E5",
            cursor: "pointer",
          }}
        >
          김
        </div>
      </div>
    </nav>
  );
}
