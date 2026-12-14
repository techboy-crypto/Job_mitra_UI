"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink, SectionHeader } from "@/components/ui";
import { getPortalIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { IndustrySector, JobCategory } from "@/types";

interface PopularCategoriesSectionProps {
  categories: JobCategory[];
  industries: IndustrySector[];
}

export function PopularCategoriesSection({
  categories,
  industries,
}: PopularCategoriesSectionProps) {
  const [activeTab, setActiveTab] = useState<"categories" | "industries">(
    "categories"
  );

  const visibleCategories = categories.slice(0, 8);
  const visibleIndustries = industries.slice(0, 8);

  return (
    <section className="border-b border-slate-100 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse by Specialty"
          title="Popular Job"
          highlight="Categories"
          subtitle="Explore verified openings across engineering, design, analytics, finance, and high-growth business teams."
          action={
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Browse functions or industries"
                className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "categories"}
                  onClick={() => setActiveTab("categories")}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    activeTab === "categories"
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  By Role ({categories.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "industries"}
                  onClick={() => setActiveTab("industries")}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    activeTab === "industries"
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  By Industry ({industries.length})
                </button>
              </div>
              <ButtonLink href="/categories" variant="outline" size="sm" pill>
                All Categories
                <ArrowRight className="h-3.5 w-3.5" />
              </ButtonLink>
            </div>
          }
        />

        {activeTab === "categories" ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleCategories.map((cat) => {
              const Icon = getPortalIcon(cat.iconName);
              return (
                <Link
                  key={cat.id}
                  href={`/jobs?category=${encodeURIComponent(cat.name)}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-blue-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105",
                          cat.accentBg,
                          cat.accentColor
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                        {cat.openJobs.toLocaleString("en-IN")} jobs
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-base font-bold text-slate-900 group-hover:text-blue-600">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-blue-600">
                    <span className="truncate text-slate-500 font-medium">
                      {cat.popularRoles[0]}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleIndustries.map((ind) => {
              const Icon = getPortalIcon(ind.iconName);
              return (
                <Link
                  key={ind.id}
                  href={`/jobs?industry=${encodeURIComponent(ind.name)}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-blue-200"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-heading text-sm font-bold text-slate-900 group-hover:text-blue-600">
                        {ind.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-emerald-600">
                        {ind.openJobs.toLocaleString("en-IN")} Active Roles
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
