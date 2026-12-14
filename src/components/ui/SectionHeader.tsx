import React from "react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowVariant?: BadgeVariant;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowVariant = "blue",
  title,
  highlight,
  subtitle,
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCentered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className={cn(isCentered ? "mx-auto max-w-2xl" : "max-w-2xl")}>
        {eyebrow && (
          <Badge variant={eyebrowVariant} className="mb-3">
            {eyebrow}
          </Badge>
        )}
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}{" "}
          {highlight && <span className="text-blue-600">{highlight}</span>}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <div className={cn(isCentered ? "mt-1" : "shrink-0")}>{action}</div>
      )}
    </div>
  );
}
