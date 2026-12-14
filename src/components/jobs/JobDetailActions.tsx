"use client";

import React, { useState } from "react";
import { Bookmark, CheckCircle2, Send, Share2 } from "lucide-react";
import {
  Button,
  FormField,
  Modal,
  Select,
  Textarea,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { Job } from "@/types";

interface JobDetailActionsProps {
  job: Job;
}

const DEMO_RESUMES = [
  "Rohan_Sharma_FullStack_CV_2026.pdf (Default)",
  "Rohan_Sharma_Backend_Django_CV.pdf",
  "Rohan_Sharma_Fresher_ATS_Format.pdf",
];

export function JobDetailActions({ job }: JobDetailActionsProps) {
  const {
    savedJobIds,
    appliedJobIds,
    toggleSaveJob,
    markJobApplied,
    showToast,
  } = usePortalState();

  const [applyOpen, setApplyOpen] = useState(false);
  const [selectedResume, setSelectedResume] = useState(DEMO_RESUMES[0]);
  const [noticePeriod, setNoticePeriod] = useState("Immediate / 15 days");
  const [coverNote, setCoverNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isSaved = savedJobIds.includes(job.id);
  const isApplied = appliedJobIds.includes(job.id);

  const handleShare = async () => {
    try {
      if (typeof window !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Job link copied to clipboard.", "info");
      } else {
        showToast("Ready to share this opening.", "info");
      }
    } catch {
      showToast("Link sharing preview unavailable in this browser.", "info");
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setApplyOpen(false);
      markJobApplied(job.id, job.title);
    }, 350);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        {isApplied ? (
          <Button variant="secondary" pill disabled>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Applied (Demo Session)
          </Button>
        ) : (
          <Button
            variant="emerald"
            size="md"
            pill
            onClick={() => setApplyOpen(true)}
          >
            <Send className="h-4 w-4" />
            Apply Now
          </Button>
        )}

        <Button
          variant="outline"
          size="md"
          pill
          onClick={() => toggleSaveJob(job.id, job.title)}
          className={cn(
            isSaved && "border-blue-600 bg-blue-50 text-blue-700"
          )}
        >
          <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          {isSaved ? "Saved" : "Save Job"}
        </Button>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share job link"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 cursor-pointer"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      <Modal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        title={`Apply to ${job.companyName}`}
        subtitle={`${job.title} · ${job.location} · ${job.salaryDisplay}`}
        size="md"
      >
        <form onSubmit={handleApplySubmit} className="space-y-4">
          <FormField
            label="Select Resume Version"
            htmlFor="apply-resume"
            required
          >
            <Select
              id="apply-resume"
              value={selectedResume}
              onChange={(e) => setSelectedResume(e.target.value)}
            >
              {DEMO_RESUMES.map((cv) => (
                <option key={cv} value={cv}>
                  {cv}
                </option>
              ))}
            </Select>
          </FormField>

          <FormField
            label="Availability / Notice Period"
            htmlFor="apply-notice"
            required
          >
            <Select
              id="apply-notice"
              value={noticePeriod}
              onChange={(e) => setNoticePeriod(e.target.value)}
            >
              <option value="Immediate / 15 days">Immediate / 15 days</option>
              <option value="30 days notice">30 days notice</option>
              <option value="45-60 days notice">45-60 days notice</option>
              <option value="Currently serving notice">Currently serving notice</option>
            </Select>
          </FormField>

          <FormField
            label="Short Note to Recruiter"
            htmlFor="apply-note"
            hint="Optional — highlight relevant project links or skills"
          >
            <Textarea
              id="apply-note"
              rows={4}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder={`Hi ${job.recruiterName}, I'm excited about the ${job.title} role at ${job.companyName}...`}
            />
          </FormField>

          <p className="rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-2.5 text-xs text-blue-800">
            Frontend demo preview: submitting marks this opening as Applied in your
            current session without sending data to a backend server.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setApplyOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="emerald"
              pill
              isLoading={submitting}
            >
              Submit Demo Application
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
