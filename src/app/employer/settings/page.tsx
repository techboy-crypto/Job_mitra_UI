import type { Metadata } from "next";
import { EmployerSettingsClient } from "@/components/employer";
import { getEmployerPayments } from "@/services";

export const metadata: Metadata = {
  title: "Employer Settings & Billing | JobMitra",
  description:
    "Configure team notifications, GST tax details, security credentials, and view hiring plan invoices.",
};

export default async function EmployerSettingsPage() {
  const payments = await getEmployerPayments();
  return <EmployerSettingsClient payments={payments} />;
}
