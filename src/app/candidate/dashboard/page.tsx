import type { Metadata } from "next";
import { CandidateDashboardView } from "@/components/candidate";

export const metadata: Metadata = {
  title: "Candidate Dashboard | JobMitra",
  description:
    "Track applications, saved jobs, upcoming interviews, and recommended Indian openings in your candidate workspace.",
};

export default function CandidateDashboardPage() {
  return <CandidateDashboardView />;
}
