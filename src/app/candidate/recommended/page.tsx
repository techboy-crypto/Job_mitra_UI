import type { Metadata } from "next";
import { CandidateRecommendedClient } from "@/components/candidate";
import { JOBS } from "@/data";
import { getDemoCandidateProfile } from "@/services";

export const metadata: Metadata = {
  title: "Recommended Jobs | Candidate Workspace | JobMitra",
  description:
    "Browse personalized Indian tech and business job matches tailored to your profile skills and city preferences.",
};

export default async function CandidateRecommendedPage() {
  const profile = await getDemoCandidateProfile();
  return <CandidateRecommendedClient profile={profile} allJobs={JOBS} />;
}
