"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BellRing,
  Briefcase,
  CheckCircle2,
  PlusCircle,
  Users,
} from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { LOCATIONS } from "@/data";

const EMPLOYER_STEPS = [
  {
    icon: PlusCircle,
    title: "Publish Structured Listings",
    detail: "Share role responsibilities, LPA salary ranges, and work mode clearly.",
  },
  {
    icon: Users,
    title: "Shortlist Verified Applicants",
    detail: "Filter applicants cleanly by notice period, skills match, and city preference.",
  },
  {
    icon: Briefcase,
    title: "Manage Interviews in One Place",
    detail: "Track shortlisted, rejected, and scheduled candidates smoothly.",
  },
];

export function EmployerCtaAndAlertsSection() {
  const { showToast } = usePortalState();
  const [email, setEmail] = useState("");
  const [preferredCity, setPreferredCity] = useState("Bengaluru");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      showToast("Please enter a valid email address for job alerts.", "warning");
      return;
    }
    setSubscribed(true);
    showToast(
      `Demo alert preference set for ${preferredCity} openings (${email.trim()}).`,
      "success"
    );
    setEmail("");
  };

  return (
    <>
      {/* Employer Recruitment CTA */}
      <section className="relative overflow-hidden bg-slate-900 py-14 text-white sm:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                For Startups, Enterprises &amp; Recruiters
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                Ready to Hire India&apos;s{" "}
                <span className="text-emerald-400">Next Top Performer?</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Create your verified employer workspace on JobMitra, publish open
                roles in minutes, and collaborate across shortlists and interview
                schedules without friction.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href="/employer/jobs/new" variant="emerald" size="lg" pill>
                  Post a Job Free
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  href="/pricing"
                  variant="outline"
                  size="lg"
                  pill
                  className="border-slate-600 bg-slate-800/80 text-white hover:bg-slate-800"
                >
                  View Hiring Plans
                </ButtonLink>
                <ButtonLink
                  href="/employer/dashboard"
                  variant="ghost"
                  size="lg"
                  pill
                  className="text-slate-200 hover:bg-slate-800 hover:text-white"
                >
                  Employer Dashboard
                </ButtonLink>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-6">
              {EMPLOYER_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-800/65 p-5 backdrop-blur-xs"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                        Step 0{index + 1}
                      </p>
                      <h3 className="mt-0.5 font-heading text-base font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Instant Job Alerts & Newsletter Strip */}
      <section className="bg-subscribe-gradient border-t border-blue-100 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white bg-white/95 p-6 shadow-card sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-lg">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                  <BellRing className="h-4 w-4" />
                  Weekly Career Digest
                </div>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Get Matching Jobs Delivered Early
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Preview weekly alerts for verified openings in your target Indian
                  city or remote roles (interactive frontend demo).
                </p>
              </div>

              <form
                onSubmit={handleSubscribe}
                className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto"
              >
                <select
                  aria-label="Preferred hiring hub"
                  value={preferredCity}
                  onChange={(e) => setPreferredCity(e.target.value)}
                  className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 focus:border-blue-400 focus:bg-white focus:outline-none"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.city}>
                      {loc.city}
                    </option>
                  ))}
                </select>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for job alerts"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none sm:w-60"
                />
                <Button type="submit" variant="primary" className="shrink-0">
                  Subscribe Alerts
                </Button>
              </form>
            </div>

            {subscribed && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Demo job alert preview active for {preferredCity}. You can also
                  manage saved alerts anytime in Candidate Dashboard.
                </span>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
