"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  LayoutGrid,
  List,
  MapPin,
  RotateCcw,
  Search,
  Users,
  X,
} from "lucide-react";
import { CandidateCard } from "@/components/candidates";
import { FilterPanel, type FilterGroup } from "@/components/search";
import { Button, Input, Pagination, Select, ToggleSwitch } from "@/components/ui";
import { LOCATIONS } from "@/data";
import { paginateList } from "@/lib/utils";
import type { CandidateListingItem, WorkMode } from "@/types";

interface CandidatesDirectoryClientProps {
  initialCandidates: CandidateListingItem[];
}

const WORK_MODES: WorkMode[] = ["Hybrid", "Remote", "On-site"];
const AVAILABILITY_OPTIONS = [
  "Immediately available",
  "15 days notice",
  "30 days notice",
  "Open to fractional",
];
const EXPERIENCE_BANDS = [
  { value: "0-2", label: "0 - 2 Years" },
  { value: "2-5", label: "2 - 5 Years" },
  { value: "5+", label: "5+ Years" },
];

type CandidateSort = "relevant" | "experience_desc" | "notice";

export function CandidatesDirectoryClient({
  initialCandidates,
}: CandidatesDirectoryClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get("q") ?? "");
  const [selectedLocation, setSelectedLocation] = useState(
    searchParams.get("location") ?? ""
  );
  const [selectedWorkModes, setSelectedWorkModes] = useState<WorkMode[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [selectedExpBands, setSelectedExpBands] = useState<string[]>([]);
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([]);
  const [relocateOnly, setRelocateOnly] = useState(
    searchParams.get("relocate") === "true"
  );
  const [sortBy, setSortBy] = useState<CandidateSort>("relevant");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [page, setPage] = useState(1);

  const uniqueExpertise = useMemo(
    () => Array.from(new Set(initialCandidates.map((c) => c.expertiseFocus))).sort(),
    [initialCandidates]
  );

  const toggleItem = <T extends string>(
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    value: T
  ) => {
    setPage(1);
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleResetAll = () => {
    setKeyword("");
    setSelectedLocation("");
    setSelectedWorkModes([]);
    setSelectedAvailability([]);
    setSelectedExpBands([]);
    setSelectedExpertise([]);
    setRelocateOnly(false);
    setSortBy("relevant");
    setPage(1);
    router.replace("/candidates", { scroll: false });
  };

  const filteredCandidates = useMemo(() => {
    let list = [...initialCandidates];

    if (keyword.trim()) {
      const q = keyword.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.headline.toLowerCase().includes(q) ||
          c.expertiseFocus.toLowerCase().includes(q) ||
          c.skills.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (selectedLocation) {
      const loc = selectedLocation.toLowerCase();
      list = list.filter(
        (c) =>
          c.location.toLowerCase().includes(loc) ||
          c.workModel.toLowerCase().includes(loc)
      );
    }

    if (relocateOnly) {
      list = list.filter((c) => c.openToRelocate);
    }

    if (selectedWorkModes.length > 0) {
      list = list.filter((c) => selectedWorkModes.includes(c.workModel));
    }

    if (selectedAvailability.length > 0) {
      list = list.filter((c) => selectedAvailability.includes(c.availability));
    }

    if (selectedExpertise.length > 0) {
      list = list.filter((c) => selectedExpertise.includes(c.expertiseFocus));
    }

    if (selectedExpBands.length > 0) {
      list = list.filter((c) =>
        selectedExpBands.some((band) => {
          if (band === "0-2") return c.experienceYears <= 2;
          if (band === "2-5") return c.experienceYears >= 2 && c.experienceYears <= 5;
          if (band === "5+") return c.experienceYears >= 5;
          return true;
        })
      );
    }

    if (sortBy === "experience_desc") {
      list.sort((a, b) => b.experienceYears - a.experienceYears);
    } else if (sortBy === "notice") {
      const weight = (val: string) =>
        val.includes("Immediately")
          ? 0
          : val.includes("15 days")
            ? 1
            : val.includes("30 days")
              ? 2
              : 3;
      list.sort((a, b) => weight(a.availability) - weight(b.availability));
    }

    return list;
  }, [
    initialCandidates,
    keyword,
    selectedLocation,
    relocateOnly,
    selectedWorkModes,
    selectedAvailability,
    selectedExpertise,
    selectedExpBands,
    sortBy,
  ]);

  const paginated = useMemo(
    () => paginateList(filteredCandidates, page, 6),
    [filteredCandidates, page]
  );

  const filterGroups: FilterGroup[] = [
    {
      id: "expertise",
      title: "Domain / Expertise",
      options: uniqueExpertise.map((exp) => ({
        value: exp,
        label: exp,
        count: initialCandidates.filter((c) => c.expertiseFocus === exp).length,
      })),
      selectedValues: selectedExpertise,
      onToggle: (val) => toggleItem(setSelectedExpertise, val),
    },
    {
      id: "availability",
      title: "Notice Period / Availability",
      options: AVAILABILITY_OPTIONS.map((avail) => ({
        value: avail,
        label: avail,
        count: initialCandidates.filter((c) => c.availability === avail).length,
      })),
      selectedValues: selectedAvailability,
      onToggle: (val) => toggleItem(setSelectedAvailability, val),
    },
    {
      id: "work-mode",
      title: "Preferred Work Mode",
      options: WORK_MODES.map((m) => ({
        value: m,
        label: m,
        count: initialCandidates.filter((c) => c.workModel === m).length,
      })),
      selectedValues: selectedWorkModes,
      onToggle: (val) => toggleItem(setSelectedWorkModes, val as WorkMode),
    },
    {
      id: "experience",
      title: "Experience Level",
      options: EXPERIENCE_BANDS,
      selectedValues: selectedExpBands,
      onToggle: (val) => toggleItem(setSelectedExpBands, val),
    },
  ];

  const activeChips: Array<{ label: string; onRemove: () => void }> = [];
  if (keyword.trim()) {
    activeChips.push({
      label: `Skill / Role: "${keyword.trim()}"`,
      onRemove: () => setKeyword(""),
    });
  }
  if (selectedLocation) {
    activeChips.push({
      label: `Location: ${selectedLocation}`,
      onRemove: () => setSelectedLocation(""),
    });
  }
  if (relocateOnly) {
    activeChips.push({
      label: "Open to Relocate",
      onRemove: () => setRelocateOnly(false),
    });
  }
  selectedExpertise.forEach((e) =>
    activeChips.push({
      label: e,
      onRemove: () => toggleItem(setSelectedExpertise, e),
    })
  );
  selectedAvailability.forEach((a) =>
    activeChips.push({
      label: a,
      onRemove: () => toggleItem(setSelectedAvailability, a),
    })
  );
  selectedWorkModes.forEach((w) =>
    activeChips.push({
      label: w,
      onRemove: () => toggleItem(setSelectedWorkModes, w),
    })
  );
  selectedExpBands.forEach((b) =>
    activeChips.push({
      label: `Exp: ${b} yrs`,
      onRemove: () => toggleItem(setSelectedExpBands, b),
    })
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card md:grid-cols-12">
        <div className="md:col-span-6">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={keyword}
            onChange={(e) => {
              setPage(1);
              setKeyword(e.target.value);
            }}
            placeholder="Search candidate skill (React, Python, Figma) or role..."
            aria-label="Search talent pool"
          />
        </div>
        <div className="md:col-span-4">
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
            <Select
              value={selectedLocation}
              onChange={(e) => {
                setPage(1);
                setSelectedLocation(e.target.value);
              }}
              aria-label="Filter candidate city"
              className="pl-10"
            >
              <option value="">All Indian Cities &amp; Remote</option>
              {LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.city}>
                  {loc.city}
                </option>
              ))}
            </Select>
          </div>
        </div>
        <div className="md:col-span-2">
          <Button
            variant="outline"
            fullWidth
            onClick={handleResetAll}
            disabled={activeChips.length === 0}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
        <aside className="lg:col-span-4 xl:col-span-3">
          <FilterPanel
            groups={filterGroups}
            onReset={handleResetAll}
            activeCount={activeChips.length}
            headerSlot={
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 shadow-xs">
                <ToggleSwitch
                  checked={relocateOnly}
                  onChange={(checked) => {
                    setPage(1);
                    setRelocateOnly(checked);
                  }}
                  label="Open to Relocate"
                  description="Candidates flexible with relocation"
                />
              </div>
            }
          />
        </aside>

        <div className="min-w-0 space-y-5 lg:col-span-8 xl:col-span-9">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/75 bg-white p-4 shadow-card sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-base font-bold text-slate-900">
                {filteredCandidates.length}{" "}
                {filteredCandidates.length === 1 ? "Candidate Profile" : "Candidate Profiles"}
              </p>
              <p className="text-xs text-slate-500">
                Verified professionals &amp; freshers available for recruiter interviews
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="w-48">
                <Select
                  aria-label="Sort candidates"
                  value={sortBy}
                  onChange={(e) => {
                    setPage(1);
                    setSortBy(e.target.value as CandidateSort);
                  }}
                >
                  <option value="relevant">Best Match</option>
                  <option value="notice">Shortest Notice Period</option>
                  <option value="experience_desc">Highest Experience</option>
                </Select>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          )}

          {paginated.results.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 gap-5 md:grid-cols-2"
                  : "space-y-4"
              }
            >
              {paginated.results.map((cand) => (
                <CandidateCard
                  key={cand.id}
                  candidate={cand}
                  variant={viewMode}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Users className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                No candidate profiles matched
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Adjust notice period, skills, or city filters to browse more talent.
              </p>
              <Button variant="primary" pill className="mt-5" onClick={handleResetAll}>
                Show All Talent Profiles
              </Button>
            </div>
          )}

          <Pagination
            currentPage={paginated.page}
            totalPages={paginated.totalPages}
            totalItems={paginated.count}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </div>
      </div>
    </div>
  );
}
