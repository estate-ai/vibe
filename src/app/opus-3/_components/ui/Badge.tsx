"use client";
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  bgColor?: string;
  size?: "sm" | "md";
}

export default function Badge({
  children,
  color = "#4F46E5",
  bgColor,
  size = "sm",
}: BadgeProps) {
  const bg = bgColor || `${color}14`;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: size === "sm" ? "3px 10px" : "5px 14px",
        fontSize: size === "sm" ? "12px" : "13px",
        fontWeight: 600,
        borderRadius: "20px",
        color,
        backgroundColor: bg,
        letterSpacing: "-0.01em",
        lineHeight: 1.5,
      }}
    >
      {children}
    </span>
  );
}
