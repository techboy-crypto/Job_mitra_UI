import type { Metadata } from "next";
import { AuthShell, RegisterForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Create Free Job Seeker Account | JobMitra",
  description:
    "Register for free on JobMitra to apply for verified jobs across India, build ATS-ready resumes, and discover fresher openings.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      audience="candidate"
      eyebrow="100% Free for Job Seekers"
      title="Start Applying to"
      highlight="Verified Teams"
      subtitle="Create your candidate profile once, build multiple role-focused resumes, and apply seamlessly across India."
      highlights={[
        "Zero registration or placement fees for job seekers and freshers",
        "Dedicated 0-1 year campus & graduate openings alongside senior roles",
        "Transparent INR LPA salary packages listed upfront",
        "Instant profile setup with your current and preferred roles",
      ]}
      switchPrompt="Looking to hire talent instead?"
      switchLinkLabel="Register as Employer"
      switchHref="/employer/register"
    >
      <RegisterForm defaultRole="candidate" />
    </AuthShell>
  );
}
