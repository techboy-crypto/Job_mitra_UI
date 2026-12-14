import type { Metadata } from "next";
import { AuthShell, LoginForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Employer & Recruiter Sign In | JobMitra",
  description:
    "Access your JobMitra Employer Dashboard to manage active jobs, shortlist applicants, and coordinate interviews.",
};

export default function EmployerLoginPage() {
  return (
    <AuthShell
      audience="employer"
      eyebrow="Employer & Recruiter Portal"
      title="Hire Verified"
      highlight="Indian Talent Faster"
      subtitle="Sign in to manage open requisitions, review candidate resumes, shortlist top fits, and coordinate interviews."
      highlights={[
        "Publish verified roles across Bengaluru, Mumbai, Delhi NCR & Remote",
        "Move applicants across Under Review, Shortlisted, and Interview stages",
        "Manage multiple hiring managers, office hubs, and active job slots",
        "Sign in with your registered Employee / Employer work email",
      ]}
      switchPrompt="Looking for a job?"
      switchLinkLabel="Go to Candidate Login"
      switchHref="/login"
    >
      <LoginForm defaultRole="employer" />
    </AuthShell>
  );
}
