import type { Metadata } from "next";
import { Footer, Header } from "@/components/layout";
import { CategoriesDirectoryClient } from "@/components/search";
import { PageHero } from "@/components/shared";
import { getCategories, getIndustries } from "@/services";

export const metadata: Metadata = {
  title: "Browse Job Categories & Industries | JobMitra",
  description:
    "Explore job opportunities by career function and hiring industry across India.",
};

export default async function CategoriesPage() {
  const [categories, industries] = await Promise.all([
    getCategories(),
    getIndustries(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Categories" },
          ]}
          eyebrow="Explore By Domain"
          title="Job Categories &"
          highlight="Industries"
          subtitle="Jump straight into verified Indian hiring streams across software, product design, data science, finance, and enterprise ops."
        />
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <CategoriesDirectoryClient
              categories={categories}
              industries={industries}
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
