"use client";
import React from "react";

interface CardProps {
  children: React.ReactNode;
  hoverable?: boolean;
  padding?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  className?: string;
}

export default function Card({
  children,
  hoverable = false,
  padding = "24px",
  style,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      style={{
        backgroundColor: "#fff",
        borderRadius: "16px",
        padding,
        border: "1px solid #F3F4F6",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)",
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: onClick ? "pointer" : "default",
        ...(hoverable
          ? {}
          : {}),
        ...style,
      }}
      onMouseEnter={(e) => {
        if (hoverable || onClick) {
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 8px 25px rgba(0,0,0,0.08), 0 4px 10px rgba(0,0,0,0.04)";
          (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
        }
      }}
      onMouseLeave={(e) => {
        if (hoverable || onClick) {
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)";
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        }
      }}
    >
      {children}
    </div>
  );
}
