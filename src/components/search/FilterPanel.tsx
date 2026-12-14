"use client";

import React, { useState } from "react";
import { ChevronDown, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterGroup {
  id: string;
  title: string;
  options: FilterOption[];
  selectedValues: string[];
  onToggle: (value: string) => void;
}

interface FilterPanelProps {
  groups: FilterGroup[];
  onReset: () => void;
  activeCount: number;
  headerSlot?: React.ReactNode;
  className?: string;
}

function FilterGroupsList({
  groups,
  onReset,
  activeCount,
  headerSlot,
}: FilterPanelProps) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-white px-5 py-3.5 shadow-card">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-blue-600" />
          <span className="font-heading text-sm font-bold text-slate-900">
            Filters
          </span>
          {activeCount > 0 && (
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-600">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {headerSlot}

      {groups.map((group) => {
        const isCollapsed = Boolean(collapsed[group.id]);
        return (
          <div
            key={group.id}
            className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-card"
          >
            <button
              type="button"
              onClick={() =>
                setCollapsed((prev) => ({
                  ...prev,
                  [group.id]: !prev[group.id],
                }))
              }
              className="flex w-full items-center justify-between text-left cursor-pointer"
            >
              <h5 className="font-heading text-sm font-bold text-slate-900">
                {group.title}
              </h5>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-slate-400 transition-transform",
                  isCollapsed && "-rotate-90"
                )}
              />
            </button>

            {!isCollapsed && (
              <ul className="mt-4 space-y-3">
                {group.options.map((opt) => {
                  const checked = group.selectedValues.includes(opt.value);
                  return (
                    <li key={opt.value}>
                      <label className="flex cursor-pointer items-center justify-between gap-2 text-sm text-slate-600 hover:text-slate-900">
                        <span className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => group.onToggle(opt.value)}
                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>{opt.label}</span>
                        </span>
                        {typeof opt.count === "number" && (
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-600">
                            {opt.count}
                          </span>
                        )}
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function FilterPanel(props: FilterPanelProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile trigger button */}
      <div className="lg:hidden">
        <Button
          variant="outline"
          fullWidth
          onClick={() => setMobileOpen(true)}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filter Results
          {props.activeCount > 0 ? ` (${props.activeCount})` : ""}
        </Button>
      </div>

      {/* Desktop sidebar */}
      <div className={cn("hidden lg:block", props.className)}>
        <FilterGroupsList {...props} />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-10 flex w-84 max-w-[88vw] flex-col bg-slate-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
              <span className="font-heading text-base font-bold text-slate-900">
                Filter Options
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <FilterGroupsList {...props} />
            </div>
            <div className="border-t border-slate-200 bg-white p-4">
              <Button fullWidth onClick={() => setMobileOpen(false)}>
                Show Results
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
