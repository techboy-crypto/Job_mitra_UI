import type { Metadata } from "next";
import { CandidateResumeBuilderClient } from "@/components/candidate";
import { getDemoCandidateProfile } from "@/services";

export const metadata: Metadata = {
  title: "ATS Resume Builder | JobMitra",
  description:
    "Build and preview an ATS-friendly single-column Indian resume with experience, projects, education, and skills.",
};

export default async function CandidateResumeBuilderPage() {
  const profile = await getDemoCandidateProfile();
  return <CandidateResumeBuilderClient initialProfile={profile} />;
}
