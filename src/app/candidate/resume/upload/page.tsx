import type { Metadata } from "next";
import { CandidateResumeUploadClient } from "@/components/candidate";
import { getDemoCandidateProfile } from "@/services";

export const metadata: Metadata = {
  title: "Upload Resume & Manage CVs | JobMitra",
  description:
    "Upload, organize, preview, and select default PDF/DOCX resumes for job applications on JobMitra.",
};

export default async function CandidateResumeUploadPage() {
  const profile = await getDemoCandidateProfile();
  return <CandidateResumeUploadClient initialCvs={profile.cvs} />;
}
