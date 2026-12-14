"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: "pills" | "underline";
  className?: string;
}

export function Tabs({
  items,
  activeId,
  onChange,
  variant = "pills",
  className,
}: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        variant === "pills"
          ? "inline-flex flex-wrap items-center gap-1 rounded-2xl bg-slate-100 p-1"
          : "flex flex-wrap items-center gap-5 border-b border-slate-200",
        className
      )}
    >
      {items.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              "inline-flex items-center gap-2 text-sm font-semibold transition-all cursor-pointer",
              variant === "pills"
                ? cn(
                    "rounded-xl px-4 py-2",
                    active
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )
                : cn(
                    "border-b-2 pb-3 -mb-px",
                    active
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  )
            )}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  active
                    ? "bg-blue-50 text-blue-600"
                    : "bg-slate-200/70 text-slate-600"
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
