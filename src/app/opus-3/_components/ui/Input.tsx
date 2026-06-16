"use client";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, style, ...rest }: InputProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: "#374151",
          }}
        >
          {label}
        </label>
      )}
      <input
        style={{
          padding: "10px 14px",
          fontSize: "14px",
          border: `1.5px solid ${error ? "#EF4444" : "#E5E7EB"}`,
          borderRadius: "10px",
          outline: "none",
          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          backgroundColor: "#fff",
          color: "#1F2937",
          ...style,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = error ? "#EF4444" : "#4F46E5";
          e.currentTarget.style.boxShadow = error
            ? "0 0 0 3px rgba(239,68,68,0.1)"
            : "0 0 0 3px rgba(79,70,229,0.1)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = error ? "#EF4444" : "#E5E7EB";
          e.currentTarget.style.boxShadow = "none";
        }}
        {...rest}
      />
      {error && (
        <span style={{ fontSize: "12px", color: "#EF4444" }}>{error}</span>
      )}
    </div>
  );
}

/* ── Select ── */
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, options, style, ...rest }: SelectProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label
          style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}
        >
          {label}
        </label>
      )}
      <select
        style={{
          padding: "10px 14px",
          fontSize: "14px",
          border: "1.5px solid #E5E7EB",
          borderRadius: "10px",
          outline: "none",
          backgroundColor: "#fff",
          color: "#1F2937",
          cursor: "pointer",
          transition: "border-color 0.2s ease",
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%236B7280' viewBox='0 0 16 16'%3E%3Cpath d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          paddingRight: "36px",
          ...style,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "#4F46E5";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "#E5E7EB";
        }}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
