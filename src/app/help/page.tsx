import type { Metadata } from "next";
import { Footer, Header } from "@/components/layout";
import { HelpCenterClient, PageHero } from "@/components/shared";
import { getHelpTopics } from "@/services";

export const metadata: Metadata = {
  title: "Help & Support Center | JobMitra",
  description:
    "Step-by-step walkthroughs for job seekers, employers, resume optimization, interview tracking, and account safety on JobMitra.",
};

export default async function HelpPage() {
  const topics = await getHelpTopics();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Help & Support" },
          ]}
          eyebrow="Step-by-Step Guides"
          eyebrowVariant="emerald"
          title="JobMitra"
          highlight="Help Center"
          subtitle="Follow clear walkthroughs to get shortlisted faster or streamline your team's interview pipeline."
        />
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <HelpCenterClient topics={topics} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
