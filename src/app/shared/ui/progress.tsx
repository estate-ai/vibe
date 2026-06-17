import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const progressVariants = cva("relative w-full overflow-hidden rounded-full", {
  variants: {
    variant: {
      shadcn: "bg-primary/20 h-2",
      default: "bg-muted h-1.5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const progressIndicatorVariants = cva("bg-primary h-full", {
  variants: {
    variant: {
      shadcn: "w-full flex-1 transition-all",
      default: "rounded-full transition-all duration-300",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function Progress({
  className,
  indicatorClassName,
  variant = "default",
  value = 0,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariants> & {
    indicatorClassName?: string;
    value?: number;
  }) {
  const normalizedValue = Math.min(100, Math.max(0, value));

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={normalizedValue}
      className={cn(progressVariants({ variant }), className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          progressIndicatorVariants({ variant }),
          indicatorClassName,
        )}
        style={
          variant === "shadcn"
            ? { transform: `translateX(-${100 - normalizedValue}%)` }
            : { width: `${normalizedValue}%` }
        }
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress, progressVariants };
