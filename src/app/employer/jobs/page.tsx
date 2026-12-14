import type { Metadata } from "next";
import { EmployerJobsClient } from "@/components/employer";

export const metadata: Metadata = {
  title: "Manage Jobs | Employer Workspace | JobMitra",
  description:
    "View, edit, publish, or inspect your posted JobMitra openings using live backend APIs.",
};

export default function EmployerManageJobsPage() {
  return <EmployerJobsClient />;
}
