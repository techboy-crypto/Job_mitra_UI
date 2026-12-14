import type { Metadata } from "next";
import { EmployerDashboardView } from "@/components/employer";

export const metadata: Metadata = {
  title: "Employer Dashboard | JobMitra",
  description:
    "Monitor active job listings, incoming applicants, shortlisted candidates, and scheduled interview rounds.",
};

export default function EmployerDashboardPage() {
  return <EmployerDashboardView />;
}
