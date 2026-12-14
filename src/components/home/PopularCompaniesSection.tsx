import { ArrowRight } from "lucide-react";
import { CompanyCard } from "@/components/companies";
import { ButtonLink, SectionHeader } from "@/components/ui";
import type { Company } from "@/types";

interface PopularCompaniesSectionProps {
  companies: Company[];
}

export function PopularCompaniesSection({
  companies,
}: PopularCompaniesSectionProps) {
  return (
    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Verified Hiring Partners"
          title="Popular"
          highlight="Companies"
          subtitle="Follow fast-growing startups, FinTech innovators, and enterprise engineering hubs actively recruiting on JobMitra."
          action={
            <ButtonLink href="/companies" variant="outline" size="sm" pill>
              View All Companies
              <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {companies.slice(0, 6).map((company) => (
            <CompanyCard key={company.id} company={company} variant="grid" />
          ))}
        </div>
      </div>
    </section>
  );
}
