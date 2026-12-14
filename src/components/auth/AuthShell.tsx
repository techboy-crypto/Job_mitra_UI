import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Footer, Header } from "@/components/layout";
import { Badge } from "@/components/ui";
import type { UserRole } from "@/types";

interface AuthShellProps {
  audience: UserRole;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  highlights: string[];
  switchPrompt: string;
  switchLinkLabel: string;
  switchHref: string;
  children: React.ReactNode;
}

export function AuthShell({
  audience,
  eyebrow,
  title,
  highlight,
  subtitle,
  highlights,
  switchPrompt,
  switchLinkLabel,
  switchHref,
  children,
}: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="bg-hero-gradient relative flex-1 overflow-hidden py-10 sm:py-14 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-blue-500/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-emerald-500/8 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Value Column */}
            <div className="space-y-6 lg:col-span-5">
              <Badge variant={audience === "employer" ? "blue" : "emerald"}>
                <ShieldCheck className="h-3.5 w-3.5" />
                {eyebrow}
              </Badge>

              <div>
                <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  {title} <span className="text-blue-600">{highlight}</span>
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {subtitle}
                </p>
              </div>

              <ul className="space-y-3 rounded-3xl border border-white/90 bg-white/85 p-5 shadow-card backdrop-blur-xs sm:p-6">
                {highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-slate-700 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50/75 px-4 py-3 text-xs">
                <span className="font-medium text-slate-700">{switchPrompt}</span>
                <Link
                  href={switchHref}
                  className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-700"
                >
                  {switchLinkLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Form Container */}
            <div className="lg:col-span-7">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
