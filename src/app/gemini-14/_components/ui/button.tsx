import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}) => {
  return (
    <button
      className={twMerge(
        clsx(
          "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          // Variant styles
          {
            "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm border border-indigo-600":
              variant === "primary",
            "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 border border-zinc-200/50":
              variant === "secondary",
            "bg-transparent text-zinc-700 hover:text-zinc-900 border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50/50":
              variant === "outline",
            "bg-transparent text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50":
              variant === "ghost",
            "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200":
              variant === "danger",
          },
          // Size styles
          {
            "text-xs px-3 py-1.5 rounded-none": size === "sm",
            "text-sm px-4.5 py-2.5 rounded-none": size === "md",
            "text-base px-6 py-3 rounded-none": size === "lg",
          }
        ),
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
