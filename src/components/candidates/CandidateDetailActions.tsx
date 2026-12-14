"use client";

import React, { useState } from "react";
import { Bookmark, CalendarPlus, Download } from "lucide-react";
import {
  Button,
  FormField,
  Input,
  Modal,
  Select,
  Textarea,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { CandidateListingItem } from "@/types";

interface CandidateDetailActionsProps {
  candidate: CandidateListingItem;
}

export function CandidateDetailActions({
  candidate,
}: CandidateDetailActionsProps) {
  const { savedCandidateIds, toggleSaveCandidate, showToast } = usePortalState();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [roleTitle, setRoleTitle] = useState("Senior Full Stack Engineer");
  const [roundType, setRoundType] = useState("Video Screening (30 mins)");
  const [note, setNote] = useState("");

  const isSaved = savedCandidateIds.includes(candidate.id);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteOpen(false);
    setNote("");
    showToast(
      `Demo interview invite prepared for ${candidate.name} (${roundType}).`,
      "success"
    );
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="emerald"
          size="md"
          pill
          onClick={() => setInviteOpen(true)}
        >
          <CalendarPlus className="h-4 w-4" />
          Invite to Interview
        </Button>

        <Button
          variant="outline"
          size="md"
          pill
          onClick={() => toggleSaveCandidate(candidate.id, candidate.name)}
          className={cn(
            isSaved && "border-blue-600 bg-blue-50 text-blue-700"
          )}
        >
          <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          {isSaved ? "Shortlisted" : "Shortlist Talent"}
        </Button>

        <Button
          variant="secondary"
          size="md"
          pill
          onClick={() =>
            showToast(
              `Resume PDF preview prepared for ${candidate.name} (frontend demo).`,
              "info"
            )
          }
        >
          <Download className="h-4 w-4" />
          CV Preview
        </Button>
      </div>

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title={`Invite ${candidate.name}`}
        subtitle={`${candidate.headline} · ${candidate.availability}`}
        size="md"
      >
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <FormField label="Target Job Opening" htmlFor="invite-role" required>
            <Input
              id="invite-role"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
            />
          </FormField>

          <FormField label="Interview Format" htmlFor="invite-round" required>
            <Select
              id="invite-round"
              value={roundType}
              onChange={(e) => setRoundType(e.target.value)}
            >
              <option value="Video Screening (30 mins)">Video Screening (30 mins)</option>
              <option value="Technical Pairing Round (60 mins)">Technical Pairing Round (60 mins)</option>
              <option value="Hiring Manager Discussion">Hiring Manager Discussion</option>
              <option value="In-Person Studio Loop">In-Person Studio Loop</option>
            </Select>
          </FormField>

          <FormField label="Message to Candidate" htmlFor="invite-note">
            <Textarea
              id="invite-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`Hi ${candidate.name.split(" ")[0]}, your background aligns strongly with our team...`}
            />
          </FormField>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setInviteOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="emerald" pill>
              Send Demo Invite
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
