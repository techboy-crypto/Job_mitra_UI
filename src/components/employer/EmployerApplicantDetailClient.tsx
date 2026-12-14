"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  CalendarPlus,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Save,
  UserCheck,
  UserX,
} from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  CompanyAvatar,
  FormField,
  Input,
  Modal,
  Select,
  Textarea,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { ApplicantStatus, EmployerApplicant } from "@/types";

interface EmployerApplicantDetailClientProps {
  applicant: EmployerApplicant;
}

export function EmployerApplicantDetailClient({
  applicant,
}: EmployerApplicantDetailClientProps) {
  const { showToast } = usePortalState();
  const [status, setStatus] = useState<ApplicantStatus>(applicant.status);
  const [notes, setNotes] = useState(applicant.notes ?? "");
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [roundName, setRoundName] = useState("Technical Pairing Round (60 mins)");
  const [interviewDate, setInterviewDate] = useState("10 Dec 2026");
  const [interviewTime, setInterviewTime] = useState("11:30 AM IST");
  const [panelists, setPanelists] = useState("Raghavendra Rao");

  const handleStageChange = (next: ApplicantStatus) => {
    setStatus(next);
    showToast(
      `Updated ${applicant.name} stage to "${next}" (demo session).`,
      next === "Rejected" ? "info" : "success"
    );
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Recruiter evaluation notes saved for demo session.", "success");
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Interview");
    setScheduleOpen(false);
    showToast(
      `Demo interview scheduled with ${applicant.name} on ${interviewDate} at ${interviewTime}.`,
      "success"
    );
  };

  return (
    <DashboardShell
      role="employer"
      title="Candidate Application Review"
      subtitle={`${applicant.name} — Applied for ${applicant.appliedJobTitle}`}
      headerActions={
        <>
          <ButtonLink href="/employer/applicants" variant="outline" size="sm" pill>
            <ArrowLeft className="h-3.5 w-3.5" />
            All Applicants
          </ButtonLink>
          <ButtonLink
            href={`/candidates/${applicant.candidateSlug}`}
            variant="secondary"
            size="sm"
            pill
          >
            Public Portfolio
            <ExternalLink className="h-3.5 w-3.5" />
          </ButtonLink>
        </>
      }
    >
      {/* Top Applicant Header Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <CompanyAvatar
              initials={applicant.initials}
              color={applicant.accentColor}
              size="lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={getStatusBadgeVariant(status)}>{status}</Badge>
                <Badge variant="emerald">{applicant.matchScore}% Match</Badge>
                <span className="text-xs text-slate-400">
                  Applied {applicant.appliedDate}
                </span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-slate-900">
                {applicant.name}
              </h2>
              <p className="text-sm font-medium text-slate-700">
                {applicant.headline}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                  {applicant.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-blue-500" />
                  {applicant.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {applicant.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Pipeline Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="emerald"
              size="sm"
              pill
              onClick={() => setScheduleOpen(true)}
            >
              <CalendarPlus className="h-4 w-4" />
              Schedule Interview
            </Button>
            {status !== "Shortlisted" && (
              <Button
                variant="outline"
                size="sm"
                pill
                onClick={() => handleStageChange("Shortlisted")}
              >
                <UserCheck className="h-4 w-4 text-emerald-600" />
                Shortlist
              </Button>
            )}
            {status !== "Hired" && (
              <Button
                variant="secondary"
                size="sm"
                pill
                onClick={() => handleStageChange("Hired")}
              >
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                Mark Hired
              </Button>
            )}
            {status !== "Rejected" && (
              <Button
                variant="danger"
                size="sm"
                pill
                onClick={() => handleStageChange("Rejected")}
              >
                <UserX className="h-4 w-4" />
                Reject
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content + Evaluation */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Cover Letter &amp; Skills
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {applicant.coverLetter}
            </p>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Matched Skills
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {applicant.skills.map((skill) => (
                  <Badge key={skill} variant="blue">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSaveNotes}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
          >
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Panel &amp; Recruiter Evaluation Notes
            </h3>
            <div className="mt-4 space-y-4">
              <FormField
                label="Internal Hiring Feedback"
                htmlFor="appl-notes"
                hint="Visible only to your recruiting team"
              >
                <Textarea
                  id="appl-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record coding assessment feedback, communication strengths, or compensation alignment..."
                />
              </FormField>
              <Button type="submit" variant="primary" size="sm" pill>
                <Save className="h-3.5 w-3.5" />
                Save Feedback Notes
              </Button>
            </div>
          </form>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Application Snapshot
            </h3>
            <dl className="mt-4 divide-y divide-slate-100 text-xs sm:text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Current Company</dt>
                <dd className="font-semibold text-slate-900">
                  {applicant.currentCompany}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Experience</dt>
                <dd className="font-semibold text-slate-900">
                  {applicant.experienceYears} years
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Notice Period</dt>
                <dd className="font-semibold text-emerald-700">
                  {applicant.noticePeriod}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="flex items-center gap-1 text-slate-500">
                  <IndianRupee className="h-3.5 w-3.5 text-blue-600" />
                  Expected CTC
                </dt>
                <dd className="font-bold text-slate-900">
                  {applicant.expectedSalary}
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
              <p className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <FileText className="h-4 w-4 text-blue-600" />
                {applicant.resumeTitle}
              </p>
              <Button
                variant="outline"
                size="sm"
                fullWidth
                pill
                className="mt-3"
                onClick={() =>
                  showToast(
                    `Opening resume preview for ${applicant.resumeTitle} (demo).`,
                    "info"
                  )
                }
              >
                <Download className="h-3.5 w-3.5" />
                Preview / Download CV
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {/* Schedule Interview Modal */}
      <Modal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        title={`Schedule Interview with ${applicant.name}`}
        subtitle={applicant.appliedJobTitle}
      >
        <form onSubmit={handleScheduleSubmit} className="space-y-4">
          <FormField label="Interview Round" htmlFor="sched-round" required>
            <Select
              id="sched-round"
              value={roundName}
              onChange={(e) => setRoundName(e.target.value)}
            >
              <option value="Technical Pairing Round (60 mins)">
                Technical Pairing Round (60 mins)
              </option>
              <option value="System Design Architecture">
                System Design Architecture
              </option>
              <option value="Hiring Manager & Culture Loop">
                Hiring Manager &amp; Culture Loop
              </option>
            </Select>
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Date" htmlFor="sched-date" required>
              <Input
                id="sched-date"
                value={interviewDate}
                onChange={(e) => setInterviewDate(e.target.value)}
              />
            </FormField>
            <FormField label="Time (IST)" htmlFor="sched-time" required>
              <Input
                id="sched-time"
                value={interviewTime}
                onChange={(e) => setInterviewTime(e.target.value)}
              />
            </FormField>
          </div>

          <FormField label="Panelists" htmlFor="sched-panel">
            <Input
              id="sched-panel"
              value={panelists}
              onChange={(e) => setPanelists(e.target.value)}
            />
          </FormField>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setScheduleOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="emerald" pill>
              Confirm Interview Slot
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
