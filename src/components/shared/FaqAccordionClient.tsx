"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, HelpCircle, Search } from "lucide-react";
import { Badge, ButtonLink, Input, Tabs } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

interface FaqAccordionClientProps {
  faqs: FaqItem[];
}

export function FaqAccordionClient({ faqs }: FaqAccordionClientProps) {
  const [group, setGroup] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string>(faqs[0]?.id ?? "");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return faqs.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      );
    });
  }, [faqs, group, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:flex-row sm:items-center">
        <Tabs
          items={[
            { id: "all", label: "All Questions", count: faqs.length },
            {
              id: "Job Seekers",
              label: "Job Seekers",
              count: faqs.filter((f) => f.group === "Job Seekers").length,
            },
            {
              id: "Employers & Posting",
              label: "Employers",
              count: faqs.filter((f) => f.group === "Employers & Posting").length,
            },
            {
              id: "Payments & Billing",
              label: "Billing & GST",
              count: faqs.filter((f) => f.group === "Payments & Billing").length,
            },
          ]}
          activeId={group}
          onChange={setGroup}
        />

        <div className="w-full sm:w-72">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FAQ topic..."
            aria-label="Search FAQs"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((item) => {
            const expanded = openId === item.id;
            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-2xl border bg-white transition-colors shadow-card",
                  expanded ? "border-blue-200" : "border-slate-200/80"
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenId(expanded ? "" : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <div className="space-y-1">
                    <Badge variant="blue">{item.group}</Badge>
                    <h2 className="font-heading text-base font-bold text-slate-900 sm:text-lg">
                      {item.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-slate-400 transition-transform",
                      expanded && "rotate-180 text-blue-600"
                    )}
                  />
                </button>

                {expanded && (
                  <div className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
          <HelpCircle className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 font-heading text-base font-bold text-slate-900">
            No matching questions found
          </p>
        </div>
      )}

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-card sm:flex-row sm:items-center">
        <div>
          <h3 className="font-heading text-lg font-bold text-slate-900">
            Still need direct assistance?
          </h3>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Explore step-by-step troubleshooting guides or contact our Bengaluru support desk.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <ButtonLink href="/help" variant="outline" size="sm" pill>
            Help Guides
          </ButtonLink>
          <ButtonLink href="/contact" variant="primary" size="sm" pill>
            Contact Support
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
