"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CalendarPlus, CheckCircle2, Clock, Video, XCircle } from "lucide-react";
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
  Tabs,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { EmployerApplicant, EmployerInterview } from "@/types";

interface EmployerInterviewsClientProps {
  initialInterviews: EmployerInterview[];
  applicants: EmployerApplicant[];
}

export function EmployerInterviewsClient({
  initialInterviews,
  applicants,
}: EmployerInterviewsClientProps) {
  const { showToast } = usePortalState();
  const [interviews, setInterviews] =
    useState<EmployerInterview[]>(initialInterviews);
  const [tab, setTab] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);

  const [candidateId, setCandidateId] = useState(applicants[0]?.id ?? "");
  const [round, setRound] = useState("Round 1 · Technical Discussion");
  const [date, setDate] = useState("11 Dec 2026");
  const [time, setTime] = useState("2:00 PM IST");
  const [mode, setMode] = useState<EmployerInterview["mode"]>("Google Meet");
  const [panelists, setPanelists] = useState("Shruti Menon, Raghavendra Rao");

  const filtered = useMemo(() => {
    if (tab === "all") return interviews;
    return interviews.filter((i) => i.status === tab);
  }, [interviews, tab]);

  const updateInterviewStatus = (
    id: string,
    nextStatus: EmployerInterview["status"]
  ) => {
    setInterviews((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
    showToast(`Interview marked as ${nextStatus} (demo session).`, "info");
  };

  const handleScheduleNew = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedCandidate =
      applicants.find((a) => a.id === candidateId) ?? applicants[0];
    if (!matchedCandidate) return;

    const newItem: EmployerInterview = {
      id: `emp-int-${Date.now()}`,
      applicantId: matchedCandidate.id,
      candidateName: matchedCandidate.name,
      candidateInitials: matchedCandidate.initials,
      jobTitle: matchedCandidate.appliedJobTitle,
      round: round.trim() || "Technical Round",
      date: date.trim() || "11 Dec 2026",
      time: time.trim() || "2:00 PM IST",
      mode,
      panelists: panelists.trim() || "Hiring Panel",
      status: "Scheduled",
      meetingLink:
        mode === "Google Meet"
          ? "https://meet.google.com/jobmitra-panel"
          : undefined,
    };

    setInterviews((prev) => [newItem, ...prev]);
    setCreateOpen(false);
    showToast(
      `Scheduled ${newItem.round} with ${newItem.candidateName}.`,
      "success"
    );
  };

  return (
    <DashboardShell
      role="employer"
      title="Interview Management"
      subtitle="Coordinate interview panels, track confirmation statuses, and log round completions."
      headerActions={
        <Button
          variant="emerald"
          size="sm"
          pill
          onClick={() => setCreateOpen(true)}
        >
          <CalendarPlus className="h-3.5 w-3.5" />
          Schedule Interview
        </Button>
      }
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card">
        <Tabs
          items={[
            { id: "all", label: "All Rounds", count: interviews.length },
            {
              id: "Scheduled",
              label: "Scheduled",
              count: interviews.filter((i) => i.status === "Scheduled").length,
            },
            {
              id: "Pending Confirmation",
              label: "Pending Confirmation",
              count: interviews.filter(
                (i) => i.status === "Pending Confirmation"
              ).length,
            },
            {
              id: "Completed",
              label: "Completed",
              count: interviews.filter((i) => i.status === "Completed").length,
            },
          ]}
          activeId={tab}
          onChange={setTab}
        />
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <CompanyAvatar
                  initials={item.candidateInitials}
                  color="#2563eb"
                  size="md"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={getStatusBadgeVariant(item.status)}>
                      {item.status}
                    </Badge>
                    <Badge variant="blue">{item.date}</Badge>
                    <Badge variant="slate">{item.time}</Badge>
                  </div>

                  <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">
                    <Link
                      href={`/employer/applicants/${item.applicantId}`}
                      className="hover:text-blue-600"
                    >
                      {item.candidateName}
                    </Link>{" "}
                    <span className="font-medium text-slate-500">
                      — {item.round}
                    </span>
                  </h2>
                  <p className="text-xs font-medium text-slate-600 sm:text-sm">
                    {item.jobTitle}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Video className="h-3.5 w-3.5 text-blue-500" />
                      {item.mode}
                    </span>
                    <span>Panelists: {item.panelists}</span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <ButtonLink
                  href={`/employer/applicants/${item.applicantId}`}
                  variant="outline"
                  size="sm"
                  pill
                >
                  Review Candidate
                </ButtonLink>
                {item.status !== "Completed" && item.status !== "Cancelled" && (
                  <>
                    <Button
                      variant="secondary"
                      size="sm"
                      pill
                      onClick={() => updateInterviewStatus(item.id, "Completed")}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Complete
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      pill
                      onClick={() => updateInterviewStatus(item.id, "Cancelled")}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
            <Clock className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 font-heading text-base font-bold text-slate-900">
              No interviews in this category
            </p>
          </div>
        )}
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Schedule New Interview"
        subtitle="Add an interview loop to your recruiting panel calendar."
      >
        <form onSubmit={handleScheduleNew} className="space-y-4">
          <FormField label="Select Applicant" htmlFor="intv-cand" required>
            <Select
              id="intv-cand"
              value={candidateId}
              onChange={(e) => setCandidateId(e.target.value)}
            >
              {applicants.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.appliedJobTitle}
                </option>
              ))}
            </Select>
          </FormField>

          <FormField label="Interview Round" htmlFor="intv-round" required>
            <Input
              id="intv-round"
              value={round}
              onChange={(e) => setRound(e.target.value)}
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Date" htmlFor="intv-date" required>
              <Input
                id="intv-date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </FormField>
            <FormField label="Time (IST)" htmlFor="intv-time" required>
              <Input
                id="intv-time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Interview Mode" htmlFor="intv-mode">
              <Select
                id="intv-mode"
                value={mode}
                onChange={(e) =>
                  setMode(e.target.value as EmployerInterview["mode"])
                }
              >
                <option value="Google Meet">Google Meet</option>
                <option value="Zoom">Zoom</option>
                <option value="In-person">In-person</option>
                <option value="Phone">Phone</option>
              </Select>
            </FormField>
            <FormField label="Panelists" htmlFor="intv-panel">
              <Input
                id="intv-panel"
                value={panelists}
                onChange={(e) => setPanelists(e.target.value)}
              />
            </FormField>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setCreateOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="emerald" pill>
              Schedule Slot (Demo)
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
