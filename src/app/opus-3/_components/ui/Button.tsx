"use client";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "accent";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "background-color: #4F46E5; color: #fff; border: none; box-shadow: 0 1px 3px rgba(79,70,229,0.3);",
  secondary:
    "background-color: #fff; color: #1F2937; border: 1.5px solid #E5E7EB;",
  ghost:
    "background-color: transparent; color: #6B7280; border: none;",
  danger:
    "background-color: #EF4444; color: #fff; border: none;",
  accent:
    "background-color: #F59E0B; color: #fff; border: none; box-shadow: 0 1px 3px rgba(245,158,11,0.3);",
};

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: "6px 14px", fontSize: "13px", borderRadius: "8px" },
  md: { padding: "10px 20px", fontSize: "14px", borderRadius: "10px" },
  lg: { padding: "14px 28px", fontSize: "16px", borderRadius: "12px" },
};

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  loading,
  fullWidth,
  children,
  style,
  disabled,
  ...rest
}: ButtonProps) {
  // Parse the variant style string into an object
  const parsedVariant: React.CSSProperties = {};
  variantStyles[variant].split(";").forEach((rule) => {
    const [prop, val] = rule.split(":").map((s) => s.trim());
    if (!prop || !val) return;
    const camelProp = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    (parsedVariant as React.CSSProperties & Record<string, string>)[camelProp] = val;
  });

  return (
    <button
      disabled={disabled || loading}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        fontWeight: 600,
        cursor: disabled || loading ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "all 0.2s ease",
        width: fullWidth ? "100%" : undefined,
        letterSpacing: "-0.01em",
        ...parsedVariant,
        ...sizeStyles[size],
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
          (e.currentTarget as HTMLElement).style.opacity = "0.9";
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.opacity = disabled ? "0.5" : "1";
      }}
      {...rest}
    >
      {loading ? (
        <span
          style={{
            width: "16px",
            height: "16px",
            border: "2px solid currentColor",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin 0.6s linear infinite",
          }}
        />
      ) : icon ? (
        <span style={{ display: "flex", alignItems: "center" }}>{icon}</span>
      ) : null}
      {children}
    </button>
  );
}
