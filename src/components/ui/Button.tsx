import Link from "next/link";
import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "emerald"
  | "outline"
  | "secondary"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-600/20 border border-blue-600",
  emerald:
    "bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm shadow-emerald-500/25 border border-emerald-500",
  outline:
    "bg-white text-blue-600 border border-blue-600/75 hover:bg-blue-50",
  secondary:
    "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200/80",
  ghost:
    "bg-transparent text-slate-600 border border-transparent hover:bg-slate-100 hover:text-slate-900",
  danger:
    "bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2.5",
};

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export interface ButtonProps
  extends SharedButtonProps,
    React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  pill = false,
  fullWidth = false,
  isLoading = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-55 cursor-pointer",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        pill ? "rounded-full" : "rounded-xl",
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

export interface ButtonLinkProps extends SharedButtonProps {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  pill = false,
  fullWidth = false,
  onClick,
  className,
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        pill ? "rounded-full" : "rounded-xl",
        fullWidth && "w-full",
        className
      )}
    >
      {children}
    </Link>
  );
}
