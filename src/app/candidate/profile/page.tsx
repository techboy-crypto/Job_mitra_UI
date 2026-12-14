import type { Metadata } from "next";
import { CandidateProfileView } from "@/components/candidate";

export const metadata: Metadata = {
  title: "My Candidate Profile | JobMitra",
  description:
    "View your JobMitra candidate profile, target role, compensation details, and uploaded resume.",
};

export default function CandidateProfilePage() {
  return <CandidateProfileView />;
}
