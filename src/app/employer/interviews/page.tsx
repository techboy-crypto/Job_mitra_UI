import type { Metadata } from "next";
import { EmployerInterviewsClient } from "@/components/employer";
import { getEmployerApplicants, getEmployerInterviews } from "@/services";

export const metadata: Metadata = {
  title: "Interview Management | Employer Workspace | JobMitra",
  description:
    "Schedule Google Meet, Zoom, and on-site interview rounds with candidates and hiring panelists.",
};

export default async function EmployerInterviewsPage() {
  const [interviews, applicants] = await Promise.all([
    getEmployerInterviews(),
    getEmployerApplicants(),
  ]);
  return (
    <EmployerInterviewsClient
      initialInterviews={interviews}
      applicants={applicants}
    />
  );
}
