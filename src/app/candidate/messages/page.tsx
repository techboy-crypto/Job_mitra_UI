import type { Metadata } from "next";
import { CandidateMessagesClient } from "@/components/candidate";
import { getCandidateMessages } from "@/services";

export const metadata: Metadata = {
  title: "Recruiter Messages | Candidate Workspace | JobMitra",
  description:
    "Communicate directly with hiring teams and interview coordinators on JobMitra.",
};

export default async function CandidateMessagesPage() {
  const threads = await getCandidateMessages();
  return <CandidateMessagesClient initialThreads={threads} />;
}
