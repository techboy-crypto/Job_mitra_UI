import Link from "next/link";
import { ArrowRight, IndianRupee, MapPin } from "lucide-react";
import { ButtonLink, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { LocationCity } from "@/types";

interface LocationsSectionProps {
  locations: LocationCity[];
}

export function LocationsSection({ locations }: LocationsSectionProps) {
  return (
    <section className="border-t border-slate-100 bg-slate-50/75 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pan-India Corridors"
          eyebrowVariant="emerald"
          title="Jobs by"
          highlight="Location"
          subtitle="Discover opportunities across India's flagship metro tech centers as well as fully remote distributed squads."
          action={
            <ButtonLink href="/locations" variant="outline" size="sm" pill>
              All Locations
              <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((loc) => (
            <Link
              key={loc.id}
              href={`/jobs?location=${encodeURIComponent(loc.city)}`}
              className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-blue-200"
            >
              {/* Clean gradient city banner */}
              <div
                className={cn(
                  "flex items-center justify-between bg-gradient-to-r px-5 py-4 text-white",
                  loc.gradientClass
                )}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
                    {loc.state}
                  </p>
                  <h3 className="mt-0.5 truncate font-heading text-lg font-extrabold text-white">
                    {loc.city}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs transition-transform group-hover:scale-105">
                  <MapPin className="h-5 w-5" />
                </span>
              </div>

              <div className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700">
                    {loc.openJobs.toLocaleString("en-IN")} Open Jobs
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <IndianRupee className="h-3.5 w-3.5 text-blue-600" />
                    {loc.averagePackageLpa.replace("₹", "")}
                  </span>
                </div>

                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {loc.tagline}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {loc.topIndustries.map((industry) => (
                    <span
                      key={industry}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                    >
                      {industry}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-3 text-xs font-bold text-blue-600">
                  <span>Explore {loc.city} Roles</span>
                  <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
