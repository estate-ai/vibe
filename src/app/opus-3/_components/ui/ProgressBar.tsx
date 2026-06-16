"use client";
import React from "react";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: number;
  label?: string;
  showValue?: boolean;
}

export default function ProgressBar({
  value,
  max = 100,
  color = "#4F46E5",
  height = 8,
  label,
  showValue = false,
}: ProgressBarProps) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ width: "100%" }}>
      {(label || showValue) && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "6px",
            fontSize: "13px",
          }}
        >
          {label && (
            <span style={{ fontWeight: 600, color: "#1F2937" }}>{label}</span>
          )}
          {showValue && (
            <span style={{ fontWeight: 600, color }}>{value}%</span>
          )}
        </div>
      )}
      <div
        style={{
          width: "100%",
          height: `${height}px`,
          backgroundColor: "#F3F4F6",
          borderRadius: `${height}px`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            backgroundColor: color,
            borderRadius: `${height}px`,
            transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </div>
    </div>
  );
}
