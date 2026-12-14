import type { Metadata } from "next";
import { EmployerJobForm } from "@/components/employer";

export const metadata: Metadata = {
  title: "Post a Job | Employer Workspace | JobMitra",
  description:
    "Publish a verified job opening with INR salary band, work mode, and core skills across Indian tech hubs.",
};

export default function EmployerPostJobPage() {
  return <EmployerJobForm mode="create" />;
}
