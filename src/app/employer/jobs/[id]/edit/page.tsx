import { Suspense } from "react";
import type { Metadata } from "next";
import { EmployerJobForm } from "@/components/employer";

export const metadata: Metadata = {
  title: "Edit Job Opening | Employer Workspace | JobMitra",
  description:
    "Edit compensation, skills, deadlines, and hiring status for your JobMitra listing.",
};

async function EmployerEditJobLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EmployerJobForm mode="edit" jobId={id} />;
}

export default function EmployerEditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <EmployerEditJobLoader params={params} />
    </Suspense>
  );
}
