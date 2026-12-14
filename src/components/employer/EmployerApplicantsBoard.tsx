"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Mail,
  RotateCcw,
  Search,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  CompanyAvatar,
  Input,
  Select,
  Tabs,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { ApplicantStatus, EmployerApplicant, EmployerJobItem } from "@/types";

interface EmployerApplicantsBoardProps {
  initialApplicants: EmployerApplicant[];
  jobs: EmployerJobItem[];
  mode?: "all" | "shortlisted" | "rejected";
}

export function EmployerApplicantsBoard({
  initialApplicants,
  jobs,
  mode = "all",
}: EmployerApplicantsBoardProps) {
  const { showToast } = usePortalState();
  const [applicants, setApplicants] =
    useState<EmployerApplicant[]>(initialApplicants);
  const [statusTab, setStatusTab] = useState<string>("all");
  const [selectedJobId, setSelectedJobId] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const headerConfig =
    mode === "shortlisted"
      ? {
          title: "Shortlisted Candidates",
          subtitle:
            "Candidates prioritized for technical rounds, case reviews, and final offers.",
        }
      : mode === "rejected"
        ? {
            title: "Rejected Candidates",
            subtitle:
              "Archived applicants with recruiter feedback notes — reconsider anytime if roles evolve.",
          }
        : {
            title: "Applicants Listing",
            subtitle:
              "Screen resumes by match score, notice period, and move candidates across hiring stages.",
          };

  const updateStatus = (
    applicantId: string,
    applicantName: string,
    nextStatus: ApplicantStatus
  ) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === applicantId ? { ...a, status: nextStatus } : a))
    );
    showToast(
      `Moved ${applicantName} to "${nextStatus}" (demo session).`,
      nextStatus === "Rejected" ? "info" : "success"
    );
  };

  const basePool = useMemo(() => {
    if (mode === "shortlisted") {
      return applicants.filter(
        (a) =>
          a.status === "Shortlisted" ||
          a.status === "Interview" ||
          a.status === "Hired"
      );
    }
    if (mode === "rejected") {
      return applicants.filter((a) => a.status === "Rejected");
    }
    return applicants;
  }, [applicants, mode]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return basePool.filter((a) => {
      if (mode === "all" && statusTab !== "all" && a.status !== statusTab) {
        return false;
      }
      if (selectedJobId !== "all" && a.appliedJobId !== selectedJobId) {
        return false;
      }
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.headline.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.skills.some((sk) => sk.toLowerCase().includes(q))
      );
    });
  }, [basePool, mode, statusTab, selectedJobId, query]);

  return (
    <DashboardShell
      role="employer"
      title={headerConfig.title}
      subtitle={headerConfig.subtitle}
      headerActions={
        <>
          <ButtonLink href="/employer/interviews" variant="outline" size="sm" pill>
            Interview Pipeline
          </ButtonLink>
          <ButtonLink href="/candidates" variant="primary" size="sm" pill>
            Browse Talent Pool
          </ButtonLink>
        </>
      }
    >
      {/* Filters Header */}
      <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card">
        {mode === "all" && (
          <Tabs
            items={[
              { id: "all", label: "All", count: applicants.length },
              {
                id: "New",
                label: "New",
                count: applicants.filter((a) => a.status === "New").length,
              },
              {
                id: "Under Review",
                label: "Under Review",
                count: applicants.filter((a) => a.status === "Under Review")
                  .length,
              },
              {
                id: "Shortlisted",
                label: "Shortlisted",
                count: applicants.filter((a) => a.status === "Shortlisted").length,
              },
              {
                id: "Interview",
                label: "Interview",
                count: applicants.filter((a) => a.status === "Interview").length,
              },
              {
                id: "Rejected",
                label: "Rejected",
                count: applicants.filter((a) => a.status === "Rejected").length,
              },
            ]}
            activeId={statusTab}
            onChange={setStatusTab}
          />
        )}

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <Input
              leftIcon={<Search className="h-4 w-4" />}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search candidate name, skill, or city..."
            />
          </div>
          <div className="md:col-span-6">
            <Select
              aria-label="Filter by job opening"
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
            >
              <option value="all">All Open Requisitions</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.jobCode})
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      {/* Candidate Cards */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((appl) => (
            <article
              key={appl.id}
              className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="flex items-start gap-4">
                  <CompanyAvatar
                    initials={appl.initials}
                    color={appl.accentColor}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={getStatusBadgeVariant(appl.status)}>
                        {appl.status}
                      </Badge>
                      <Badge variant="emerald">{appl.matchScore}% Match</Badge>
                      <span className="text-xs font-medium text-slate-400">
                        Applied {appl.appliedDate}
                      </span>
                    </div>

                    <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">
                      <Link
                        href={`/employer/applicants/${appl.id}`}
                        className="hover:text-blue-600"
                      >
                        {appl.name}
                      </Link>
                    </h2>
                    <p className="text-xs font-medium text-slate-700 sm:text-sm">
                      {appl.headline}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      Applied for: {appl.appliedJobTitle}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span>{appl.location}</span>
                      <span>· {appl.experienceYears} yrs exp</span>
                      <span>· {appl.noticePeriod} notice</span>
                      <span className="font-semibold text-slate-800">
                        · Expected {appl.expectedSalary}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {appl.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {appl.notes && (
                      <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                        <span className="font-bold text-slate-800">Recruiter Note: </span>
                        {appl.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Stack */}
                <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                  <ButtonLink
                    href={`/employer/applicants/${appl.id}`}
                    variant="primary"
                    size="sm"
                    pill
                  >
                    Candidate Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </ButtonLink>

                  <div className="flex flex-wrap gap-2">
                    {appl.status !== "Shortlisted" && appl.status !== "Interview" && (
                      <Button
                        variant="outline"
                        size="sm"
                        pill
                        onClick={() =>
                          updateStatus(appl.id, appl.name, "Shortlisted")
                        }
                      >
                        <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                        Shortlist
                      </Button>
                    )}

                    {appl.status === "Rejected" ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        pill
                        onClick={() =>
                          updateStatus(appl.id, appl.name, "Under Review")
                        }
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reconsider
                      </Button>
                    ) : (
                      <Button
                        variant="danger"
                        size="sm"
                        pill
                        onClick={() => updateStatus(appl.id, appl.name, "Rejected")}
                      >
                        <UserX className="h-3.5 w-3.5" />
                        Reject
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-3 pt-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5 text-blue-500" />
                      {appl.resumeTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        showToast(
                          `Opened email composer preview for ${appl.email}.`,
                          "info"
                        )
                      }
                      aria-label={`Email ${appl.name}`}
                      className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Message
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
          {mode === "shortlisted" ? (
            <CheckCircle2 className="mx-auto h-10 w-10 text-slate-300" />
          ) : (
            <Users className="mx-auto h-10 w-10 text-slate-300" />
          )}
          <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
            No candidates in this view
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Adjust filters or review incoming applications in the main Applicants
            Listing.
          </p>
          <ButtonLink href="/employer/applicants" variant="outline" pill className="mt-4">
            Open Applicants Listing
          </ButtonLink>
        </div>
      )}
    </DashboardShell>
  );
}
