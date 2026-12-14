import type { Metadata } from "next";
import { CandidateSettingsClient } from "@/components/candidate";
import { getCandidatePayments } from "@/services";

export const metadata: Metadata = {
  title: "Account Settings & Billing | Candidate Workspace | JobMitra",
  description:
    "Update password, notification preferences, privacy toggles, and candidate plan invoices.",
};

export default async function CandidateSettingsPage() {
  const payments = await getCandidatePayments();
  return <CandidateSettingsClient payments={payments} />;
}
