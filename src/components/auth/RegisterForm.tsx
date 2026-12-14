"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  ImagePlus,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { Button, ButtonLink, FormField, Input, Select, Tabs } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { LOCATIONS } from "@/data";
import { normalizeBackendRole } from "@/lib/utils";
import { registerEmployee, registerJobSeeker } from "@/services";
import type { BackendUserDto, EmployeeTeamSize, UserRole } from "@/types";

interface RegisterFormProps {
  defaultRole?: UserRole;
}

const TEAM_SIZE_OPTIONS: Array<{ value: EmployeeTeamSize; label: string }> = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "51-200", label: "51-200 employees" },
  { value: "201-500", label: "201-500 employees" },
  { value: "501-1000", label: "501-1000 employees" },
  { value: "1000+", label: "1000+ employees" },
];

const DESIRED_ROLE_SUGGESTIONS = [
  "Full Stack Developer",
  "Frontend Engineer (React / Next.js)",
  "Python / Django Backend Developer",
  "Product / UI/UX Designer",
  "Data Analyst / Scientist",
  "Graduate Software Trainee",
];

export function RegisterForm({ defaultRole = "candidate" }: RegisterFormProps) {
  const { setAuthSession, showToast } = usePortalState();
  const [role, setRole] = useState<UserRole>(defaultRole);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Shared credentials & phone
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  // Job Seeker fields (/register/job-seeker/)
  const [currentRole, setCurrentRole] = useState("");
  const [desiredRole, setDesiredRole] = useState("");
  const [currentCity, setCurrentCity] = useState("");
  const [preferredCity, setPreferredCity] = useState("");
  const [profileImage, setProfileImage] = useState<File | null>(null);

  // Employee / Employer fields (/register/employee/)
  const [companyName, setCompanyName] = useState("");
  const [designation, setDesignation] = useState("");
  const [teamSize, setTeamSize] = useState<EmployeeTeamSize | "">("");
  const [hqCity, setHqCity] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [companyLogo, setCompanyLogo] = useState<File | null>(null);

  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [registeredResult, setRegisteredResult] = useState<{
    message: string;
    user: BackendUserDto;
    companyName?: string;
  } | null>(null);

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field] && !prev.form) return prev;
      const next = { ...prev };
      delete next[field];
      delete next.form;
      return next;
    });
  };

  const handleRoleSwitch = (nextRole: string) => {
    if (submitting) return;
    setRole(nextRole as UserRole);
    setErrors({});
    setRegisteredResult(null);
  };

  const validateClientForm = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (!username.trim()) {
      nextErrors.username = "Username is required.";
    } else if (!/^[a-zA-Z0-9@.+-_]+$/.test(username.trim())) {
      nextErrors.username =
        "Username may only contain letters, numbers, and @/./+/-/_ characters.";
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    if (phone.trim() && !/^\d{10}$/.test(phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit mobile number (numbers only).";
    }

    if (role === "candidate") {
      if (!currentRole.trim()) {
        nextErrors.current_role = "Current role or status is required.";
      } else if (currentRole.trim().length > 64) {
        nextErrors.current_role = "Must be 64 characters or fewer.";
      }

      if (!desiredRole.trim()) {
        nextErrors.desired_role = "Desired role is required.";
      } else if (desiredRole.trim().length > 64) {
        nextErrors.desired_role = "Must be 64 characters or fewer.";
      }

      if (!currentCity.trim()) {
        nextErrors.current_city = "Current city is required.";
      } else if (currentCity.trim().length > 64) {
        nextErrors.current_city = "Must be 64 characters or fewer.";
      }

      if (!preferredCity.trim()) {
        nextErrors.preferred_city = "Preferred city is required.";
      } else if (preferredCity.trim().length > 64) {
        nextErrors.preferred_city = "Must be 64 characters or fewer.";
      }
    } else {
      if (!companyName.trim()) {
        nextErrors.company_name = "Company name is required.";
      }
      if (hqCity.trim().length > 100) {
        nextErrors.hq_city = "HQ city must be 100 characters or fewer.";
      }
      if (
        companyWebsite.trim() &&
        !/^https?:\/\/.+\..+/.test(companyWebsite.trim())
      ) {
        nextErrors.company_website =
          "Enter a valid website URL starting with https:// or http://.";
      }
    }

    if (!agreed) {
      nextErrors.agreed = "Please accept the Terms of Service and Privacy Policy.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const clientErrors = validateClientForm();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const res =
      role === "candidate"
        ? await registerJobSeeker({
            username,
            email,
            password,
            phone,
            profile_image: profileImage,
            current_role: currentRole,
            desired_role: desiredRole,
            current_city: currentCity,
            preferred_city: preferredCity,
          })
        : await registerEmployee({
            username,
            email,
            password,
            company_name: companyName,
            phone,
            team_size: teamSize,
            hq_city: hqCity,
            designation,
            company_website: companyWebsite,
            company_address: companyAddress,
            company_logo: companyLogo,
          });

    setSubmitting(false);

    if (!res.ok || !res.data) {
      const nextErrors: Record<string, string> = {};
      const fieldErrors = res.error?.fieldErrors;
      const unmappedMessages: string[] = [];

      const knownFields = new Set([
        "username",
        "email",
        "password",
        "phone",
        "profile_image",
        "current_role",
        "desired_role",
        "current_city",
        "preferred_city",
        "company_name",
        "designation",
        "team_size",
        "hq_city",
        "company_website",
        "company_address",
        "company_logo",
      ]);

      if (fieldErrors) {
        for (const [key, messages] of Object.entries(fieldErrors)) {
          if (messages.length === 0) continue;
          if (knownFields.has(key)) {
            nextErrors[key] = messages[0];
          } else {
            unmappedMessages.push(messages[0]);
          }
        }
      }

      if (unmappedMessages.length > 0) {
        nextErrors.form = unmappedMessages[0];
      } else if (!res.error?.fieldErrors) {
        nextErrors.form =
          res.error?.message ?? "Registration failed. Please try again.";
      } else if (Object.keys(nextErrors).length > 0 && res.error?.message) {
        nextErrors.form = res.error.message;
      }

      setErrors(nextErrors);
      showToast(
        nextErrors.form ?? "Please fix the highlighted fields.",
        "warning"
      );
      return;
    }

    const { user, tokens } = res.data;
    const isEmployee = normalizeBackendRole(user.user_type) === "employer";

    setAuthSession(user, tokens, isEmployee ? companyName.trim() : undefined);

    const successMessage =
      res.message ??
      (isEmployee
        ? "Employee registered successfully"
        : "Job Seeker registered successfully");

    setRegisteredResult({
      message: successMessage,
      user,
      companyName: isEmployee ? companyName.trim() : undefined,
    });
    showToast(successMessage, "success");
  };

  if (registeredResult) {
    const isEmployee =
      normalizeBackendRole(registeredResult.user.user_type) === "employer";
    return (
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-elevated sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </span>

        <h3 className="mt-4 font-heading text-2xl font-bold text-slate-900">
          {registeredResult.message}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Your{" "}
          <span className="font-semibold text-slate-900">
            {isEmployee ? "Employer / Employee" : "Job Seeker"}
          </span>{" "}
          account has been created on the JobMitra backend.
        </p>

        <div className="mt-5 space-y-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/55 p-4 text-xs sm:text-sm">
          {registeredResult.companyName && (
            <p className="text-slate-700">
              <span className="font-semibold text-slate-900">Company:</span>{" "}
              {registeredResult.companyName}
            </p>
          )}
          <p className="text-slate-700">
            <span className="font-semibold text-slate-900">Username:</span>{" "}
            {registeredResult.user.username}
          </p>
          <p className="text-slate-700">
            <span className="font-semibold text-slate-900">Email:</span>{" "}
            {registeredResult.user.email}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ButtonLink
            href={isEmployee ? "/employer/dashboard" : "/candidate/dashboard"}
            variant={isEmployee ? "primary" : "emerald"}
            pill
          >
            Go to {isEmployee ? "Employer" : "Candidate"} Dashboard
          </ButtonLink>
          <Button
            type="button"
            variant="outline"
            pill
            onClick={() => {
              setRegisteredResult(null);
              setPassword("");
              setAgreed(false);
            }}
          >
            Register Another Account
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-elevated sm:p-8">
      <h3 className="font-heading text-2xl font-bold text-slate-900">
        Create your free account
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Start as a Job Seeker or Employee / Employer account in seconds.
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
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 sm:text-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{errors.form}</span>
        </div>
      )}

      <datalist id="jobmitra-indian-cities">
        {LOCATIONS.map((loc) => (
          <option key={loc.id} value={loc.city} />
        ))}
      </datalist>
      <datalist id="jobmitra-desired-roles">
        {DESIRED_ROLE_SUGGESTIONS.map((item) => (
          <option key={item} value={item} />
        ))}
      </datalist>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {role === "employer" && (
          <FormField
            label="Company name"
            htmlFor="reg-comp-name"
            error={errors.company_name}
            required
          >
            <Input
              id="reg-comp-name"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                clearFieldError("company_name");
              }}
              placeholder="NavaPay Technologies"
              hasError={Boolean(errors.company_name)}
              leftIcon={<Building2 className="h-4 w-4" />}
            />
          </FormField>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="Username"
            htmlFor="reg-username"
            error={errors.username}
            required
          >
            <Input
              id="reg-username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                clearFieldError("username");
              }}
              placeholder={role === "employer" ? "navapay_hr" : "rohan_sharma"}
              hasError={Boolean(errors.username)}
              leftIcon={<User className="h-4 w-4" />}
            />
          </FormField>

          <FormField
            label={role === "employer" ? "Work email" : "Email address"}
            htmlFor="reg-email"
            error={errors.email}
            required
          >
            <Input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              placeholder={
                role === "employer" ? "talent@company.in" : "rohan@email.in"
              }
              hasError={Boolean(errors.email)}
              leftIcon={<Mail className="h-4 w-4" />}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="Password"
            htmlFor="reg-password"
            error={errors.password}
            hint="Minimum 8 characters"
            required
          >
            <Input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearFieldError("password");
              }}
              placeholder="Min 8 characters"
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

          <FormField
            label="Mobile number"
            htmlFor="reg-phone"
            error={errors.phone}
            hint="Optional · 10 digits"
          >
            <Input
              id="reg-phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/[^\d]/g, ""));
                clearFieldError("phone");
              }}
              placeholder="9845012345"
              hasError={Boolean(errors.phone)}
              leftIcon={<Phone className="h-4 w-4" />}
            />
          </FormField>
        </div>

        {role === "candidate" ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                label="Current role"
                htmlFor="reg-current-role"
                error={errors.current_role}
                required
              >
                <Input
                  id="reg-current-role"
                  maxLength={64}
                  value={currentRole}
                  onChange={(e) => {
                    setCurrentRole(e.target.value);
                    clearFieldError("current_role");
                  }}
                  placeholder="Student / Frontend Engineer"
                  hasError={Boolean(errors.current_role)}
                  leftIcon={<Briefcase className="h-4 w-4" />}
                />
              </FormField>

              <FormField
                label="Desired role"
                htmlFor="reg-desired-role"
                error={errors.desired_role}
                required
              >
                <Input
                  id="reg-desired-role"
                  list="jobmitra-desired-roles"
                  maxLength={64}
                  value={desiredRole}
                  onChange={(e) => {
                    setDesiredRole(e.target.value);
                    clearFieldError("desired_role");
                  }}
                  placeholder="Full Stack Developer"
                  hasError={Boolean(errors.desired_role)}
                  leftIcon={<Briefcase className="h-4 w-4" />}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                label="Current city"
                htmlFor="reg-current-city"
                error={errors.current_city}
                required
              >
                <Input
                  id="reg-current-city"
                  list="jobmitra-indian-cities"
                  maxLength={64}
                  value={currentCity}
                  onChange={(e) => {
                    setCurrentCity(e.target.value);
                    clearFieldError("current_city");
                  }}
                  placeholder="Bengaluru"
                  hasError={Boolean(errors.current_city)}
                  leftIcon={<MapPin className="h-4 w-4" />}
                />
              </FormField>

              <FormField
                label="Preferred city"
                htmlFor="reg-preferred-city"
                error={errors.preferred_city}
                required
              >
                <Input
                  id="reg-preferred-city"
                  list="jobmitra-indian-cities"
                  maxLength={64}
                  value={preferredCity}
                  onChange={(e) => {
                    setPreferredCity(e.target.value);
                    clearFieldError("preferred_city");
                  }}
                  placeholder="Bengaluru / Remote"
                  hasError={Boolean(errors.preferred_city)}
                  leftIcon={<MapPin className="h-4 w-4" />}
                />
              </FormField>
            </div>

            <FormField
              label="Profile photo (optional)"
              htmlFor="reg-profile-image"
              error={errors.profile_image}
            >
              <div className="flex items-center gap-2">
                <label
                  htmlFor="reg-profile-image"
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 transition-colors hover:border-blue-400 hover:bg-blue-50/40"
                >
                  <ImagePlus className="h-4 w-4 shrink-0 text-blue-500" />
                  <span className="truncate">
                    {profileImage ? profileImage.name : "Upload PNG or JPG photo"}
                  </span>
                </label>
                {profileImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setProfileImage(null);
                      clearFieldError("profile_image");
                    }}
                    className="shrink-0 text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                id="reg-profile-image"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setProfileImage(e.target.files?.[0] ?? null);
                  clearFieldError("profile_image");
                }}
                className="sr-only"
              />
            </FormField>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                label="Your designation"
                htmlFor="reg-designation"
                error={errors.designation}
                hint="Optional"
              >
                <Input
                  id="reg-designation"
                  value={designation}
                  onChange={(e) => {
                    setDesignation(e.target.value);
                    clearFieldError("designation");
                  }}
                  placeholder="Talent Acquisition Lead"
                  hasError={Boolean(errors.designation)}
                  leftIcon={<Briefcase className="h-4 w-4" />}
                />
              </FormField>

              <FormField
                label="Team size"
                htmlFor="reg-team-size"
                error={errors.team_size}
                hint="Optional"
              >
                <Select
                  id="reg-team-size"
                  value={teamSize}
                  hasError={Boolean(errors.team_size)}
                  onChange={(e) => {
                    setTeamSize(e.target.value as EmployeeTeamSize | "");
                    clearFieldError("team_size");
                  }}
                >
                  <option value="">Select team size (optional)</option>
                  {TEAM_SIZE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                label="HQ city"
                htmlFor="reg-hq-city"
                error={errors.hq_city}
                hint="Optional"
              >
                <Input
                  id="reg-hq-city"
                  list="jobmitra-indian-cities"
                  maxLength={100}
                  value={hqCity}
                  onChange={(e) => {
                    setHqCity(e.target.value);
                    clearFieldError("hq_city");
                  }}
                  placeholder="Bengaluru"
                  hasError={Boolean(errors.hq_city)}
                  leftIcon={<MapPin className="h-4 w-4" />}
                />
              </FormField>

              <FormField
                label="Company website"
                htmlFor="reg-comp-web"
                error={errors.company_website}
                hint="Optional"
              >
                <Input
                  id="reg-comp-web"
                  type="url"
                  value={companyWebsite}
                  onChange={(e) => {
                    setCompanyWebsite(e.target.value);
                    clearFieldError("company_website");
                  }}
                  placeholder="https://yourcompany.in"
                  hasError={Boolean(errors.company_website)}
                  leftIcon={<Globe className="h-4 w-4" />}
                />
              </FormField>
            </div>

            <FormField
              label="Office address"
              htmlFor="reg-comp-address"
              error={errors.company_address}
              hint="Optional"
            >
              <Input
                id="reg-comp-address"
                value={companyAddress}
                onChange={(e) => {
                  setCompanyAddress(e.target.value);
                  clearFieldError("company_address");
                }}
                placeholder="100 Feet Road, Indiranagar, Bengaluru"
                hasError={Boolean(errors.company_address)}
                leftIcon={<MapPin className="h-4 w-4" />}
              />
            </FormField>

            <FormField
              label="Company logo (optional)"
              htmlFor="reg-company-logo"
              error={errors.company_logo}
            >
              <div className="flex items-center gap-2">
                <label
                  htmlFor="reg-company-logo"
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 transition-colors hover:border-blue-400 hover:bg-blue-50/40"
                >
                  <ImagePlus className="h-4 w-4 shrink-0 text-blue-500" />
                  <span className="truncate">
                    {companyLogo ? companyLogo.name : "Upload PNG or JPG logo"}
                  </span>
                </label>
                {companyLogo && (
                  <button
                    type="button"
                    onClick={() => {
                      setCompanyLogo(null);
                      clearFieldError("company_logo");
                    }}
                    className="shrink-0 text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                id="reg-company-logo"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setCompanyLogo(e.target.files?.[0] ?? null);
                  clearFieldError("company_logo");
                }}
                className="sr-only"
              />
            </FormField>
          </>
        )}

        <div className="space-y-1 pt-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                clearFieldError("agreed");
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            <span>
              I agree to JobMitra&apos;s{" "}
              <Link href="/faq" className="font-semibold text-blue-600 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/faq" className="font-semibold text-blue-600 hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.agreed && (
            <p className="text-xs font-medium text-rose-600">{errors.agreed}</p>
          )}
        </div>

        <Button
          type="submit"
          variant={role === "employer" ? "primary" : "emerald"}
          fullWidth
          size="lg"
          isLoading={submitting}
          disabled={submitting}
        >
          {role === "employer"
            ? "Create Employee / Employer Account"
            : "Create Job Seeker Account"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          href={role === "employer" ? "/employer/login" : "/login"}
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
