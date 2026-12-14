"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  User,
  UserCheck,
  X,
} from "lucide-react";
import { BrandLogo, ButtonLink } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";

interface NavDropdownItem {
  label: string;
  href: string;
}

interface NavGroup {
  id: string;
  label: string;
  href?: string;
  items?: NavDropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "jobs",
    label: "Jobs",
    items: [
      { label: "Browse All Jobs", href: "/jobs" },
      { label: "Fresher Jobs", href: "/jobs?fresher=true" },
      { label: "Browse Categories", href: "/categories" },
      { label: "Jobs by Location", href: "/locations" },
    ],
  },
  {
    id: "companies",
    label: "Companies",
    items: [
      { label: "Explore Companies", href: "/companies" },
      { label: "Recruiter Talent Pool", href: "/candidates" },
      { label: "Hiring Packages", href: "/pricing" },
    ],
  },
  {
    id: "candidate",
    label: "Job Seekers",
    items: [
      { label: "Candidate Dashboard", href: "/candidate/dashboard" },
      { label: "Resume Builder", href: "/candidate/resume/builder" },
      { label: "Applied Jobs", href: "/candidate/applications" },
      { label: "Saved Jobs", href: "/candidate/saved-jobs" },
      { label: "Recommended Jobs", href: "/candidate/recommended" },
    ],
  },
  {
    id: "employer",
    label: "Employers",
    items: [
      { label: "Employer Dashboard", href: "/employer/dashboard" },
      { label: "Post a Job", href: "/employer/jobs/new" },
      { label: "Manage Jobs", href: "/employer/jobs" },
      { label: "Applicants & Shortlist", href: "/employer/applicants" },
      { label: "Employer Login", href: "/employer/login" },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      { label: "Career Blog", href: "/blog" },
      { label: "About JobMitra", href: "/about" },
      { label: "FAQs", href: "/faq" },
      { label: "Help & Support", href: "/help" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { demoUser, isBackendAuthenticated, setDemoUser, showToast } =
    usePortalState();
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>("jobs");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopMenu(null);
        setUserMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDesktopMenu(null);
        setUserMenuOpen(false);
        setMobileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex lg:items-center lg:gap-4 xl:gap-7">
            <Link
              href="/"
              className={cn(
                "relative whitespace-nowrap py-2 text-sm font-semibold transition-colors",
                pathname === "/"
                  ? "text-blue-600"
                  : "text-slate-700 hover:text-blue-600"
              )}
            >
              Home
            </Link>

            {NAV_GROUPS.map((group) => {
              const isOpen = openDesktopMenu === group.id;
              const isActive = group.items?.some((item) =>
                pathname.startsWith(item.href.split("?")[0])
              );
              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDesktopMenu((prev) =>
                        prev === group.id ? null : group.id
                      )
                    }
                    aria-expanded={isOpen}
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold transition-colors cursor-pointer",
                      isActive || isOpen
                        ? "text-blue-600"
                        : "text-slate-700 hover:text-blue-600"
                    )}
                  >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-150",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                {isOpen && group.items && (
                  <div className="absolute left-0 top-full mt-2 w-60 rounded-2xl border border-slate-100 bg-white py-2 shadow-xl shadow-slate-900/12">
                    {group.items.map((item) => (
                      <Link
                        key={item.href + item.label}
                        href={item.href}
                        onClick={() => setOpenDesktopMenu(null)}
                        className="block px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50/70 hover:text-blue-700"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex lg:items-center lg:gap-2.5">
          {isBackendAuthenticated && demoUser ? (
            <ButtonLink
              href={
                demoUser.role === "employer"
                  ? "/employer/dashboard"
                  : "/candidate/dashboard"
              }
              variant="outline"
              size="sm"
              pill
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Dashboard
            </ButtonLink>
          ) : (
            <>
              <ButtonLink href="/login" variant="outline" size="sm" pill>
                Sign in
              </ButtonLink>
              <ButtonLink href="/register" variant="emerald" size="sm" pill>
                Register
              </ButtonLink>
            </>
          )}

          {/* Account Menu */}
          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => setUserMenuOpen((prev) => !prev)}
              aria-label="Open portal account menu"
              aria-expanded={userMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-gradient-to-br from-blue-50 to-emerald-50 font-heading text-xs font-bold text-blue-700 shadow-xs transition-all hover:border-blue-400 cursor-pointer"
            >
              {isBackendAuthenticated && demoUser ? demoUser.initials : "JM"}
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-68 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-900/12">
                <div className="border-b border-slate-100 px-3 py-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {isBackendAuthenticated && demoUser
                      ? demoUser.role === "employer"
                        ? "Employer Account"
                        : "Job Seeker Account"
                      : "Guest Visitor"}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                    {isBackendAuthenticated && demoUser
                      ? demoUser.username || demoUser.name
                      : "Sign in to JobMitra"}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {isBackendAuthenticated && demoUser
                      ? demoUser.email
                      : "Access your dashboard & profile"}
                  </p>
                </div>

                {isBackendAuthenticated && demoUser ? (
                  <>
                    <div className="py-1.5">
                      <Link
                        href={
                          demoUser.role === "employer"
                            ? "/employer/dashboard"
                            : "/candidate/dashboard"
                        }
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        {demoUser.role === "employer"
                          ? "Employer Dashboard"
                          : "Candidate Dashboard"}
                      </Link>
                      <Link
                        href={
                          demoUser.role === "employer"
                            ? "/employer/profile"
                            : "/candidate/profile"
                        }
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <User className="h-4 w-4" />
                        {demoUser.role === "employer"
                          ? "Company Profile"
                          : "My Profile"}
                      </Link>
                      {demoUser.role === "employer" && (
                        <Link
                          href="/employer/jobs/new"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <PlusCircle className="h-4 w-4" />
                          Post a Job
                        </Link>
                      )}
                    </div>

                    <div className="border-t border-slate-100 pt-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const wasEmployer = demoUser.role === "employer";
                          setDemoUser(null);
                          setUserMenuOpen(false);
                          showToast("Signed out of your session.", "info");
                          if (
                            pathname.startsWith("/candidate") ||
                            pathname.startsWith("/employer")
                          ) {
                            router.push(
                              wasEmployer ? "/employer/login" : "/login"
                            );
                          }
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="py-1.5">
                    <Link
                      href="/login"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <UserCheck className="h-4 w-4" />
                      Job Seeker Sign in
                    </Link>
                    <Link
                      href="/employer/login"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Building2 className="h-4 w-4" />
                      Employer Sign in
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ButtonLink href="/jobs" variant="outline" size="sm" pill>
            <Briefcase className="h-3.5 w-3.5" />
            Jobs
          </ButtonLink>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      </header>

      {/* Mobile Drawer rendered via portal outside blurred sticky header */}
      {mobileOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 z-10 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <BrandLogo showTagline={false} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-slate-100 py-3 text-sm font-semibold text-slate-900"
                >
                  Home
                </Link>

                {NAV_GROUPS.map((group) => {
                  const expanded = expandedMobileGroup === group.id;
                  return (
                    <div key={group.id} className="border-b border-slate-100">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileGroup((prev) =>
                            prev === group.id ? null : group.id
                          )
                        }
                        className="flex w-full items-center justify-between py-3 text-sm font-semibold text-slate-900 cursor-pointer"
                      >
                        <span>{group.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-slate-400 transition-transform",
                            expanded && "rotate-180 text-blue-600"
                          )}
                        />
                      </button>
                      {expanded && group.items && (
                        <div className="mb-3 space-y-1 rounded-xl bg-slate-50 p-2">
                          {group.items.map((item) => (
                            <Link
                              key={item.href + item.label}
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-white hover:text-blue-600"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5 border-t border-slate-100 p-5">
                {isBackendAuthenticated && demoUser ? (
                  <>
                    <ButtonLink
                      href={
                        demoUser.role === "employer"
                          ? "/employer/dashboard"
                          : "/candidate/dashboard"
                      }
                      variant="primary"
                      fullWidth
                      pill
                      onClick={() => setMobileOpen(false)}
                    >
                      Dashboard
                    </ButtonLink>
                    <ButtonLink
                      href={
                        demoUser.role === "employer"
                          ? "/employer/profile"
                          : "/candidate/profile"
                      }
                      variant="outline"
                      fullWidth
                      pill
                      onClick={() => setMobileOpen(false)}
                    >
                      {demoUser.role === "employer"
                        ? "Company Profile"
                        : "My Profile"}
                    </ButtonLink>
                  </>
                ) : (
                  <>
                    <ButtonLink
                      href="/login"
                      variant="outline"
                      fullWidth
                      pill
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign in
                    </ButtonLink>
                    <ButtonLink
                      href="/register"
                      variant="emerald"
                      fullWidth
                      pill
                      onClick={() => setMobileOpen(false)}
                    >
                      Create Free Account
                    </ButtonLink>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
