import type { Metadata } from "next";
import { CandidateInterviewsClient } from "@/components/candidate";
import { getCandidateInterviews } from "@/services";

export const metadata: Metadata = {
  title: "Interview Schedule | Candidate Workspace | JobMitra",
  description:
    "View upcoming interview rounds, video conference links, panelist details, and preparation checklists.",
};

export default async function CandidateInterviewsPage() {
  const interviews = await getCandidateInterviews();
  return <CandidateInterviewsClient initialInterviews={interviews} />;
}
