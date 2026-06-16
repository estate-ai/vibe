import {
  cloneElement,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "./cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "soft" | "ghost";
  asChild?: boolean;
  children: ReactNode;
};

export function Button({
  className,
  variant = "solid",
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const styles = {
    solid: "bg-zinc-950 text-white hover:bg-zinc-800",
    soft: "bg-[#efe4d1] text-zinc-950 hover:bg-[#e6d7bc]",
    ghost: "bg-transparent text-zinc-700 hover:bg-zinc-100",
  }[variant];

  const baseClassName = cn(
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2",
    styles,
    className,
  );

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string }>;
    return cloneElement(child, {
      className: cn(baseClassName, child.props.className),
    });
  }

  return (
    <button className={baseClassName} {...props}>
      {children}
    </button>
  );
}
