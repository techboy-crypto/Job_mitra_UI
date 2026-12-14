import type { Metadata } from "next";
import { Footer, Header } from "@/components/layout";
import { BlogDirectoryClient, PageHero } from "@/components/shared";
import { getBlogPosts } from "@/services";

export const metadata: Metadata = {
  title: "Career Blog & Hiring Playbooks | JobMitra",
  description:
    "Read Indian tech interview guides, fresher resume tips, CTC breakup breakdowns, and remote work insights.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Career Blog" },
          ]}
          eyebrow="Guides & Playbooks"
          title="JobMitra Career"
          highlight="Insights"
          subtitle="Practical playbooks on system design interviews, ATS resumes, CTC salary structures, and hiring velocity across India."
        />
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BlogDirectoryClient posts={posts} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
