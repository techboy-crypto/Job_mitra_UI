"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, ShieldAlert } from "lucide-react";
import { Badge, ButtonLink, Input, Tabs } from "@/components/ui";
import { getPortalIcon } from "@/lib/icons";
import type { HelpTopic } from "@/types";

interface HelpCenterClientProps {
  topics: HelpTopic[];
}

export function HelpCenterClient({ topics }: HelpCenterClientProps) {
  const [audience, setAudience] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return topics.filter((topic) => {
      if (audience !== "all" && topic.audience !== audience) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q) ||
        topic.steps.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [topics, audience, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:flex-row sm:items-center">
        <Tabs
          items={[
            { id: "all", label: "All Topics", count: topics.length },
            { id: "Job Seekers", label: "Job Seekers" },
            { id: "Employers", label: "Employers" },
            { id: "Account & Safety", label: "Trust & Safety" },
          ]}
          activeId={audience}
          onChange={setAudience}
        />

        <div className="w-full sm:w-72">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help topic or step..."
            aria-label="Search help center"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((topic) => {
          const Icon = getPortalIcon(topic.iconName);
          return (
            <article
              key={topic.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <Badge variant="emerald">{topic.audience}</Badge>
                </div>

                <h2 className="mt-4 font-heading text-xl font-bold text-slate-900">
                  {topic.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {topic.description}
                </p>

                <ol className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {topic.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[11px] font-bold text-emerald-700">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <Link
                  href={
                    topic.audience === "Employers"
                      ? "/employer/dashboard"
                      : topic.audience === "Account & Safety"
                        ? "/contact"
                        : "/candidate/dashboard"
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  Open Related Workspace
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Candidate Safety Highlight */}
      <div className="rounded-3xl border border-amber-200/80 bg-amber-50/75 p-6 shadow-card sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <ShieldAlert className="mt-1 h-6 w-6 shrink-0 text-amber-600" />
            <div>
              <h3 className="font-heading text-lg font-bold text-amber-950">
                Zero Recruitment Fee Policy
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-amber-900 sm:text-sm">
                JobMitra never permits employers or agencies to ask job seekers
                for interview charges, training deposits, or registration fees.
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Verified company domain badge appears on every vetted employer card
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            <ButtonLink href="/faq" variant="outline" size="sm" pill>
              Browse FAQs
            </ButtonLink>
            <ButtonLink href="/contact" variant="primary" size="sm" pill>
              Report an Issue
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
