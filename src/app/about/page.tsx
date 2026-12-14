import type { Metadata } from "next";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
  IndianRupee,
  MapPin,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { Footer, Header } from "@/components/layout";
import { PageHero } from "@/components/shared";
import { Badge, ButtonLink, CompanyAvatar } from "@/components/ui";
import { CATEGORIES, COMPANIES, JOBS, LOCATIONS } from "@/data";
import { getTestimonials } from "@/services";

export const metadata: Metadata = {
  title: "About JobMitra — India's Career & Hiring Platform",
  description:
    "Learn how JobMitra brings salary transparency, employer verification, and faster shortlisting to Indian job seekers and hiring teams.",
};

const CORE_PILLARS = [
  {
    title: "Employer Verification",
    description:
      "Every hiring organization passes domain and identity checks before publishing openings on JobMitra.",
    icon: ShieldCheck,
    accent: "bg-blue-50 text-blue-600",
  },
  {
    title: "Upfront CTC Clarity",
    description:
      "No hidden salary guesswork — listings share clear INR LPA bands or monthly internship stipends.",
    icon: IndianRupee,
    accent: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Campus & Fresher Focus",
    description:
      "Dedicated 0–1 year track pairing verified fresher openings with a structured single-column ATS resume builder.",
    icon: GraduationCap,
    accent: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Pan-India + Remote Access",
    description:
      "From Bengaluru, Mumbai, Delhi NCR, Hyderabad, and Pune to remote distributed squads across Tier-2 cities.",
    icon: MapPin,
    accent: "bg-amber-50 text-amber-600",
  },
];

export default async function AboutPage() {
  const testimonials = await getTestimonials();
  const totalHubOpenings = LOCATIONS.reduce((sum, loc) => sum + loc.openJobs, 0);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About JobMitra" },
          ]}
          eyebrow="Our Mission Across India"
          eyebrowVariant="emerald"
          title="Building Honest Hiring Between"
          highlight="Builders & Teams"
          subtitle="JobMitra bridges high-intent Indian candidates, college graduates, and verified hiring organizations through structured skills matching and transparent compensation."
        />

        {/* Platform Stats Strip */}
        <section className="border-b border-slate-200/70 bg-white py-10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center">
              <p className="font-heading text-2xl font-extrabold text-blue-600 sm:text-3xl">
                {totalHubOpenings.toLocaleString("en-IN")}+
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Active Career Opportunities
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center">
              <p className="font-heading text-2xl font-extrabold text-emerald-600 sm:text-3xl">
                {COMPANIES.length} Featured
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Verified Anchor Employers
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center">
              <p className="font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {CATEGORIES.length} Streams
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Tech, Design, Data &amp; Ops
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center">
              <p className="font-heading text-2xl font-extrabold text-blue-600 sm:text-3xl">
                {JOBS.filter((j) => j.isFresherFriendly).length} Tracks
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Live Graduate &amp; Fresher Roles
              </p>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="blue">How We Operate</Badge>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Why Candidates &amp; Recruiters Choose JobMitra
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${pillar.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-base font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Dual Workflow Breakdown */}
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-slate-900">
                    For Job Seekers &amp; Freshers
                  </h3>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-slate-700">
                  {[
                    "Build a single-column ATS resume or manage role-specific PDF uploads.",
                    "Filter verified openings by exact LPA band, notice friendliness, and city.",
                    "Track every round from application submission to scheduled Google Meet loops.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <ButtonLink href="/jobs" variant="primary" pill>
                    Explore Open Roles
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-card sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white">
                    For Hiring Managers &amp; Startups
                  </h3>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-slate-300">
                  {[
                    "Publish structured requisitions showcasing engineering culture and perks.",
                    "Rank incoming applicants by skills match, expected CTC, and notice period.",
                    "Manage shortlisted queues, feedback notes, and panel interviews cleanly.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/employer/jobs/new" variant="emerald" pill>
                    Post a Job Free
                  </ButtonLink>
                  <ButtonLink
                    href="/pricing"
                    variant="outline"
                    pill
                    className="border-slate-600 bg-slate-800 text-white hover:bg-slate-700"
                  >
                    View Hiring Plans
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-slate-200/80 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">
              Stories from Our Community
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {testimonials.map((t) => (
                <article
                  key={t.id}
                  className="rounded-3xl border border-slate-200/75 bg-slate-50/75 p-6"
                >
                  <Quote className="h-5 w-5 text-blue-500/60" />
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-3 pt-2">
                    <CompanyAvatar
                      initials={t.initials}
                      color={t.accentColor}
                      size="sm"
                    />
                    <div>
                      <p className="font-heading text-sm font-bold text-slate-900">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {t.role} · {t.company} ({t.city})
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
