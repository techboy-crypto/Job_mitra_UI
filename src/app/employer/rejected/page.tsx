import type { Metadata } from "next";
import { EmployerApplicantsBoard } from "@/components/employer";
import { getEmployerApplicants, getEmployerJobs } from "@/services";

export const metadata: Metadata = {
  title: "Rejected Candidates | Employer Workspace | JobMitra",
  description:
    "Review rejected applications and evaluation notes or reconsider profiles for future openings.",
};

export default async function EmployerRejectedPage() {
  const [applicants, jobs] = await Promise.all([
    getEmployerApplicants(),
    getEmployerJobs(),
  ]);
  return (
    <EmployerApplicantsBoard
      initialApplicants={applicants}
      jobs={jobs}
      mode="rejected"
    />
  );
}
