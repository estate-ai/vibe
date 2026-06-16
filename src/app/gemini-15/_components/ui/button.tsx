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
          "inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/25 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          // Variant styles
          {
            "bg-blue-600 text-white hover:bg-blue-700 shadow-sm border border-blue-600/50":
              variant === "primary",
            "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 border border-zinc-200":
              variant === "secondary",
            "bg-white text-zinc-700 hover:text-zinc-900 border border-zinc-200 hover:bg-zinc-50":
              variant === "outline",
            "bg-transparent text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/60":
              variant === "ghost",
            "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200":
              variant === "danger",
          },
          // Size styles
          {
            "text-xs px-3.5 py-2": size === "sm",
            "text-sm px-4.5 py-2.5": size === "md",
            "text-base px-6 py-3": size === "lg",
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
