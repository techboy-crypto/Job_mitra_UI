import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationDetailClient } from "@/components/candidate";
import { CANDIDATE_APPLICATIONS } from "@/data";

export function generateStaticParams() {
  return CANDIDATE_APPLICATIONS.map((app) => ({ id: app.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const app = CANDIDATE_APPLICATIONS.find((item) => item.id === id);
  if (!app) return { title: "Application Not Found | JobMitra" };
  return {
    title: `${app.jobTitle} — Application Tracking | JobMitra`,
    description: app.stageNote,
  };
}

export default async function CandidateApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = CANDIDATE_APPLICATIONS.find((item) => item.id === id);
  if (!application) notFound();

  return <ApplicationDetailClient application={application} />;
}
