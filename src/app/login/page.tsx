import type { Metadata } from "next";
import { AuthShell, LoginForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Job Seeker Sign In | JobMitra",
  description:
    "Sign in to your JobMitra candidate workspace to track applied jobs, saved openings, interviews, and resume versions.",
};

export default function LoginPage() {
  return (
    <AuthShell
      audience="candidate"
      eyebrow="Candidate Workspace Access"
      title="Continue Your"
      highlight="Career Journey"
      subtitle="Sign in to track active applications, manage ATS resume versions, and join scheduled employer interviews."
      highlights={[
        "Monitor live application statuses and interview slots",
        "Save favorite roles and receive tailored INR salary alerts",
        "Update your Open to Work visibility in one click",
        "Sign in with your registered JobMitra email and password",
      ]}
      switchPrompt="Recruiting for a company?"
      switchLinkLabel="Go to Employer Login"
      switchHref="/employer/login"
    >
      <LoginForm defaultRole="candidate" />
    </AuthShell>
  );
}
