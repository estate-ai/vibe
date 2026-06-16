"use client";
import React from "react";

interface Tab {
  key: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeKey: string;
  onChange: (key: string) => void;
}

export default function Tabs({ tabs, activeKey, onChange }: TabsProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "4px",
        backgroundColor: "#F3F4F6",
        borderRadius: "12px",
        padding: "4px",
      }}
    >
      {tabs.map((tab) => {
        const active = tab.key === activeKey;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "10px 16px",
              fontSize: "13px",
              fontWeight: active ? 700 : 500,
              color: active ? "#1F2937" : "#6B7280",
              backgroundColor: active ? "#fff" : "transparent",
              border: "none",
              borderRadius: "9px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: active
                ? "0 1px 3px rgba(0,0,0,0.08)"
                : "none",
            }}
          >
            {tab.icon && <span>{tab.icon}</span>}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
