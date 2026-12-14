import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GraduationCap,
} from "lucide-react";
import { JobCard } from "@/components/jobs";
import { Badge, ButtonLink } from "@/components/ui";
import type { Job } from "@/types";

interface FresherOpportunitiesSectionProps {
  fresherJobs: Job[];
}

const FRESHER_HIGHLIGHTS = [
  "Zero placement charges — always free for graduates",
  "Clear ₹ LPA CTC & monthly internship stipends upfront",
  "Direct entry-level tracks for 2025 & 2026 batches",
  "Built-in ATS resume builder tailored for campus & off-campus roles",
];

export function FresherOpportunitiesSection({
  fresherJobs,
}: FresherOpportunitiesSectionProps) {
  return (
    <section className="bg-listing-hero border-y border-blue-100/80 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Launchpad Panel */}
          <div className="rounded-3xl border border-white/90 bg-white/95 p-6 shadow-card sm:p-7 lg:col-span-4">
            <Badge variant="emerald">
              <GraduationCap className="h-3.5 w-3.5" />
              0-1 Years · Campus &amp; Off-Campus
            </Badge>

            <h2 className="mt-4 font-heading text-2xl font-extrabold leading-tight text-slate-900">
              Career Opportunities for{" "}
              <span className="text-emerald-600">Freshers</span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Start strong with trainee software, analyst, operations, and paid
              PPO internship roles designed specifically for recent graduates.
            </p>

            <ul className="mt-5 space-y-2.5">
              {FRESHER_HIGHLIGHTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs font-medium text-slate-700 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-2.5">
              <ButtonLink
                href="/jobs?fresher=true"
                variant="emerald"
                fullWidth
                pill
              >
                Explore All Fresher Jobs
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink
                href="/candidate/resume/builder"
                variant="outline"
                fullWidth
                pill
              >
                <FileText className="h-4 w-4" />
                Create Fresher Resume
              </ButtonLink>
            </div>
          </div>

          {/* Right Fresher Jobs 2x2 Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-8">
            {fresherJobs.slice(0, 4).map((job) => (
              <JobCard key={job.id} job={job} variant="grid" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
