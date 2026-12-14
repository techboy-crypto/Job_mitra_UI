import type { Metadata } from "next";
import { Footer, Header } from "@/components/layout";
import { LocationsDirectoryClient } from "@/components/search";
import { PageHero } from "@/components/shared";
import { JOBS } from "@/data";
import { getLocations } from "@/services";

export const metadata: Metadata = {
  title: "Browse Jobs by Indian City & Remote | JobMitra",
  description:
    "Compare average INR packages, active roles, and hiring industries across Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, and Remote India.",
};

export default async function LocationsPage() {
  const locations = await getLocations();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Locations" },
          ]}
          eyebrow="Pan-India Hiring Hubs"
          eyebrowVariant="emerald"
          title="Jobs by Indian"
          highlight="Location"
          subtitle="Explore metro engineering centers, rising Tier-2 corridors, and 100% remote teams hiring across India."
        />
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <LocationsDirectoryClient locations={locations} jobs={JOBS} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
