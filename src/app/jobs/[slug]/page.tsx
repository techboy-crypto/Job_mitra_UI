import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  IndianRupee,
  Mail,
  MapPin,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { JobCard, JobDetailActions } from "@/components/jobs";
import { Footer, Header } from "@/components/layout";
import {
  Badge,
  ButtonLink,
  CompanyAvatar,
  getJobTypeBadgeVariant,
} from "@/components/ui";
import { JOBS } from "@/data";
import { getCompanyBySlug, getJobBySlug } from "@/services";

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/jobs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) {
    return { title: "Job Not Found | JobMitra" };
  }
  return {
    title: `${job.title} at ${job.companyName} | JobMitra`,
    description: job.summary,
  };
}

export default async function JobDetailPage({
  params,
}: PageProps<"/jobs/[slug]">) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  const company = await getCompanyBySlug(job.companySlug);

  const relatedJobs = JOBS.filter(
    (other) =>
      other.id !== job.id &&
      (other.category === job.category ||
        other.industry === job.industry ||
        other.location === job.location)
  ).slice(0, 3);

  const snapshotRows = [
    { label: "Job Code", value: job.jobCode, icon: Briefcase },
    { label: "Salary Package", value: job.salaryDisplay, icon: IndianRupee },
    { label: "Experience", value: job.experienceLevel, icon: Clock },
    { label: "Work Mode", value: `${job.workMode} (${job.jobType})`, icon: Building2 },
    { label: "Location", value: `${job.location}, ${job.state}`, icon: MapPin },
    { label: "Openings", value: `${job.openings} positions`, icon: Users },
    { label: "Education", value: job.education, icon: GraduationCap },
    { label: "Apply By", value: job.deadline, icon: Calendar },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        {/* Top Job Header Hero */}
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
              <Link href="/jobs" className="hover:text-blue-600">
                Jobs
              </Link>
              <span>/</span>
              <span className="truncate font-semibold text-slate-900">
                {job.title}
              </span>
            </nav>

            <div className="rounded-3xl border border-white/90 bg-white/95 p-6 shadow-card sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <CompanyAvatar
                    initials={job.companyInitials}
                    color={job.companyAccent}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={getJobTypeBadgeVariant(job.jobType)}>
                        {job.jobType}
                      </Badge>
                      <Badge variant="slate">{job.workMode}</Badge>
                      {job.isFresherFriendly && (
                        <Badge variant="emerald">
                          <Sparkles className="h-3 w-3" />
                          Fresher Friendly
                        </Badge>
                      )}
                      {job.isFeatured && <Badge variant="blue">Featured</Badge>}
                    </div>

                    <h1 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
                      {job.title}
                    </h1>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-slate-600">
                      <Link
                        href={`/companies/${job.companySlug}`}
                        className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:underline"
                      >
                        <Building2 className="h-4 w-4" />
                        {job.companyName}
                        {company?.isVerified && (
                          <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        )}
                      </Link>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-emerald-500" />
                        {job.location}, {job.state}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                        <IndianRupee className="h-4 w-4 text-blue-600" />
                        {job.salaryDisplay.replace("₹", "")}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        Posted {job.postedLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <JobDetailActions job={job} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content + Sidebar */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Main Role Description */}
              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-slate-900">
                    Role Overview
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {job.overview}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {job.summary}
                  </p>

                  <div className="mt-8 border-t border-slate-100 pt-7">
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      Key Responsibilities
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {job.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-slate-100 pt-7">
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      Requirements &amp; Qualifications
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {job.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-slate-100 pt-7">
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      Core Skills &amp; Stack
                    </h3>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <Link
                          key={skill}
                          href={`/jobs?q=${encodeURIComponent(skill)}`}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                        >
                          {skill}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-slate-100 pt-7">
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      Benefits &amp; Work Culture
                    </h3>
                    <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {job.benefits.map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/55 px-4 py-3 text-sm font-semibold text-slate-800"
                        >
                          <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Anti-Scam Safety Advisory */}
                <div className="flex items-start gap-4 rounded-2xl border border-amber-200/80 bg-amber-50/75 p-5">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h3 className="font-heading text-sm font-bold text-amber-900">
                      JobMitra Candidate Safety Advisory
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-amber-800">
                      Genuine employers on JobMitra never ask applicants for
                      security deposits, laptop fees, or registration charges. If a
                      listing appears suspicious, report it via{" "}
                      <Link href="/contact" className="font-bold underline">
                        Contact Support
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    Job Snapshot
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
                  <p className="mt-3 text-xs text-slate-500">
                    Working hours: <span className="font-semibold text-slate-700">{job.workingHours}</span>
                  </p>
                </div>

                {/* Recruiter & Company Summary */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <div className="flex items-center gap-3.5">
                    <CompanyAvatar
                      initials={job.companyInitials}
                      color={job.companyAccent}
                      size="md"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate font-heading text-base font-bold text-slate-900">
                        {job.companyName}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {company?.industry ?? job.industry} ·{" "}
                        {company?.teamSizeLabel ?? "Hiring Team"}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {company?.tagline ??
                      `${job.companyName} is actively hiring across Indian engineering and business hubs.`}
                  </p>

                  <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs">
                    <p className="font-semibold text-slate-700">
                      Hiring Contact: {job.recruiterName}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-slate-500">
                      <Mail className="h-3.5 w-3.5 text-blue-500" />
                      <span>{job.recruiterEmail}</span>
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <ButtonLink
                      href={`/companies/${job.companySlug}`}
                      variant="outline"
                      fullWidth
                      pill
                    >
                      View Company Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </ButtonLink>
                    <ButtonLink
                      href={`/jobs?location=${encodeURIComponent(job.location)}`}
                      variant="ghost"
                      fullWidth
                      pill
                    >
                      More Jobs in {job.location}
                    </ButtonLink>
                  </div>
                </div>
              </aside>
            </div>

            {/* Related Opportunities */}
            {relatedJobs.length > 0 && (
              <div className="mt-14 border-t border-slate-200 pt-10">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-2xl font-extrabold text-slate-900">
                    Related <span className="text-blue-600">Opportunities</span>
                  </h2>
                  <ButtonLink href="/jobs" variant="outline" size="sm" pill>
                    Browse All Jobs
                  </ButtonLink>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {relatedJobs.map((rel) => (
                    <JobCard key={rel.id} job={rel} variant="grid" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
