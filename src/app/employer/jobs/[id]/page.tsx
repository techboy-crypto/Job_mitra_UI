import { Suspense } from "react";
import type { Metadata } from "next";
import { EmployerJobDetailView } from "@/components/employer";

export const metadata: Metadata = {
  title: "Job Details | Employer Workspace | JobMitra",
  description:
    "View and manage job listing requirements, salary range, skills, and hiring status.",
};

async function EmployerJobDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EmployerJobDetailView jobId={id} />;
}

export default function EmployerJobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <EmployerJobDetailLoader params={params} />
    </Suspense>
  );
}
