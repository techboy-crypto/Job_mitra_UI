import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  IndianRupee,
  Languages,
  MapPin,
  Quote,
  Wrench,
} from "lucide-react";
import { CandidateDetailActions } from "@/components/candidates";
import { Footer, Header } from "@/components/layout";
import { Badge, ButtonLink, CompanyAvatar } from "@/components/ui";
import { PUBLIC_CANDIDATES } from "@/data";
import { getCandidateBySlug } from "@/services";

export function generateStaticParams() {
  return PUBLIC_CANDIDATES.map((candidate) => ({ slug: candidate.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/candidates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const candidate = await getCandidateBySlug(slug);
  if (!candidate) return { title: "Candidate Not Found | JobMitra" };
  return {
    title: `${candidate.name} — ${candidate.headline} | JobMitra`,
    description: candidate.summary,
  };
}

export default async function CandidateDetailPage({
  params,
}: PageProps<"/candidates/[slug]">) {
  const { slug } = await params;
  const candidate = await getCandidateBySlug(slug);
  if (!candidate) notFound();

  const detailRows = [
    { label: "Availability", value: candidate.availability, icon: Clock },
    { label: "Experience", value: `${candidate.experienceYears} years`, icon: Briefcase },
    { label: "Work Model", value: candidate.workModel, icon: Building2 },
    {
      label: "Relocation",
      value: candidate.openToRelocate ? "Open across India" : "Current hub preferred",
      icon: MapPin,
    },
    { label: "Expected CTC", value: candidate.expectedSalary, icon: IndianRupee },
    { label: "Current CTC", value: candidate.currentSalary, icon: IndianRupee },
    { label: "Education", value: candidate.education, icon: GraduationCap },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        {/* Top Profile Header */}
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
              <Link href="/candidates" className="hover:text-blue-600">
                Talent Directory
              </Link>
              <span>/</span>
              <span className="truncate font-semibold text-slate-900">
                {candidate.name}
              </span>
            </nav>

            <div className="rounded-3xl border border-white/90 bg-white/95 p-6 shadow-card sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <CompanyAvatar
                    initials={candidate.initials}
                    color={candidate.accentColor}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="emerald">{candidate.availabilityBadge}</Badge>
                      <Badge variant="blue">{candidate.expertiseFocus}</Badge>
                      <Badge variant="slate">{candidate.workModel}</Badge>
                    </div>

                    <h1 className="mt-3 flex items-center gap-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      <span>{candidate.name}</span>
                      {candidate.isVerified && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-500" />
                      )}
                    </h1>
                    <p className="mt-1 text-sm font-medium text-slate-700 sm:text-base">
                      {candidate.headline}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-slate-500 sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-emerald-500" />
                        {candidate.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 text-blue-500" />
                        {candidate.currentCompany}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                        <Clock className="h-4 w-4 text-blue-600" />
                        {candidate.availability}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <CandidateDetailActions candidate={candidate} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Profile Details */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-6 lg:col-span-8">
                {/* Summary + Highlights */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-slate-900">
                    Professional Summary
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {candidate.summary}
                  </p>

                  {candidate.highlights.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {candidate.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl border border-blue-100 bg-blue-50/55 p-4"
                        >
                          <p className="font-heading text-xl font-extrabold text-blue-700">
                            {item.metric}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {item.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Case Studies / Work Showcase */}
                {candidate.caseStudies.length > 0 && (
                  <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                    <h2 className="font-heading text-xl font-bold text-slate-900">
                      Key Projects &amp; Impact
                    </h2>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {candidate.caseStudies.map((cs) => (
                        <article
                          key={cs.title}
                          className="rounded-2xl border border-slate-200/75 bg-slate-50/75 p-5"
                        >
                          <Badge variant="emerald">{cs.tag}</Badge>
                          <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                            {cs.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {cs.summary}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills & Toolbox */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-slate-900">
                    Skills &amp; Toolchain
                  </h2>
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Core Skills
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {candidate.skills.map((skill) => (
                        <Badge key={skill} variant="blue">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <Wrench className="h-3.5 w-3.5" />
                      Tools &amp; Platforms
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {candidate.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* References */}
                {candidate.references.length > 0 && (
                  <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                    <h2 className="font-heading text-xl font-bold text-slate-900">
                      Endorsements &amp; References
                    </h2>
                    <div className="mt-4 space-y-4">
                      {candidate.references.map((ref) => (
                        <blockquote
                          key={ref.author}
                          className="rounded-2xl border border-slate-100 bg-slate-50/75 p-5"
                        >
                          <Quote className="h-5 w-5 text-blue-500/60" />
                          <p className="mt-2 text-sm leading-relaxed text-slate-700">
                            &ldquo;{ref.quote}&rdquo;
                          </p>
                          <footer className="mt-3 text-xs font-bold text-slate-900">
                            {ref.author}{" "}
                            <span className="font-medium text-slate-500">
                              · {ref.role}
                            </span>
                          </footer>
                        </blockquote>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sidebar */}
              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    Candidate Snapshot
                  </h3>
                  <dl className="mt-4 divide-y divide-slate-100">
                    {detailRows.map((row) => {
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
                  <h3 className="inline-flex items-center gap-2 font-heading text-base font-bold text-slate-900">
                    <Languages className="h-4 w-4 text-emerald-500" />
                    Languages &amp; Industry Focus
                  </h3>
                  <p className="mt-2 text-xs text-slate-500">
                    Primary Sector:{" "}
                    <span className="font-semibold text-slate-800">
                      {candidate.industryFocus}
                    </span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {candidate.languages.map((lang) => (
                      <Badge key={lang} variant="slate">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-5">
                    <ButtonLink href="/candidates" variant="outline" fullWidth pill>
                      Back to Talent Directory
                    </ButtonLink>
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
