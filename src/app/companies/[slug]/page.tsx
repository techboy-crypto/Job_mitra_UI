import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { CompanyDetailActions } from "@/components/companies";
import { JobCard } from "@/components/jobs";
import { Footer, Header } from "@/components/layout";
import { Badge, ButtonLink, CompanyAvatar } from "@/components/ui";
import { COMPANIES } from "@/data";
import { getPortalIcon } from "@/lib/icons";
import { getCompanyBySlug, getCompanyJobs } from "@/services";

export function generateStaticParams() {
  return COMPANIES.map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/companies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);
  if (!company) return { title: "Company Not Found | JobMitra" };
  return {
    title: `${company.name} Careers & Open Jobs | JobMitra`,
    description: company.tagline,
  };
}

export default async function CompanyDetailPage({
  params,
}: PageProps<"/companies/[slug]">) {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);
  if (!company) notFound();

  const companyJobs = await getCompanyJobs(company.slug);

  const snapshotRows = [
    { label: "Industry", value: company.industry, icon: Briefcase },
    { label: "Team Size", value: company.teamSizeLabel, icon: Users },
    { label: "Headquarters", value: company.city, icon: MapPin },
    { label: "Work Model", value: company.workModel, icon: Building2 },
    { label: "Founded", value: `${company.foundedYear}`, icon: Calendar },
    { label: "Momentum", value: company.growthHighlight, icon: TrendingUp },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        {/* Top Company Hero */}
        <section className="bg-listing-hero border-b border-blue-100/80 py-9 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600"
            >
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              <span>/</span>
              <Link href="/companies" className="hover:text-blue-600">
                Companies
              </Link>
              <span>/</span>
              <span className="truncate font-semibold text-slate-900">
                {company.name}
              </span>
            </nav>

            <div className="rounded-3xl border border-white/90 bg-white/95 p-6 shadow-card sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <CompanyAvatar
                    initials={company.initials}
                    color={company.accentColor}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {company.isVerified && (
                        <Badge variant="blue">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified Employer
                        </Badge>
                      )}
                      <Badge variant="emerald">{company.workModel}</Badge>
                      <Badge variant="amber">
                        <Star className="h-3 w-3 fill-current" />
                        {company.rating.toFixed(1)} Workplace Score
                      </Badge>
                    </div>

                    <h1 className="mt-3 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {company.name}
                    </h1>
                    <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                      {company.tagline}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-slate-500 sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-emerald-500" />
                        {company.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-blue-500" />
                        {company.size}
                      </span>
                      <span>
                        {company.followersCount.toLocaleString("en-IN")} Followers
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <CompanyDetailActions
                    company={company}
                    openJobsCount={companyJobs.length || company.openJobsCount}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Profile + Open Positions */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-8 lg:col-span-8">
                {/* About & Values */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-slate-900">
                    About {company.name}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {company.about.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-slate-100 pt-6">
                    <h3 className="font-heading text-base font-bold text-slate-900">
                      Core Values &amp; Focus Areas
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {company.values.map((val) => (
                        <Badge key={val} variant="blue">
                          {val}
                        </Badge>
                      ))}
                      {company.tags.map((tag) => (
                        <Badge key={tag} variant="slate">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Employee Perks */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-slate-900">
                    Benefits &amp; Culture Highlights
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {company.perks.map((perk) => {
                      const Icon = getPortalIcon(perk.iconName);
                      return (
                        <div
                          key={perk.title}
                          className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <Icon className="h-5 w-5" />
                          </span>
                          <h3 className="mt-3 font-heading text-sm font-bold text-slate-900">
                            {perk.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {perk.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Open Positions */}
                <div id="open-positions" className="scroll-mt-24 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-heading text-2xl font-extrabold text-slate-900">
                      Open Roles at{" "}
                      <span className="text-blue-600">{company.name}</span>
                    </h2>
                    <ButtonLink href="/jobs" variant="outline" size="sm" pill>
                      All JobMitra Roles
                    </ButtonLink>
                  </div>

                  {companyJobs.length > 0 ? (
                    <div className="space-y-4">
                      {companyJobs.map((job) => (
                        <JobCard key={job.id} job={job} variant="list" />
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                      <p className="text-sm text-slate-600">
                        All sample positions for this profile are currently filled.
                        Follow {company.name} for future role notifications.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Sidebar */}
              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    Company Snapshot
                  </h3>
                  <dl className="mt-4 divide-y divide-slate-100">
                    {snapshotRows.map((row) => {
                      const Icon = row.icon;
                      return (
                        <div
                          key={row.label}
                          className="flex items-start justify-between gap-3 py-3 text-xs sm:text-sm"
                        >
                          <dt className="flex items-center gap-2 text-slate-500">
                            <Icon className="h-4 w-4 shrink-0 text-blue-500" />
                            <span>{row.label}</span>
                          </dt>
                          <dd className="text-right font-semibold text-slate-900">
                            {row.value}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    Hiring Departments &amp; Offices
                  </h3>
                  <p className="mt-2 text-xs text-slate-500">
                    Headquarters: {company.headquarters}
                  </p>
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Indian Office Hubs
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {company.offices.map((office) => (
                        <Link
                          key={office}
                          href={`/jobs?location=${encodeURIComponent(office)}`}
                          className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          {office}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Teams
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {company.departments.map((dept) => (
                        <span
                          key={dept}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {dept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    Official Channels
                  </h3>
                  <div className="mt-4 space-y-2.5 text-xs text-slate-600 sm:text-sm">
                    <p className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4 shrink-0 text-blue-500" />
                      <span className="truncate">{company.website}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-blue-500" />
                      <span className="truncate">{company.email}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{company.phone}</span>
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
