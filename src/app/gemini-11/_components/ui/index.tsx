import React from "react";
import clsx from "clsx";

// Button Component
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "font-mono font-bold tracking-tight uppercase transition-all duration-150 active:translate-y-[1px] cursor-pointer",
          // Sharp edges, thick solid borders
          "rounded-none border-2",
          {
            "bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700": variant === "primary",
            "bg-orange-500 text-white border-orange-500 hover:bg-orange-600 hover:border-orange-600": variant === "accent",
            "bg-white text-black border-black hover:bg-black hover:text-white": variant === "secondary",
            "bg-red-600 text-white border-red-600 hover:bg-red-700 hover:border-red-700": variant === "danger",
            "bg-transparent text-black border-transparent hover:bg-neutral-100": variant === "ghost",
          },
          {
            "px-3 py-1 text-xs": size === "sm",
            "px-5 py-2.5 text-sm": size === "md",
            "px-7 py-3.5 text-base": size === "lg",
          },
          props.disabled && "opacity-40 cursor-not-allowed hover:bg-transparent hover:text-black",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

// Card Component
export const Card = ({
  className,
  children,
  header,
  footer,
  pointColor, // can be a hex or a tailwind color like "bg-blue-600"
}: {
  className?: string;
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  pointColor?: string;
}) => {
  return (
    <div
      className={clsx(
        "bg-white border-2 border-black rounded-none relative flex flex-col justify-between",
        className
      )}
    >
      {pointColor && <div className={clsx("h-1.5 w-full", pointColor)} />}
      {header && (
        <div className="border-b-2 border-black p-4 font-mono font-bold text-sm bg-neutral-50 flex items-center justify-between">
          {header}
        </div>
      )}
      <div className="p-4 flex-1">{children}</div>
      {footer && (
        <div className="border-t-2 border-black p-3 font-mono text-xs bg-neutral-50">
          {footer}
        </div>
      )}
    </div>
  );
};

// Input Component
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={clsx(
          "w-full bg-white border-2 border-black px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600 rounded-none transition-all placeholder-neutral-400",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

// Badge Component
export const Badge = ({
  children,
  variant = "blue",
  className,
}: {
  children: React.ReactNode;
  variant?: "blue" | "orange" | "gray" | "black";
  className?: string;
}) => {
  return (
    <span
      className={clsx(
        "inline-block px-2 py-0.5 text-xs font-mono font-bold tracking-wider rounded-none uppercase border border-black",
        {
          "bg-blue-100 text-blue-900": variant === "blue",
          "bg-orange-100 text-orange-900": variant === "orange",
          "bg-neutral-100 text-neutral-800": variant === "gray",
          "bg-black text-white": variant === "black",
        },
        className
      )}
    >
      {children}
    </span>
  );
};

// Tabs Component
export const Tabs = ({
  tabs,
  activeTab,
  onChange,
  className,
}: {
  tabs: { id: string; label: string }[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}) => {
  return (
    <div className={clsx("flex border-b-2 border-black bg-neutral-100", className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={clsx(
              "px-5 py-2.5 text-xs font-mono font-bold tracking-tight border-r-2 border-black transition-colors focus:outline-none cursor-pointer",
              isActive
                ? "bg-white text-black border-b-2 border-b-white -mb-[2px] font-extrabold"
                : "text-neutral-500 hover:bg-neutral-50"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
