import type { Metadata } from "next";
import { EmployerApplicantsBoard } from "@/components/employer";
import { getEmployerApplicants, getEmployerJobs } from "@/services";

export const metadata: Metadata = {
  title: "Applicants Listing | Employer Workspace | JobMitra",
  description:
    "Review incoming applications, compare match scores, shortlist strong fits, and manage candidate pipelines.",
};

export default async function EmployerApplicantsPage() {
  const [applicants, jobs] = await Promise.all([
    getEmployerApplicants(),
    getEmployerJobs(),
  ]);
  return (
    <EmployerApplicantsBoard
      initialApplicants={applicants}
      jobs={jobs}
      mode="all"
    />
  );
}
