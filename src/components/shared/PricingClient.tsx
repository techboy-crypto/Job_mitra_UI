"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Minus, Sparkles } from "lucide-react";
import {
  Badge,
  Button,
  ButtonLink,
  FormField,
  Input,
  Modal,
  Tabs,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn, formatInr } from "@/lib/utils";
import type { PackagePlan } from "@/types";

interface PricingClientProps {
  employerPlans: PackagePlan[];
  candidatePlans: PackagePlan[];
}

export function PricingClient({
  employerPlans,
  candidatePlans,
}: PricingClientProps) {
  const { showToast } = usePortalState();
  const [audience, setAudience] = useState<"employer" | "candidate">("employer");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [selectedPlan, setSelectedPlan] = useState<PackagePlan | null>(null);
  const [contactEmail, setContactEmail] = useState("");
  const [gstNumber, setGstNumber] = useState("");

  const plans = audience === "employer" ? employerPlans : candidatePlans;

  const handlePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.includes("@")) {
      showToast("Please enter a valid work or personal email address.", "warning");
      return;
    }
    const chosenName = selectedPlan?.name ?? "Plan";
    setSelectedPlan(null);
    setContactEmail("");
    setGstNumber("");
    showToast(
      `Demo request submitted for ${chosenName} (${billing}). Billing integration happens in backend phase.`,
      "success"
    );
  };

  return (
    <div className="space-y-10">
      {/* Controls Strip */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card md:flex-row">
        <Tabs
          items={[
            { id: "employer", label: "For Employers & Recruiters", count: employerPlans.length },
            { id: "candidate", label: "For Job Seekers", count: candidatePlans.length },
          ]}
          activeId={audience}
          onChange={(id) => setAudience(id as "employer" | "candidate")}
        />

        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              billing === "monthly"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              billing === "annual"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <span>Annual</span>
            <span className="rounded-full bg-emerald-400/25 px-2 py-0.5 text-[10px] font-bold">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Plan Cards */}
      <div
        className={cn(
          "grid grid-cols-1 gap-6 md:grid-cols-2",
          audience === "employer" ? "lg:grid-cols-4" : "lg:grid-cols-3"
        )}
      >
        {plans.map((plan) => {
          const price =
            billing === "annual" ? plan.annualPriceInr : plan.monthlyPriceInr;

          return (
            <article
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1",
                plan.isPopular
                  ? "border-blue-500 ring-2 ring-blue-500/15"
                  : "border-slate-200/80"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-heading text-xl font-extrabold text-slate-900">
                    {plan.name}
                  </h2>
                  {plan.isPopular && (
                    <Badge variant="blue">
                      <Sparkles className="h-3 w-3" />
                      Popular
                    </Badge>
                  )}
                  {!plan.isPopular && plan.isCurrent && (
                    <Badge variant="emerald">Active</Badge>
                  )}
                </div>

                <p className="mt-2 min-h-10 text-xs leading-relaxed text-slate-600">
                  {plan.description}
                </p>

                <div className="mt-5 border-b border-slate-100 pb-5">
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-3xl font-extrabold text-slate-900">
                      {price === 0 ? "Free" : formatInr(price)}
                    </span>
                    {price > 0 && (
                      <span className="text-xs font-medium text-slate-500">
                        / month
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-slate-400">
                    {price === 0
                      ? "Forever free core access"
                      : billing === "annual"
                        ? "Billed annually (+ 18% GST invoice)"
                        : "Billed monthly · Cancel anytime"}
                  </p>
                </div>

                <ul className="mt-5 space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat.text}
                      className={cn(
                        "flex items-start gap-2.5 text-xs sm:text-sm",
                        feat.included ? "text-slate-700" : "text-slate-400"
                      )}
                    >
                      {feat.included ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                      )}
                      <span className={cn(!feat.included && "line-through")}>
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Button
                  variant={
                    plan.isCurrent
                      ? "secondary"
                      : plan.isPopular
                        ? "primary"
                        : "outline"
                  }
                  fullWidth
                  pill
                  disabled={plan.isCurrent}
                  onClick={() => setSelectedPlan(plan)}
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {/* GST & Support Footer Card */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-7">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-heading text-base font-bold text-slate-900">
              GST Invoices, Campus Hiring Drives &amp; Custom ATS Integration
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Need custom hiring seats or multi-university placement access across
              India? Our team responds within 1 business day.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <ButtonLink href="/faq" variant="outline" size="sm" pill>
            Billing FAQs
          </ButtonLink>
          <ButtonLink href="/contact" variant="primary" size="sm" pill>
            Talk to Sales
          </ButtonLink>
        </div>
      </div>

      <Modal
        open={Boolean(selectedPlan)}
        onClose={() => setSelectedPlan(null)}
        title={
          selectedPlan
            ? `Select ${selectedPlan.name} (${billing === "annual" ? "Annual" : "Monthly"})`
            : "Select Plan"
        }
        subtitle={selectedPlan?.description}
        size="md"
      >
        <form onSubmit={handlePlanSubmit} className="space-y-4">
          <FormField
            label="Email Address"
            htmlFor="plan-email"
            required
          >
            <Input
              id="plan-email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="hr@yourcompany.in or you@example.com"
            />
          </FormField>

          {audience === "employer" && (
            <FormField
              label="Company GSTIN (Optional)"
              htmlFor="plan-gst"
              hint="Included on tax invoices"
            >
              <Input
                id="plan-gst"
                value={gstNumber}
                onChange={(e) => setGstNumber(e.target.value)}
                placeholder="29ABCDE1234F1Z5"
              />
            </FormField>
          )}

          <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            Frontend demo preview: Razorpay / UPI / Django billing checkout will connect
            in the backend phase.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setSelectedPlan(null)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="emerald" pill>
              Confirm Demo Inquiry
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
