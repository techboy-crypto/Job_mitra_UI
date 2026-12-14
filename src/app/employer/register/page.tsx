import type { Metadata } from "next";
import { AuthShell, RegisterForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Create Employer Hiring Account | JobMitra",
  description:
    "Set up your verified company profile on JobMitra to post openings and hire engineers, designers, analysts, and freshers.",
};

export default function EmployerRegisterPage() {
  return (
    <AuthShell
      audience="employer"
      eyebrow="Employer Onboarding"
      title="Launch Your Team's"
      highlight="Hiring Workspace"
      subtitle="Verify your organization profile, publish structured INR salary bands, and connect with vetted talent across India."
      highlights={[
        "Structured job posting workflow ready in under 2 minutes",
        "Access verified candidates filtered by notice period & relocation",
        "Dedicated applicant shortlisting and interview scheduling boards",
        "Quick company profile & recruiting team onboarding",
      ]}
      switchPrompt="Applying for roles as an individual?"
      switchLinkLabel="Create Candidate Account"
      switchHref="/register"
    >
      <RegisterForm defaultRole="employer" />
    </AuthShell>
  );
}
