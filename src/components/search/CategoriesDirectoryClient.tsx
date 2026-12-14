"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Input, Tabs } from "@/components/ui";
import { getPortalIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { IndustrySector, JobCategory } from "@/types";

interface CategoriesDirectoryClientProps {
  categories: JobCategory[];
  industries: IndustrySector[];
}

export function CategoriesDirectoryClient({
  categories,
  industries,
}: CategoriesDirectoryClientProps) {
  const [tab, setTab] = useState<"roles" | "industries">("roles");
  const [query, setQuery] = useState("");

  const q = query.toLowerCase().trim();

  const filteredCategories = useMemo(
    () =>
      categories.filter(
        (cat) =>
          !q ||
          cat.name.toLowerCase().includes(q) ||
          cat.description.toLowerCase().includes(q) ||
          cat.popularRoles.some((r) => r.toLowerCase().includes(q))
      ),
    [categories, q]
  );

  const filteredIndustries = useMemo(
    () =>
      industries.filter(
        (ind) => !q || ind.name.toLowerCase().includes(q)
      ),
    [industries, q]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card sm:flex-row sm:items-center">
        <Tabs
          items={[
            { id: "roles", label: "Job Categories", count: categories.length },
            { id: "industries", label: "Industry Sectors", count: industries.length },
          ]}
          activeId={tab}
          onChange={(id) => setTab(id as "roles" | "industries")}
        />

        <div className="w-full sm:w-80">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter category, role, or sector..."
            aria-label="Filter categories or industries"
          />
        </div>
      </div>

      {tab === "roles" ? (
        filteredCategories.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((cat) => {
              const Icon = getPortalIcon(cat.iconName);
              return (
                <article
                  key={cat.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl",
                          cat.accentBg,
                          cat.accentColor
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                        {cat.openJobs.toLocaleString("en-IN")} open roles
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading text-lg font-bold text-slate-900">
                      <Link
                        href={`/jobs?category=${encodeURIComponent(cat.name)}`}
                        className="hover:text-blue-600"
                      >
                        {cat.name}
                      </Link>
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {cat.description}
                    </p>

                    <div className="mt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Popular Roles
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {cat.popularRoles.map((role) => (
                          <Link
                            key={role}
                            href={`/jobs?q=${encodeURIComponent(role)}`}
                            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                          >
                            {role}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={`/jobs?category=${encodeURIComponent(cat.name)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      Explore {cat.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              No job categories matched &ldquo;{query}&rdquo;.
            </p>
          </div>
        )
      ) : filteredIndustries.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredIndustries.map((ind) => {
            const Icon = getPortalIcon(ind.iconName);
            return (
              <Link
                key={ind.id}
                href={`/jobs?industry=${encodeURIComponent(ind.name)}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate font-heading text-base font-bold text-slate-900 group-hover:text-blue-600">
                      {ind.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-emerald-600">
                      {ind.openJobs.toLocaleString("en-IN")} open roles
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:translate-x-1 group-hover:text-blue-600" />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            No industry sectors matched &ldquo;{query}&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
