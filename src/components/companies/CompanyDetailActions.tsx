"use client";

import React, { useState } from "react";
import { Bookmark, CheckCircle2, Mail, MessageSquare } from "lucide-react";
import {
  Button,
  ButtonLink,
  FormField,
  Input,
  Modal,
  Textarea,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { Company } from "@/types";

interface CompanyDetailActionsProps {
  company: Company;
  openJobsCount: number;
}

export function CompanyDetailActions({
  company,
  openJobsCount,
}: CompanyDetailActionsProps) {
  const { followedCompanyIds, toggleFollowCompany, showToast } = usePortalState();
  const [contactOpen, setContactOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const isFollowing = followedCompanyIds.includes(company.id);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      showToast("Please add both subject and message details.", "warning");
      return;
    }
    setSent(true);
    setContactOpen(false);
    setSubject("");
    setMessage("");
    showToast(
      `Demo inquiry noted for ${company.name} recruiting team (not sent to backend).`,
      "success"
    );
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="#open-positions" variant="emerald" size="md" pill>
          View {openJobsCount} Open {openJobsCount === 1 ? "Role" : "Roles"}
        </ButtonLink>

        <Button
          variant="outline"
          size="md"
          pill
          onClick={() => toggleFollowCompany(company.id, company.name)}
          className={cn(
            isFollowing && "border-blue-600 bg-blue-50 text-blue-700"
          )}
        >
          <Bookmark className={cn("h-4 w-4", isFollowing && "fill-current")} />
          {isFollowing ? "Following" : "Follow Company"}
        </Button>

        <Button
          variant="secondary"
          size="md"
          pill
          onClick={() => setContactOpen(true)}
        >
          <MessageSquare className="h-4 w-4" />
          Contact Team
        </Button>
      </div>

      {sent && (
        <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          <span>Demo inquiry recorded for your current preview session.</span>
        </div>
      )}

      <Modal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        title={`Message ${company.name}`}
        subtitle={`Talent team inbox: ${company.email}`}
        size="md"
      >
        <form onSubmit={handleInquiry} className="space-y-4">
          <FormField label="Subject" htmlFor="company-subject" required>
            <Input
              id="company-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Inquiry regarding Frontend / Fresher opportunities"
            />
          </FormField>

          <FormField label="Your Message" htmlFor="company-message" required>
            <Textarea
              id="company-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Introduce your background, role of interest, and portfolio or resume link..."
            />
          </FormField>

          <p className="flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            <Mail className="h-4 w-4 shrink-0 text-blue-500" />
            <span>
              Frontend demo only — messages show confirmation toasts locally without
              server storage.
            </span>
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setContactOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" pill>
              Send Demo Note
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
