import type { Metadata } from "next";
import { EmployerApplicantsBoard } from "@/components/employer";
import { getEmployerApplicants, getEmployerJobs } from "@/services";

export const metadata: Metadata = {
  title: "Shortlisted Candidates | Employer Workspace | JobMitra",
  description:
    "Manage shortlisted applicants, panel interview rounds, and final hiring decisions.",
};

export default async function EmployerShortlistedPage() {
  const [applicants, jobs] = await Promise.all([
    getEmployerApplicants(),
    getEmployerJobs(),
  ]);
  return (
    <EmployerApplicantsBoard
      initialApplicants={applicants}
      jobs={jobs}
      mode="shortlisted"
    />
  );
}
