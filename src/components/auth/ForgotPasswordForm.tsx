"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, RotateCcw } from "lucide-react";
import { Button, FormField, Input, Tabs } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { UserRole } from "@/types";

export function ForgotPasswordForm() {
  const { showToast } = usePortalState();
  const [role, setRole] = useState<UserRole>("candidate");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid registered email address.");
      return;
    }

    setError("");
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSentEmail(email.trim());
      showToast(
        `Demo reset instructions prepared for ${email.trim()}.`,
        "success"
      );
    }, 300);
  };

  if (sentEmail) {
    return (
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-elevated sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </span>

        <h2 className="mt-4 font-heading text-2xl font-bold text-slate-900">
          Check your email inbox
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          In a connected environment, password recovery instructions would be
          sent to <span className="font-bold text-slate-900">{sentEmail}</span>{" "}
          ({role === "employer" ? "Employer Account" : "Job Seeker Account"}).
        </p>

        <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-xs leading-relaxed text-blue-900">
          Frontend demo note: No actual email is dispatched and no permanent
          password token is stored. Django REST auth will power recovery links
          in the backend integration phase.
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={role === "employer" ? "/employer/login" : "/login"}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Sign In
          </Link>
          <Button
            type="button"
            variant="outline"
            pill
            onClick={() => {
              setSentEmail(null);
              setEmail("");
            }}
          >
            <RotateCcw className="h-4 w-4" />
            Try Another Email
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-elevated sm:p-8">
      <h2 className="font-heading text-2xl font-bold text-slate-900">
        Reset your password
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Select your account type and enter the email address you registered with.
      </p>

      <div className="mt-5">
        <Tabs
          items={[
            { id: "candidate", label: "Job Seeker" },
            { id: "employer", label: "Employer" },
          ]}
          activeId={role}
          onChange={(val) => {
            setRole(val as UserRole);
            setError("");
          }}
          className="w-full justify-center"
        />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <FormField
          label={role === "employer" ? "Registered Work Email" : "Registered Email"}
          htmlFor="forgot-email"
          error={error}
          required
        >
          <Input
            id="forgot-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={
              role === "employer"
                ? "careers@yourcompany.in"
                : "you@example.in"
            }
            hasError={Boolean(error)}
            leftIcon={<Mail className="h-4 w-4" />}
          />
        </FormField>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={submitting}
        >
          Send Reset Link (Demo)
        </Button>
      </form>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
        <Link
          href={role === "employer" ? "/employer/login" : "/login"}
          className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign In
        </Link>
        <Link href="/help" className="font-medium text-slate-500 hover:text-slate-800">
          Need help? Visit Support
        </Link>
      </div>
    </div>
  );
}
