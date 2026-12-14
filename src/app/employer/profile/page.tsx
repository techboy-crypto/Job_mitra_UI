import type { Metadata } from "next";
import { EmployerProfileView } from "@/components/employer";

export const metadata: Metadata = {
  title: "Company Profile | Employer Workspace | JobMitra",
  description:
    "Preview your verified organization profile, recruiter identity, website, and office address.",
};

export default function EmployerProfilePage() {
  return <EmployerProfileView />;
}
