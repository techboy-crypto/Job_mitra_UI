"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, IndianRupee, MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Job, LocationCity } from "@/types";

interface LocationsDirectoryClientProps {
  locations: LocationCity[];
  jobs: Job[];
}

export function LocationsDirectoryClient({
  locations,
  jobs,
}: LocationsDirectoryClientProps) {
  const [query, setQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<"all" | "metros" | "remote">("all");

  const filteredLocations = useMemo(() => {
    const q = query.toLowerCase().trim();
    return locations.filter((loc) => {
      const isRemote = loc.slug === "remote-india";
      if (regionFilter === "remote" && !isRemote) return false;
      if (regionFilter === "metros" && isRemote) return false;
      if (!q) return true;
      return (
        loc.city.toLowerCase().includes(q) ||
        loc.state.toLowerCase().includes(q) ||
        loc.topIndustries.some((ind) => ind.toLowerCase().includes(q))
      );
    });
  }, [locations, query, regionFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card sm:flex-row sm:items-center">
        <div className="inline-flex flex-wrap gap-1 rounded-2xl bg-slate-100 p-1">
          {(
            [
              { id: "all", label: "All Hubs" },
              { id: "metros", label: "Indian Metro Cities" },
              { id: "remote", label: "Remote Only" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRegionFilter(item.id)}
              className={cn(
                "rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                regionFilter === item.id
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-80">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city, state, or industry..."
            aria-label="Filter Indian job locations"
          />
        </div>
      </div>

      {filteredLocations.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredLocations.map((loc) => {
            const matchingJobs = jobs.filter(
              (job) =>
                job.location.toLowerCase().includes(loc.city.toLowerCase()) ||
                (loc.slug === "remote-india" && job.workMode === "Remote")
            );

            return (
              <article
                key={loc.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200"
              >
                <div>
                  <div
                    className={cn(
                      "flex items-center justify-between bg-gradient-to-r px-5 py-4 text-white",
                      loc.gradientClass
                    )}
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
                        {loc.state}
                      </p>
                      <h2 className="mt-0.5 font-heading text-xl font-extrabold text-white">
                        {loc.city}
                      </h2>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
                      <MapPin className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700">
                        <Briefcase className="h-3.5 w-3.5" />
                        {loc.openJobs.toLocaleString("en-IN")} Open Jobs
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                        <IndianRupee className="h-3.5 w-3.5 text-blue-600" />
                        {loc.averagePackageLpa.replace("₹", "")}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {loc.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {loc.topIndustries.map((ind) => (
                        <span
                          key={ind}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>

                    {matchingJobs.length > 0 && (
                      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Sample Live Roles
                        </p>
                        {matchingJobs.slice(0, 2).map((job) => (
                          <Link
                            key={job.id}
                            href={`/jobs/${job.slug}`}
                            className="block truncate text-xs font-semibold text-slate-700 hover:text-blue-600"
                          >
                            • {job.title} ({job.companyName})
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
                  <Link
                    href={`/jobs?location=${encodeURIComponent(loc.city)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                  >
                    View All {loc.city} Openings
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
            No locations matched &ldquo;{query}&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
