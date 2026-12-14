"use client";

import React, { useMemo } from "react";
import { Building2 } from "lucide-react";
import { CompanyCard } from "@/components/companies";
import { DashboardShell } from "@/components/layout";
import { ButtonLink } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import type { Company } from "@/types";

interface CandidateFollowingsClientProps {
  allCompanies: Company[];
}

export function CandidateFollowingsClient({
  allCompanies,
}: CandidateFollowingsClientProps) {
  const { followedCompanyIds } = usePortalState();

  const followedCompanies = useMemo(
    () => allCompanies.filter((c) => followedCompanyIds.includes(c.id)),
    [allCompanies, followedCompanyIds]
  );

  return (
    <DashboardShell
      role="candidate"
      title="Followed Companies"
      subtitle="Get priority updates when teams you follow publish new roles across India."
      headerActions={
        <ButtonLink href="/companies" variant="outline" size="sm" pill>
          Discover Employers
        </ButtonLink>
      }
    >
      {followedCompanies.length > 0 ? (
        <div className="space-y-4">
          {followedCompanies.map((company) => (
            <CompanyCard key={company.id} company={company} variant="list" />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
          <Building2 className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
            Not following any companies yet
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Follow startups and engineering orgs to track new openings first.
          </p>
          <ButtonLink href="/companies" variant="primary" pill className="mt-5">
            Browse Companies
          </ButtonLink>
        </div>
      )}
    </DashboardShell>
  );
}
