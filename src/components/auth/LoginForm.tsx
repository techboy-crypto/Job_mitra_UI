"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Button, FormField, Input, Tabs } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { normalizeBackendRole } from "@/lib/utils";
import { loginUser } from "@/services";
import type { UserRole } from "@/types";

interface LoginFormProps {
  defaultRole?: UserRole;
}

export function LoginForm({ defaultRole = "candidate" }: LoginFormProps) {
  const router = useRouter();
  const { setAuthSession, showToast } = usePortalState();
  const [role, setRole] = useState<UserRole>(defaultRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    form?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleRoleSwitch = (next: string) => {
    setRole(next as UserRole);
    setErrors({});
  };

  const validate = () => {
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!password) {
      nextErrors.password = "Please enter your password.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    const res = await loginUser({ email, password });
    setSubmitting(false);

    if (!res.ok || !res.data) {
      const nextErrors: { email?: string; password?: string; form?: string } = {};
      const fieldErrors = res.error?.fieldErrors;
      if (fieldErrors?.email?.[0]) nextErrors.email = fieldErrors.email[0];
      if (fieldErrors?.password?.[0]) nextErrors.password = fieldErrors.password[0];
      if (fieldErrors?.non_field_errors?.[0]) {
        nextErrors.form = fieldErrors.non_field_errors[0];
      } else if (!nextErrors.email && !nextErrors.password) {
        nextErrors.form = res.error?.message ?? "Unable to sign in.";
      }
      setErrors(nextErrors);
      showToast(nextErrors.form ?? "Sign in failed.", "warning");
      return;
    }

    const { user, tokens } = res.data;
    setAuthSession(user, tokens);

    const isEmployee = normalizeBackendRole(user.user_type) === "employer";
    showToast(
      res.message ?? `Signed in as ${user.username}.`,
      "success"
    );
    router.push(isEmployee ? "/employer/dashboard" : "/candidate/dashboard");
  };

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-elevated sm:p-8">
      <h3 className="font-heading text-2xl font-bold text-slate-900">
        Sign in to JobMitra
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Sign in with your Job Seeker or Employee / Employer email and password.
      </p>

      <div className="mt-5">
        <Tabs
          items={[
            { id: "candidate", label: "Job Seeker" },
            { id: "employer", label: "Employee / Employer" },
          ]}
          activeId={role}
          onChange={handleRoleSwitch}
          className="w-full justify-center"
        />
      </div>

      {errors.form && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{errors.form}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <FormField
          label={role === "employer" ? "Work Email" : "Email Address"}
          htmlFor="login-email"
          error={errors.email}
          required
        >
          <Input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: undefined, form: undefined }));
            }}
            placeholder={
              role === "employer" ? "talent@company.in" : "rohan@email.in"
            }
            hasError={Boolean(errors.email)}
            leftIcon={<Mail className="h-4 w-4" />}
          />
        </FormField>

        <FormField
          label="Password"
          htmlFor="login-password"
          error={errors.password}
          required
        >
          <Input
            id="login-password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((prev) => ({
                ...prev,
                password: undefined,
                form: undefined,
              }));
            }}
            placeholder="Enter your password"
            hasError={Boolean(errors.password)}
            leftIcon={<Lock className="h-4 w-4" />}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
          />
        </FormField>

        <div className="flex items-center justify-between text-xs">
          <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            Keep me signed in
          </label>
          <Link
            href="/forgot-password"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          fullWidth
          size="lg"
          isLoading={submitting}
          disabled={submitting}
        >
          Sign In to Dashboard
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        New to JobMitra?{" "}
        <Link
          href={role === "employer" ? "/employer/register" : "/register"}
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Create a free account
        </Link>
      </p>
    </div>
  );
}
