import type { Metadata } from "next";
import { CandidateApplicationsClient } from "@/components/candidate";
import { JOBS } from "@/data";
import { getCandidateApplications } from "@/services";

export const metadata: Metadata = {
  title: "Applied Jobs | Candidate Workspace | JobMitra",
  description:
    "Track your active job applications, recruiter reviews, shortlists, and interview timelines on JobMitra.",
};

export default async function CandidateApplicationsPage() {
  const applications = await getCandidateApplications();
  return (
    <CandidateApplicationsClient
      initialApplications={applications}
      allJobs={JOBS}
    />
  );
}
