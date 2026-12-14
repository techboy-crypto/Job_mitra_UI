import type { Metadata } from "next";
import { CandidateProfileEditForm } from "@/components/candidate";

export const metadata: Metadata = {
  title: "Edit Candidate Profile | JobMitra",
  description:
    "Update your JobMitra candidate profile, salary expectations, experience, cities, and resume.",
};

export default function CandidateProfileEditPage() {
  return <CandidateProfileEditForm />;
}
