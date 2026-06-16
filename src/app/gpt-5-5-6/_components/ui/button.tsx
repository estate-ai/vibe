import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Tone = "dark" | "light" | "line" | "accent";

const tones: Record<Tone, string> = {
  dark: "border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800",
  light: "border-white bg-white text-zinc-950 hover:bg-zinc-100",
  line: "border-zinc-200 bg-white text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50",
  accent: "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700",
};

export function buttonClass(tone: Tone = "dark", className = "") {
  return [
    "inline-flex h-11 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold transition-colors",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950",
    tones[tone],
    className,
  ].join(" ");
}

export function Button({
  tone = "dark",
  className,
  ...props
}: ComponentPropsWithoutRef<"button"> & { tone?: Tone }) {
  return <button className={buttonClass(tone, className)} {...props} />;
}

export function LinkButton({
  href,
  tone = "dark",
  className,
  children,
}: {
  href: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link className={buttonClass(tone, className)} href={href}>
      {children}
    </Link>
  );
}
