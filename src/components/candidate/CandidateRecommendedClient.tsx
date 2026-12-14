"use client";

import React, { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { JobCard } from "@/components/jobs";
import { DashboardShell } from "@/components/layout";
import { Badge, ButtonLink, Tabs } from "@/components/ui";
import type { CandidateProfile, Job } from "@/types";

interface CandidateRecommendedClientProps {
  profile: CandidateProfile;
  allJobs: Job[];
}

export function CandidateRecommendedClient({
  profile,
  allJobs,
}: CandidateRecommendedClientProps) {
  const [filterTab, setFilterTab] = useState<"all" | "remote" | "fresher">("all");

  const scoredJobs = useMemo(() => {
    const profileSkillsLower = profile.skills.map((s) => s.toLowerCase());
    return allJobs
      .map((job) => {
        const matchedSkills = job.skills.filter((sk) =>
          profileSkillsLower.some(
            (ps) => sk.toLowerCase().includes(ps) || ps.includes(sk.toLowerCase())
          )
        );
        const locationMatch = profile.preferredLocations
          .toLowerCase()
          .includes(job.location.toLowerCase());
        const score =
          matchedSkills.length * 20 +
          (locationMatch ? 20 : 0) +
          (job.isFeatured ? 10 : 0);

        return { job, matchedSkills, locationMatch, score };
      })
      .filter(({ job }) => {
        if (filterTab === "remote") return job.workMode === "Remote";
        if (filterTab === "fresher") return job.isFresherFriendly;
        return true;
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [allJobs, profile, filterTab]);

  return (
    <DashboardShell
      role="candidate"
      title="Recommended Jobs"
      subtitle={`Personalized openings ranked for ${profile.skills.slice(0, 4).join(", ")} and ${profile.preferredLocations}.`}
      headerActions={
        <ButtonLink href="/candidate/profile/edit" variant="outline" size="sm" pill>
          Tune Preferences
        </ButtonLink>
      }
    >
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:flex-row sm:items-center">
        <Tabs
          items={[
            { id: "all", label: "Top Skill Matches" },
            { id: "remote", label: "Remote Only" },
            { id: "fresher", label: "Fresher & Early Career" },
          ]}
          activeId={filterTab}
          onChange={(id) => setFilterTab(id as "all" | "remote" | "fresher")}
        />
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <Sparkles className="h-4 w-4" />
          Ranked by skill &amp; hub match
        </span>
      </div>

      <div className="space-y-4">
        {scoredJobs.map(({ job, matchedSkills, locationMatch, score }) => (
          <div key={job.id} className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 px-1">
              <Badge variant="emerald">{Math.min(98, Math.max(68, score))}% Match</Badge>
              {matchedSkills.length > 0 && (
                <span className="text-xs font-medium text-slate-600">
                  Matches: {matchedSkills.join(", ")}
                </span>
              )}
              {locationMatch && (
                <span className="text-xs font-semibold text-blue-600">
                  · Preferred City Hub
                </span>
              )}
            </div>
            <JobCard job={job} variant="list" />
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
