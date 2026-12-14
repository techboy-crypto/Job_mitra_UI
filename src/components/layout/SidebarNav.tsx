"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Bookmark,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  FilePlus2,
  FileText,
  HeartHandshake,
  LayoutDashboard,
  Mail,
  PlusCircle,
  Settings,
  Sparkles,
  UploadCloud,
  User,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import { ToggleSwitch } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;
}

export const CANDIDATE_NAV_ITEMS: SidebarNavItem[] = [
  { label: "Dashboard", href: "/candidate/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "My Profile", href: "/candidate/profile", icon: <User className="h-4 w-4" /> },
  { label: "Edit Profile", href: "/candidate/profile/edit", icon: <FileText className="h-4 w-4" /> },
  { label: "Resume Upload", href: "/candidate/resume/upload", icon: <UploadCloud className="h-4 w-4" /> },
  { label: "Resume Builder", href: "/candidate/resume/builder", icon: <FilePlus2 className="h-4 w-4" /> },
  { label: "Applied Jobs", href: "/candidate/applications", icon: <Briefcase className="h-4 w-4" /> },
  { label: "Saved Jobs", href: "/candidate/saved-jobs", icon: <Bookmark className="h-4 w-4" /> },
  { label: "Recommended Jobs", href: "/candidate/recommended", icon: <Sparkles className="h-4 w-4" /> },
  { label: "Interview Schedule", href: "/candidate/interviews", icon: <CalendarClock className="h-4 w-4" /> },
  { label: "Notifications & Alerts", href: "/candidate/notifications", icon: <Bell className="h-4 w-4" /> },
  { label: "Messages", href: "/candidate/messages", icon: <Mail className="h-4 w-4" /> },
  { label: "Followed Companies", href: "/candidate/followings", icon: <HeartHandshake className="h-4 w-4" /> },
  { label: "Account Settings", href: "/candidate/settings", icon: <Settings className="h-4 w-4" /> },
];

export const EMPLOYER_NAV_ITEMS: SidebarNavItem[] = [
  { label: "Employer Dashboard", href: "/employer/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Company Profile", href: "/employer/profile", icon: <Building2 className="h-4 w-4" /> },
  { label: "Edit Company Profile", href: "/employer/profile/edit", icon: <FileText className="h-4 w-4" /> },
  { label: "Post a Job", href: "/employer/jobs/new", icon: <PlusCircle className="h-4 w-4" /> },
  { label: "Manage Jobs", href: "/employer/jobs", icon: <Briefcase className="h-4 w-4" /> },
  { label: "Applicants Listing", href: "/employer/applicants", icon: <Users className="h-4 w-4" /> },
  { label: "Shortlisted Candidates", href: "/employer/shortlisted", icon: <UserCheck className="h-4 w-4" /> },
  { label: "Rejected Candidates", href: "/employer/rejected", icon: <UserX className="h-4 w-4" /> },
  { label: "Interview Management", href: "/employer/interviews", icon: <CalendarClock className="h-4 w-4" /> },
  { label: "Employer Settings", href: "/employer/settings", icon: <Settings className="h-4 w-4" /> },
];

interface SidebarNavProps {
  role: "candidate" | "employer";
  onNavigate?: () => void;
}

export function SidebarNav({ role, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  const { demoUser, isBackendAuthenticated, openToWork, setOpenToWork, showToast } =
    usePortalState();
  const items = role === "employer" ? EMPLOYER_NAV_ITEMS : CANDIDATE_NAV_ITEMS;

  const activeName =
    demoUser && demoUser.role === role
      ? role === "employer"
        ? demoUser.companyName ?? demoUser.name
        : demoUser.username || demoUser.name
      : role === "employer"
        ? "Employer Account"
        : "Job Seeker Account";

  const activeEmail =
    demoUser && demoUser.role === role ? demoUser.email : "";

  return (
    <div className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-card">
      <div className="mb-5">
        {role === "candidate" ? (
          <>
            <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
              <ToggleSwitch
                id="sidebar-open-to-work"
                checked={openToWork}
                onChange={(val) => {
                  setOpenToWork(val);
                  showToast(
                    val
                      ? "Your profile is now visible to verified recruiters."
                      : "Recruiter discovery paused for your profile.",
                    "info"
                  );
                }}
                label="Open to Work"
                description={openToWork ? "Visible to recruiters" : "Hidden from search"}
              />
            </div>
            <h2 className="font-heading text-lg font-bold text-slate-900">
              {activeName}
            </h2>
            <p className="truncate text-xs text-slate-500">{activeEmail}</p>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <CheckCircle2 className="h-3.5 w-3.5" />{" "}
              {isBackendAuthenticated && demoUser?.role === "employer"
                ? "Signed-in Employer"
                : "Verified Employer"}
            </span>
            <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
              {activeName}
            </h2>
            <p className="truncate text-xs text-slate-500">{activeEmail}</p>
          </>
        )}
      </div>

      <nav aria-label={`${role} dashboard menu`}>
        <ul className="space-y-1">
          {items.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/candidate/dashboard" &&
                item.href !== "/employer/dashboard" &&
                item.href !== "/employer/jobs" &&
                item.href !== "/candidate/profile" &&
                item.href !== "/employer/profile" &&
                pathname.startsWith(item.href));

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
