import type { Metadata } from "next";
import { CandidateFollowingsClient } from "@/components/candidate";
import { COMPANIES } from "@/data";

export const metadata: Metadata = {
  title: "Followed Companies | Candidate Workspace | JobMitra",
  description:
    "View verified Indian startups and enterprises you follow on JobMitra.",
};

export default function CandidateFollowingsPage() {
  return <CandidateFollowingsClient allCompanies={COMPANIES} />;
}
