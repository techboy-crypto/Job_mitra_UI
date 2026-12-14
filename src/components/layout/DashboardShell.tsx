"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SidebarNav } from "./SidebarNav";

interface DashboardShellProps {
  role: "candidate" | "employer";
  title: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardShell({
  role,
  title,
  subtitle,
  headerActions,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const { isSessionReady, isBackendAuthenticated, demoUser } = usePortalState();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const isAuthorized =
    isSessionReady &&
    isBackendAuthenticated &&
    Boolean(demoUser) &&
    demoUser?.role === role;

  useEffect(() => {
    if (!isSessionReady) return;
    if (!isBackendAuthenticated || !demoUser) {
      router.replace(role === "employer" ? "/employer/login" : "/login");
      return;
    }
    if (demoUser.role !== role) {
      router.replace(
        demoUser.role === "employer"
          ? "/employer/dashboard"
          : "/candidate/dashboard"
      );
    }
  }, [isSessionReady, isBackendAuthenticated, demoUser, role, router]);

  if (!isAuthorized) {
    const loginHref = role === "employer" ? "/employer/login" : "/login";
    const isChecking = !isSessionReady;

    return (
      <div className="flex min-h-screen flex-col">
        <Header />

        <div className="bg-dashboard-gradient flex flex-1 items-center justify-center px-4 py-16">
          <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-elevated">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              {isChecking ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <Lock className="h-6 w-6" />
              )}
            </span>
            <h1 className="mt-4 font-heading text-xl font-bold text-slate-900">
              {isChecking
                ? "Verifying your session..."
                : role === "employer"
                  ? "Employer Sign-In Required"
                  : "Candidate Sign-In Required"}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {isChecking
                ? "Checking your authentication status before loading your workspace."
                : isBackendAuthenticated && demoUser && demoUser.role !== role
                  ? `You are signed in as ${demoUser.role === "employer" ? "an Employer" : "a Job Seeker"}. Redirecting to your workspace...`
                  : `Only signed-in ${role === "employer" ? "Employer" : "Job Seeker"} accounts can access this page. Redirecting to login...`}
            </p>
            {!isChecking && (!isBackendAuthenticated || !demoUser) && (
              <div className="mt-6 flex justify-center">
                <ButtonLink href={loginHref} variant="primary" pill>
                  Go to {role === "employer" ? "Employer" : "Candidate"} Sign in
                </ButtonLink>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="bg-dashboard-gradient flex-1 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mobile sidebar toggle bar */}
          <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs lg:hidden">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                {role === "employer" ? "Employer Workspace" : "Candidate Workspace"}
              </p>
              <p className="font-heading text-sm font-bold text-slate-900">
                {title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="h-4 w-4" />
              Menu
            </button>
          </div>

          <div className="flex flex-col items-start gap-7 lg:flex-row">
            {/* Desktop Sidebar */}
            <aside className="hidden w-72 shrink-0 lg:block">
              <SidebarNav role={role} />
            </aside>

            {/* Main Content */}
            <main className="w-full min-w-0 flex-1 space-y-6">
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/70 bg-white p-6 shadow-card sm:flex-row sm:items-center">
                <div>
                  <h1 className="font-heading text-2xl font-bold text-slate-900">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                  )}
                </div>
                {headerActions && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {headerActions}
                  </div>
                )}
              </div>

              {children}
            </main>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-10 flex w-80 max-w-[85vw] flex-col overflow-y-auto bg-slate-50 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-heading text-sm font-bold text-slate-900">
                {role === "employer" ? "Employer Menu" : "Candidate Menu"}
              </span>
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close dashboard navigation"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 shadow-xs cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <SidebarNav
              role={role}
              onNavigate={() => setMobileSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
