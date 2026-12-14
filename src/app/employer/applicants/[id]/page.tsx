import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmployerApplicantDetailClient } from "@/components/employer";
import { EMPLOYER_APPLICANTS } from "@/data";
import { getEmployerApplicantById } from "@/services";

export function generateStaticParams() {
  return EMPLOYER_APPLICANTS.map((appl) => ({ id: appl.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const applicant = await getEmployerApplicantById(id);
  if (!applicant) return { title: "Applicant Not Found | JobMitra" };
  return {
    title: `${applicant.name} — Candidate Review | JobMitra`,
    description: `${applicant.headline} · ${applicant.appliedJobTitle}`,
  };
}

export default async function EmployerApplicantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const applicant = await getEmployerApplicantById(id);
  if (!applicant) notFound();

  return <EmployerApplicantDetailClient applicant={applicant} />;
}
