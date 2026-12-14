import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  MapPin,
  PlusCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SearchBar } from "@/components/search";
import { Badge, ButtonLink } from "@/components/ui";
import { CATEGORIES, COMPANIES, JOBS, LOCATIONS } from "@/data";

const TRENDING_SEARCHES = [
  { label: "React & Next.js", href: "/jobs?q=React" },
  { label: "Python / Django", href: "/jobs?q=Django" },
  { label: "Fresher (0-1 yrs)", href: "/jobs?fresher=true" },
  { label: "Remote India", href: "/jobs?location=Remote%20(Pan-India)" },
  { label: "Product Designer", href: "/jobs?q=Designer" },
];

export function HeroSection() {
  const totalOpenRoles = LOCATIONS.reduce((sum, loc) => sum + loc.openJobs, 0);
  const topHubs = LOCATIONS.slice(0, 3);
  const verifiedEmployersCount = COMPANIES.filter((c) => c.isVerified).length;
  const featuredFresherRole = JOBS.find((job) => job.isFresherFriendly);

  return (
    <section className="bg-hero-gradient relative overflow-hidden border-b border-slate-100 py-12 sm:py-16 lg:py-20">
      {/* Subtle decorative radial highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-blue-500/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-emerald-500/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="min-w-0 lg:col-span-7">
            <Badge variant="emerald" className="px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              India&apos;s Career &amp; Verified Hiring Platform
            </Badge>

            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Find Work That Moves Your{" "}
              <span className="text-blue-600">Career Forward</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore transparent INR CTC packages, verified Indian startups and
              Global Capability Centres, dedicated fresher tracks, and direct
              recruiter shortlisting across {LOCATIONS.length} talent hubs.
            </p>

            {/* Trending Quick Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Trending:
              </span>
              {TRENDING_SEARCHES.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/jobs" variant="primary" size="lg" pill>
                Explore All Jobs
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/employer/jobs/new" variant="outline" size="lg" pill>
                <PlusCircle className="h-4 w-4" />
                For Employers: Post a Job
              </ButtonLink>
            </div>
          </div>

          {/* Right Portal Live Overview Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-elevated backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm font-bold text-slate-900">
                      India Hiring Pulse
                    </h2>
                    <p className="text-xs text-slate-500">
                      Live roles, verified employers &amp; INR bands
                    </p>
                  </div>
                </div>
                <Badge variant="blue">{CATEGORIES.length} Domains</Badge>
              </div>

              {/* 3 Portal Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-2xl bg-slate-50 p-3 text-center">
                  <p className="font-heading text-lg font-extrabold text-slate-900 sm:text-xl">
                    {totalOpenRoles.toLocaleString("en-IN")}+
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                    Openings
                  </p>
                </div>
                <div className="rounded-2xl bg-blue-50/70 p-3 text-center">
                  <p className="font-heading text-lg font-extrabold text-blue-700 sm:text-xl">
                    {verifiedEmployersCount}/{COMPANIES.length}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600">
                    Verified Orgs
                  </p>
                </div>
                <div className="rounded-2xl bg-emerald-50/80 p-3 text-center">
                  <p className="font-heading text-lg font-extrabold text-emerald-700 sm:text-xl">
                    ₹0 Fee
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600">
                    For Candidates
                  </p>
                </div>
              </div>

              {/* Top Hiring Cities */}
              <div className="mt-4 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Most Active City Corridors
                </p>
                {topHubs.map((hub) => (
                  <Link
                    key={hub.id}
                    href={`/jobs?location=${encodeURIComponent(hub.city)}`}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {hub.city}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          Avg {hub.averagePackageLpa}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-blue-600 shadow-xs">
                      {hub.openJobs.toLocaleString("en-IN")} jobs
                    </span>
                  </Link>
                ))}
              </div>

              {/* Fresher Track Spotlight */}
              {featuredFresherRole && (
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Fresher Spotlight
                    </div>
                    <p className="mt-0.5 truncate text-xs font-bold text-slate-900">
                      {featuredFresherRole.title}
                    </p>
                    <p className="truncate text-[11px] text-slate-600">
                      {featuredFresherRole.companyName} · {featuredFresherRole.salaryDisplay}
                    </p>
                  </div>
                  <Link
                    href="/jobs?fresher=true"
                    className="shrink-0 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    Explore
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Job Search Bar */}
        <div className="mt-9 sm:mt-11">
          <SearchBar />
        </div>

        {/* Dual Action Banner Inspired by Reference Portal Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-white/90 p-5 shadow-card sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-slate-900">
                  Build an ATS-Ready Resume
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Craft your profile, upload PDF versions, and track applications in one place.
                </p>
              </div>
            </div>
            <ButtonLink
              href="/candidate/resume/builder"
              variant="outline"
              size="sm"
              pill
              className="shrink-0"
            >
              Resume Builder
            </ButtonLink>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl bg-slate-900 p-5 text-white shadow-card sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                <Building2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-white">
                  Hiring for Your Team?
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Post roles in 2 minutes, shortlist applicants, and schedule interviews smoothly.
                </p>
              </div>
            </div>
            <ButtonLink
              href="/employer/jobs/new"
              variant="emerald"
              size="sm"
              pill
              className="shrink-0"
            >
              <Briefcase className="h-3.5 w-3.5" />
              Post a Job
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
