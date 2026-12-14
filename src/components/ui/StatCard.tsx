import React from "react";
import { cn } from "@/lib/utils";

type StatTone = "purple" | "orange" | "blue" | "teal";

const TONE_CLASSES: Record<StatTone, string> = {
  purple: "bg-gradient-to-br from-violet-600 to-purple-500",
  orange: "bg-gradient-to-br from-orange-500 to-amber-500",
  blue: "bg-gradient-to-br from-blue-600 to-sky-500",
  teal: "bg-gradient-to-br from-cyan-500 to-emerald-500",
};

interface StatCardProps {
  label: string;
  value: string | number;
  tone?: StatTone;
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  tone = "blue",
  icon,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3.5 rounded-2xl p-5 text-white shadow-card",
        TONE_CLASSES[tone],
        className
      )}
    >
      {icon && (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white">
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase leading-snug tracking-wide text-white/85">
          {label}
        </p>
        <p className="mt-1 font-heading text-2xl font-bold leading-none">
          {value}
        </p>
      </div>
    </div>
  );
}
