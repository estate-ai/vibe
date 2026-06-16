import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={twMerge(
          clsx(
            'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
            {
              // Primary: Flat Indigo-600 background, crisp white text
              'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800': variant === 'primary',
              // Secondary: Flat zinc-100 background, zinc-900 text
              'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 active:bg-zinc-300': variant === 'secondary',
              // Outline: Clean border, transparent background, text-zinc-800
              'border border-zinc-200 bg-transparent text-zinc-800 hover:bg-zinc-50 active:bg-zinc-100': variant === 'outline',
              // Ghost: No border or background
              'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 active:bg-zinc-100': variant === 'ghost',
            },
            {
              'px-3 py-1.5 text-xs rounded-md': size === 'sm',
              'px-4 py-2 text-sm rounded-md': size === 'md',
              'px-6 py-3 text-base rounded-md': size === 'lg',
            },
            {
              'w-full': fullWidth,
            }
          ),
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
