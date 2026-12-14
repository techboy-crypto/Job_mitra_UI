import type { Metadata } from "next";
import { EmployerProfileEditForm } from "@/components/employer";

export const metadata: Metadata = {
  title: "Edit Company Profile | Employer Workspace | JobMitra",
  description:
    "Update your company identity, recruiter details, website, logo, and office address.",
};

export default function EmployerProfileEditPage() {
  return <EmployerProfileEditForm />;
}
