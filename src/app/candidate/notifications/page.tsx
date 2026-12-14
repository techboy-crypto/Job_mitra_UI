import type { Metadata } from "next";
import { CandidateNotificationsClient } from "@/components/candidate";
import { getCandidateAlerts, getCandidateNotifications } from "@/services";

export const metadata: Metadata = {
  title: "Notifications & Job Alerts | Candidate Workspace | JobMitra",
  description:
    "Manage recruiter updates, interview notifications, and custom Indian city/salary job alerts.",
};

export default async function CandidateNotificationsPage() {
  const [notifications, alerts] = await Promise.all([
    getCandidateNotifications(),
    getCandidateAlerts(),
  ]);

  return (
    <CandidateNotificationsClient
      initialNotifications={notifications}
      initialAlerts={alerts}
    />
  );
}
