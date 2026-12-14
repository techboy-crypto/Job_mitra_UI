"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  LayoutGrid,
  List,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { JobCard } from "@/components/jobs";
import { FilterPanel, SearchBar, type FilterGroup } from "@/components/search";
import { Button, Pagination, Select, ToggleSwitch } from "@/components/ui";
import { paginateList } from "@/lib/utils";
import type { ExperienceLevel, Job, JobType, WorkMode } from "@/types";

interface JobsDirectoryClientProps {
  initialJobs: Job[];
}

const JOB_TYPES: JobType[] = [
  "Full Time",
  "Internship",
  "Contract",
  "Part Time",
  "Freelance",
];
const WORK_MODES: WorkMode[] = ["Hybrid", "Remote", "On-site"];
const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  "Fresher (0-1 yrs)",
  "Junior (1-3 yrs)",
  "Mid-Level (3-6 yrs)",
  "Senior (6-10 yrs)",
];
const SALARY_BANDS = [
  { value: "0-8", label: "Up to ₹8 LPA" },
  { value: "8-15", label: "₹8 - ₹15 LPA" },
  { value: "15-25", label: "₹15 - ₹25 LPA" },
  { value: "25+", label: "₹25+ LPA" },
];

type SortOption = "recent" | "featured" | "salary_desc" | "salary_asc";

export function JobsDirectoryClient({ initialJobs }: JobsDirectoryClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlQ = searchParams.get("q") ?? "";
  const urlCategory = searchParams.get("category") ?? "";
  const urlIndustry = searchParams.get("industry") ?? "";
  const urlLocation = searchParams.get("location") ?? "";
  const urlFresher = searchParams.get("fresher") === "true";
  const urlSortParam = searchParams.get("sort");
  const initialSort: SortOption =
    urlSortParam === "featured" ||
    urlSortParam === "salary_desc" ||
    urlSortParam === "salary_asc"
      ? urlSortParam
      : "recent";

  const [selectedJobTypes, setSelectedJobTypes] = useState<JobType[]>([]);
  const [selectedWorkModes, setSelectedWorkModes] = useState<WorkMode[]>([]);
  const [selectedExp, setSelectedExp] = useState<ExperienceLevel[]>([]);
  const [selectedSalaryBands, setSelectedSalaryBands] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [fresherLocal, setFresherLocal] = useState<boolean | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [page, setPage] = useState(1);

  const fresherActive = fresherLocal !== null ? fresherLocal : urlFresher;

  const updateUrlParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(patch).forEach(([key, val]) => {
      if (!val) next.delete(key);
      else next.set(key, val);
    });
    const qs = next.toString();
    setPage(1);
    router.replace(qs ? `/jobs?${qs}` : "/jobs", { scroll: false });
  };

  const toggleItem = <T extends string>(
    list: T[],
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    value: T
  ) => {
    setPage(1);
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleResetAll = () => {
    setSelectedJobTypes([]);
    setSelectedWorkModes([]);
    setSelectedExp([]);
    setSelectedSalaryBands([]);
    setSelectedIndustries([]);
    setFresherLocal(false);
    setSortBy("recent");
    setPage(1);
    router.replace("/jobs", { scroll: false });
  };

  const uniqueIndustries = useMemo(
    () => Array.from(new Set(initialJobs.map((j) => j.industry))).sort(),
    [initialJobs]
  );

  const filteredJobs = useMemo(() => {
    let list = [...initialJobs];

    if (urlQ.trim()) {
      const q = urlQ.toLowerCase().trim();
      list = list.filter(
        (job) =>
          job.title.toLowerCase().includes(q) ||
          job.companyName.toLowerCase().includes(q) ||
          job.category.toLowerCase().includes(q) ||
          job.industry.toLowerCase().includes(q) ||
          job.skills.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (urlCategory) {
      const cat = urlCategory.toLowerCase();
      list = list.filter(
        (job) =>
          job.category.toLowerCase().includes(cat) ||
          job.industry.toLowerCase().includes(cat)
      );
    }

    if (urlIndustry) {
      const ind = urlIndustry.toLowerCase();
      list = list.filter((job) => job.industry.toLowerCase().includes(ind));
    }

    if (urlLocation) {
      const loc = urlLocation.toLowerCase();
      list = list.filter(
        (job) =>
          job.location.toLowerCase().includes(loc) ||
          job.state.toLowerCase().includes(loc) ||
          job.workMode.toLowerCase().includes(loc)
      );
    }

    if (fresherActive) {
      list = list.filter((job) => job.isFresherFriendly);
    }

    if (selectedJobTypes.length > 0) {
      list = list.filter((job) => selectedJobTypes.includes(job.jobType));
    }

    if (selectedWorkModes.length > 0) {
      list = list.filter((job) => selectedWorkModes.includes(job.workMode));
    }

    if (selectedExp.length > 0) {
      list = list.filter((job) => selectedExp.includes(job.experienceLevel));
    }

    if (selectedIndustries.length > 0) {
      list = list.filter((job) => selectedIndustries.includes(job.industry));
    }

    if (selectedSalaryBands.length > 0) {
      list = list.filter((job) =>
        selectedSalaryBands.some((band) => {
          switch (band) {
            case "0-8":
              return job.salaryMaxLpa <= 10;
            case "8-15":
              return job.salaryMaxLpa >= 8 && job.salaryMinLpa <= 16;
            case "15-25":
              return job.salaryMaxLpa >= 15 && job.salaryMinLpa <= 26;
            case "25+":
              return job.salaryMaxLpa >= 25;
            default:
              return true;
          }
        })
      );
    }

    switch (sortBy) {
      case "salary_desc":
        list.sort((a, b) => b.salaryMaxLpa - a.salaryMaxLpa);
        break;
      case "salary_asc":
        list.sort((a, b) => a.salaryMinLpa - b.salaryMinLpa);
        break;
      case "featured":
        list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
        break;
      case "recent":
      default:
        list.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
        break;
    }

    return list;
  }, [
    initialJobs,
    urlQ,
    urlCategory,
    urlIndustry,
    urlLocation,
    fresherActive,
    selectedJobTypes,
    selectedWorkModes,
    selectedExp,
    selectedIndustries,
    selectedSalaryBands,
    sortBy,
  ]);

  const paginated = useMemo(
    () => paginateList(filteredJobs, page, 6),
    [filteredJobs, page]
  );

  const filterGroups: FilterGroup[] = [
    {
      id: "job-type",
      title: "Job Type",
      options: JOB_TYPES.map((type) => ({
        value: type,
        label: type,
        count: initialJobs.filter((j) => j.jobType === type).length,
      })),
      selectedValues: selectedJobTypes,
      onToggle: (val) => toggleItem(selectedJobTypes, setSelectedJobTypes, val as JobType),
    },
    {
      id: "work-mode",
      title: "Work Mode",
      options: WORK_MODES.map((mode) => ({
        value: mode,
        label: mode,
        count: initialJobs.filter((j) => j.workMode === mode).length,
      })),
      selectedValues: selectedWorkModes,
      onToggle: (val) => toggleItem(selectedWorkModes, setSelectedWorkModes, val as WorkMode),
    },
    {
      id: "experience",
      title: "Experience Level",
      options: EXPERIENCE_LEVELS.map((lvl) => ({
        value: lvl,
        label: lvl,
        count: initialJobs.filter((j) => j.experienceLevel === lvl).length,
      })),
      selectedValues: selectedExp,
      onToggle: (val) => toggleItem(selectedExp, setSelectedExp, val as ExperienceLevel),
    },
    {
      id: "salary",
      title: "Salary Package (INR)",
      options: SALARY_BANDS,
      selectedValues: selectedSalaryBands,
      onToggle: (val) => toggleItem(selectedSalaryBands, setSelectedSalaryBands, val),
    },
    {
      id: "industry",
      title: "Industry Sector",
      options: uniqueIndustries.map((ind) => ({
        value: ind,
        label: ind,
        count: initialJobs.filter((j) => j.industry === ind).length,
      })),
      selectedValues: selectedIndustries,
      onToggle: (val) => toggleItem(selectedIndustries, setSelectedIndustries, val),
    },
  ];

  const activeFilterChips: Array<{ label: string; onRemove: () => void }> = [];
  if (urlQ) {
    activeFilterChips.push({
      label: `Keyword: "${urlQ}"`,
      onRemove: () => updateUrlParams({ q: null }),
    });
  }
  if (urlCategory) {
    activeFilterChips.push({
      label: `Category: ${urlCategory}`,
      onRemove: () => updateUrlParams({ category: null }),
    });
  }
  if (urlIndustry) {
    activeFilterChips.push({
      label: `Industry: ${urlIndustry}`,
      onRemove: () => updateUrlParams({ industry: null }),
    });
  }
  if (urlLocation) {
    activeFilterChips.push({
      label: `Location: ${urlLocation}`,
      onRemove: () => updateUrlParams({ location: null }),
    });
  }
  if (fresherActive) {
    activeFilterChips.push({
      label: "Fresher Friendly (0-1 yrs)",
      onRemove: () => {
        setFresherLocal(false);
        updateUrlParams({ fresher: null });
      },
    });
  }
  selectedJobTypes.forEach((t) =>
    activeFilterChips.push({
      label: t,
      onRemove: () => toggleItem(selectedJobTypes, setSelectedJobTypes, t),
    })
  );
  selectedWorkModes.forEach((m) =>
    activeFilterChips.push({
      label: m,
      onRemove: () => toggleItem(selectedWorkModes, setSelectedWorkModes, m),
    })
  );
  selectedExp.forEach((e) =>
    activeFilterChips.push({
      label: e,
      onRemove: () => toggleItem(selectedExp, setSelectedExp, e),
    })
  );
  selectedSalaryBands.forEach((b) =>
    activeFilterChips.push({
      label: `CTC: ${SALARY_BANDS.find((s) => s.value === b)?.label ?? b}`,
      onRemove: () => toggleItem(selectedSalaryBands, setSelectedSalaryBands, b),
    })
  );
  selectedIndustries.forEach((i) =>
    activeFilterChips.push({
      label: i,
      onRemove: () => toggleItem(selectedIndustries, setSelectedIndustries, i),
    })
  );

  return (
    <div className="space-y-8">
      {/* Live Search Form synced with URL */}
      <SearchBar
        key={`${urlQ}-${urlCategory}-${urlLocation}`}
        initialKeyword={urlQ}
        initialCategory={urlCategory}
        initialLocation={urlLocation}
        onSearch={({ keyword, category, location }) => {
          updateUrlParams({
            q: keyword.trim() || null,
            category: category || null,
            location: location || null,
          });
        }}
      />

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <FilterPanel
            groups={filterGroups}
            onReset={handleResetAll}
            activeCount={activeFilterChips.length}
            headerSlot={
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 shadow-xs">
                <ToggleSwitch
                  checked={fresherActive}
                  onChange={(checked) => {
                    setFresherLocal(checked);
                    updateUrlParams({ fresher: checked ? "true" : null });
                  }}
                  label="Fresher Friendly Roles"
                  description="Show 0-1 yrs & graduate openings"
                />
              </div>
            }
          />
        </aside>

        {/* Results Column */}
        <div className="min-w-0 space-y-5 lg:col-span-8 xl:col-span-9">
          {/* Toolbar: Result count + Sort + Grid/List switch */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/75 bg-white p-4 shadow-card sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-base font-bold text-slate-900">
                {filteredJobs.length}{" "}
                {filteredJobs.length === 1 ? "Job Found" : "Jobs Found"}
              </p>
              <p className="text-xs text-slate-500">
                Showing {paginated.results.length} verified openings
                {urlLocation ? ` in ${urlLocation}` : " across India"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="w-44">
                <Select
                  aria-label="Sort jobs"
                  value={sortBy}
                  onChange={(e) => {
                    setPage(1);
                    setSortBy(e.target.value as SortOption);
                  }}
                >
                  <option value="recent">Most Recent</option>
                  <option value="featured">Featured First</option>
                  <option value="salary_desc">Highest CTC (LPA)</option>
                  <option value="salary_asc">Lowest CTC (LPA)</option>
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

          {/* Active Filters Chips */}
          {activeFilterChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeFilterChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-blue-600 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Clear all
              </button>
            </div>
          )}

          {/* Listings */}
          {paginated.results.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 gap-5 md:grid-cols-2"
                  : "space-y-4"
              }
            >
              {paginated.results.map((job) => (
                <JobCard key={job.id} job={job} variant={viewMode} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Sparkles className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                No openings match all active filters
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                Try broadening your location, clearing specific salary/industry filters,
                or browsing all verified openings across India.
              </p>
              <Button
                variant="primary"
                pill
                className="mt-5"
                onClick={handleResetAll}
              >
                Reset Filters &amp; Show All Jobs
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
