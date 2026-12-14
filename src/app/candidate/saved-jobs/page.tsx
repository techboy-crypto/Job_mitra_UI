import type { Metadata } from "next";
import { CandidateSavedJobsClient } from "@/components/candidate";
import { JOBS } from "@/data";

export const metadata: Metadata = {
  title: "Saved Jobs | Candidate Workspace | JobMitra",
  description:
    "Review and apply to bookmarked jobs across India from your JobMitra workspace.",
};

export default function CandidateSavedJobsPage() {
  return <CandidateSavedJobsClient allJobs={JOBS} />;
}
