import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "warm" | "green" | "outline";
  children: ReactNode;
};

export function Badge({
  className,
  tone = "neutral",
  children,
  ...props
}: BadgeProps) {
  const styles = {
    neutral: "bg-zinc-100 text-zinc-700",
    warm: "bg-[#efe4d1] text-zinc-800",
    green: "bg-emerald-100 text-emerald-700",
    outline: "border border-zinc-200 bg-white text-zinc-600",
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        styles,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

