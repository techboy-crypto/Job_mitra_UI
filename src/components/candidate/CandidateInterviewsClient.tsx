"use client";

import React, { useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  MapPin,
  User,
  Video,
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
  Tabs,
  Textarea,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { InterviewSchedule } from "@/types";

interface CandidateInterviewsClientProps {
  initialInterviews: InterviewSchedule[];
}

export function CandidateInterviewsClient({
  initialInterviews,
}: CandidateInterviewsClientProps) {
  const { showToast } = usePortalState();
  const [interviews, setInterviews] =
    useState<InterviewSchedule[]>(initialInterviews);
  const [filterTab, setFilterTab] = useState("all");
  const [rescheduleTarget, setRescheduleTarget] =
    useState<InterviewSchedule | null>(null);
  const [preferredSlot, setPreferredSlot] = useState("");
  const [reason, setReason] = useState("");

  const filtered = interviews.filter((item) => {
    if (filterTab === "upcoming") return item.status === "Upcoming";
    if (filterTab === "completed") return item.status === "Completed";
    return true;
  });

  const handleReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget || !preferredSlot.trim()) {
      showToast("Please suggest a preferred date and time slot.", "warning");
      return;
    }

    setInterviews((prev) =>
      prev.map((item) =>
        item.id === rescheduleTarget.id
          ? { ...item, status: "Reschedule Requested" }
          : item
      )
    );
    showToast(
      `Demo reschedule request sent for ${rescheduleTarget.companyName} (${preferredSlot.trim()}).`,
      "success"
    );
    setRescheduleTarget(null);
    setPreferredSlot("");
    setReason("");
  };

  return (
    <DashboardShell
      role="candidate"
      title="Interview Schedule"
      subtitle="Review upcoming rounds, meeting links, interviewer details, and preparation checklists."
      headerActions={
        <ButtonLink href="/candidate/applications" variant="outline" size="sm" pill>
          View Applications
        </ButtonLink>
      }
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card">
        <Tabs
          items={[
            { id: "all", label: "All Rounds", count: interviews.length },
            {
              id: "upcoming",
              label: "Upcoming",
              count: interviews.filter((i) => i.status === "Upcoming").length,
            },
            {
              id: "completed",
              label: "Completed",
              count: interviews.filter((i) => i.status === "Completed").length,
            },
          ]}
          activeId={filterTab}
          onChange={setFilterTab}
        />
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="flex items-start gap-4">
                <CompanyAvatar
                  initials={item.companyInitials}
                  color={item.companyAccent}
                  size="lg"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        item.status === "Reschedule Requested"
                          ? "amber"
                          : getStatusBadgeVariant(item.status)
                      }
                    >
                      {item.status}
                    </Badge>
                    <Badge variant="blue">{item.dateLabel}</Badge>
                    <Badge variant="slate">{item.timeLabel}</Badge>
                  </div>

                  <h2 className="mt-2.5 font-heading text-lg font-bold text-slate-900">
                    {item.roundName}
                  </h2>
                  <p className="text-sm font-medium text-slate-600">
                    {item.jobTitle} · {item.companyName}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Video className="h-3.5 w-3.5 text-blue-500" />
                      {item.mode}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-emerald-500" />
                      {item.interviewerName} ({item.interviewerRole})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {item.meetingLinkOrAddress}
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/55 p-3.5 text-xs text-slate-700">
                    <span className="font-bold text-blue-800">Prep Focus: </span>
                    {item.prepNotes}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                {item.status === "Upcoming" && (
                  <>
                    <Button
                      variant="emerald"
                      size="sm"
                      pill
                      onClick={() =>
                        showToast(
                          `Opening interview room preview (${item.meetingLinkOrAddress}).`,
                          "info"
                        )
                      }
                    >
                      <CalendarClock className="h-3.5 w-3.5" />
                      Join / Details
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      pill
                      onClick={() => setRescheduleTarget(item)}
                    >
                      Reschedule
                    </Button>
                  </>
                )}
                {item.status === "Completed" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Feedback Logged
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        title="Request Interview Reschedule"
        subtitle={
          rescheduleTarget
            ? `${rescheduleTarget.roundName} — ${rescheduleTarget.companyName}`
            : undefined
        }
      >
        <form onSubmit={handleReschedule} className="space-y-4">
          <FormField
            label="Preferred Alternative Slot"
            htmlFor="reschedule-slot"
            required
          >
            <Input
              id="reschedule-slot"
              value={preferredSlot}
              onChange={(e) => setPreferredSlot(e.target.value)}
              placeholder="e.g., 08 Dec 2026 · 3:00 PM - 5:00 PM IST"
            />
          </FormField>

          <FormField label="Note for Recruiter" htmlFor="reschedule-reason">
            <Textarea
              id="reschedule-reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Briefly mention availability conflict..."
            />
          </FormField>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setRescheduleTarget(null)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" pill>
              Send Request (Demo)
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
