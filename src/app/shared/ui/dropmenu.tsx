"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { ChevronDownIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

function DropMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropmenu" {...props} />;
}

const dropMenuTriggerVariants = cva(
  "inline-flex items-center justify-center gap-2 border border-input px-3 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        shadcn: "h-9 rounded-md bg-background",
        default: "h-10 rounded-lg bg-card",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function DropMenuTrigger({
  className,
  children,
  variant,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger> &
  VariantProps<typeof dropMenuTriggerVariants>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropmenu-trigger"
      className={cn(dropMenuTriggerVariants({ variant }), className)}
      {...props}
    >
      {children}
      <ChevronDownIcon className="size-4 opacity-50" />
    </DropdownMenuPrimitive.Trigger>
  );
}

const dropMenuContentVariants = cva(
  "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50 border p-1 shadow-md",
  {
    variants: {
      variant: {
        shadcn:
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md",
        default: "min-w-44 overflow-hidden rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function DropMenuContent({
  className,
  variant,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content> &
  VariantProps<typeof dropMenuContentVariants>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropmenu-content"
        sideOffset={sideOffset}
        className={cn(dropMenuContentVariants({ variant }), className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

const dropMenuItemVariants = cva(
  "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center px-2 py-1.5 text-sm select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  {
    variants: {
      variant: {
        shadcn:
          "data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground gap-2 rounded-sm outline-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        default: "rounded-md outline-none",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function DropMenuItem({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> &
  VariantProps<typeof dropMenuItemVariants>) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropmenu-item"
      className={cn(dropMenuItemVariants({ variant }), className)}
      {...props}
    />
  );
}

function DropMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return <DropdownMenuPrimitive.Group data-slot="dropmenu-group" {...props} />;
}

function DropMenuLabel({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label>) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropmenu-label"
      className={cn(
        "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function DropMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropmenu-separator"
      className={cn("bg-border-subtle -mx-1 my-1 h-px", className)}
      {...props}
    />
  );
}

function DropMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropmenu-shortcut"
      className={cn(
        "text-text-subtle ml-auto text-xs tracking-widest",
        className,
      )}
      {...props}
    />
  );
}

export {
  DropMenu,
  DropMenuContent,
  DropMenuGroup,
  DropMenuItem,
  DropMenuLabel,
  DropMenuSeparator,
  DropMenuShortcut,
  DropMenuTrigger,
};
