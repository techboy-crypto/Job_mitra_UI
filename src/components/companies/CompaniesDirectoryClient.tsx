"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Building2,
  LayoutGrid,
  List,
  MapPin,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { CompanyCard } from "@/components/companies";
import { FilterPanel, type FilterGroup } from "@/components/search";
import { Button, Input, Pagination, Select, ToggleSwitch } from "@/components/ui";
import { LOCATIONS } from "@/data";
import { paginateList } from "@/lib/utils";
import type { Company, CompanySize, WorkMode } from "@/types";

interface CompaniesDirectoryClientProps {
  initialCompanies: Company[];
}

const COMPANY_SIZES: CompanySize[] = [
  "1-50 employees",
  "51-200 employees",
  "201-1000 employees",
  "1000+ employees",
];

const WORK_MODELS: WorkMode[] = ["Hybrid", "Remote", "On-site"];

type CompanySort = "followers" | "openings" | "newest";

export function CompaniesDirectoryClient({
  initialCompanies,
}: CompaniesDirectoryClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlQ = searchParams.get("q") ?? "";
  const urlLocation = searchParams.get("location") ?? "";
  const urlIndustry = searchParams.get("industry") ?? "";

  const [keyword, setKeyword] = useState(urlQ);
  const [selectedCity, setSelectedCity] = useState(urlLocation);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>(
    urlIndustry ? [urlIndustry] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<CompanySize[]>([]);
  const [selectedWorkModels, setSelectedWorkModels] = useState<WorkMode[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<CompanySort>("followers");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  const uniqueIndustries = useMemo(
    () => Array.from(new Set(initialCompanies.map((c) => c.industry))).sort(),
    [initialCompanies]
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
    setSelectedCity("");
    setSelectedIndustries([]);
    setSelectedSizes([]);
    setSelectedWorkModels([]);
    setVerifiedOnly(false);
    setSortBy("followers");
    setPage(1);
    router.replace("/companies", { scroll: false });
  };

  const filteredCompanies = useMemo(() => {
    let list = [...initialCompanies];

    if (keyword.trim()) {
      const q = keyword.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.industry.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCity) {
      const loc = selectedCity.toLowerCase();
      list = list.filter(
        (c) =>
          c.city.toLowerCase().includes(loc) ||
          c.location.toLowerCase().includes(loc) ||
          c.offices.some((o) => o.toLowerCase().includes(loc))
      );
    }

    if (selectedIndustries.length > 0) {
      list = list.filter((c) => selectedIndustries.includes(c.industry));
    }

    if (selectedSizes.length > 0) {
      list = list.filter((c) => selectedSizes.includes(c.size));
    }

    if (selectedWorkModels.length > 0) {
      list = list.filter((c) => selectedWorkModels.includes(c.workModel));
    }

    if (verifiedOnly) {
      list = list.filter((c) => c.isVerified);
    }

    switch (sortBy) {
      case "openings":
        list.sort((a, b) => b.openJobsCount - a.openJobsCount);
        break;
      case "newest":
        list.sort((a, b) => b.foundedYear - a.foundedYear);
        break;
      case "followers":
      default:
        list.sort((a, b) => b.followersCount - a.followersCount);
        break;
    }

    return list;
  }, [
    initialCompanies,
    keyword,
    selectedCity,
    selectedIndustries,
    selectedSizes,
    selectedWorkModels,
    verifiedOnly,
    sortBy,
  ]);

  const paginated = useMemo(
    () => paginateList(filteredCompanies, page, 6),
    [filteredCompanies, page]
  );

  const filterGroups: FilterGroup[] = [
    {
      id: "industry",
      title: "Industry Sector",
      options: uniqueIndustries.map((ind) => ({
        value: ind,
        label: ind,
        count: initialCompanies.filter((c) => c.industry === ind).length,
      })),
      selectedValues: selectedIndustries,
      onToggle: (val) => toggleItem(setSelectedIndustries, val),
    },
    {
      id: "work-model",
      title: "Work Culture",
      options: WORK_MODELS.map((mode) => ({
        value: mode,
        label: mode,
        count: initialCompanies.filter((c) => c.workModel === mode).length,
      })),
      selectedValues: selectedWorkModels,
      onToggle: (val) => toggleItem(setSelectedWorkModels, val as WorkMode),
    },
    {
      id: "size",
      title: "Company Size",
      options: COMPANY_SIZES.map((sz) => ({
        value: sz,
        label: sz,
        count: initialCompanies.filter((c) => c.size === sz).length,
      })),
      selectedValues: selectedSizes,
      onToggle: (val) => toggleItem(setSelectedSizes, val as CompanySize),
    },
  ];

  const activeChips: Array<{ label: string; onRemove: () => void }> = [];
  if (keyword.trim()) {
    activeChips.push({
      label: `Search: "${keyword.trim()}"`,
      onRemove: () => setKeyword(""),
    });
  }
  if (selectedCity) {
    activeChips.push({
      label: `City: ${selectedCity}`,
      onRemove: () => setSelectedCity(""),
    });
  }
  if (verifiedOnly) {
    activeChips.push({
      label: "Verified Only",
      onRemove: () => setVerifiedOnly(false),
    });
  }
  selectedIndustries.forEach((ind) =>
    activeChips.push({
      label: ind,
      onRemove: () => toggleItem(setSelectedIndustries, ind),
    })
  );
  selectedWorkModels.forEach((m) =>
    activeChips.push({
      label: m,
      onRemove: () => toggleItem(setSelectedWorkModels, m),
    })
  );
  selectedSizes.forEach((s) =>
    activeChips.push({
      label: s,
      onRemove: () => toggleItem(setSelectedSizes, s),
    })
  );

  return (
    <div className="space-y-8">
      {/* Quick Search Row */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card md:grid-cols-12">
        <div className="md:col-span-6">
          <Input
            leftIcon={<Search className="h-4 w-4" />}
            value={keyword}
            onChange={(e) => {
              setPage(1);
              setKeyword(e.target.value);
            }}
            placeholder="Search company name, industry, or culture tag..."
            aria-label="Search companies"
          />
        </div>
        <div className="md:col-span-4">
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
            <Select
              value={selectedCity}
              onChange={(e) => {
                setPage(1);
                setSelectedCity(e.target.value);
              }}
              aria-label="Filter by office location"
              className="pl-10"
            >
              <option value="">All Indian Cities &amp; Hubs</option>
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
              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 shadow-xs">
                <ToggleSwitch
                  checked={verifiedOnly}
                  onChange={(checked) => {
                    setPage(1);
                    setVerifiedOnly(checked);
                  }}
                  label="Verified Employers Only"
                  description="Domain-verified Indian organizations"
                />
              </div>
            }
          />
        </aside>

        <div className="min-w-0 space-y-5 lg:col-span-8 xl:col-span-9">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/75 bg-white p-4 shadow-card sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-base font-bold text-slate-900">
                {filteredCompanies.length}{" "}
                {filteredCompanies.length === 1 ? "Company" : "Companies"} Found
              </p>
              <p className="text-xs text-slate-500">
                Showing {paginated.results.length} active hiring organizations
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="w-44">
                <Select
                  aria-label="Sort companies"
                  value={sortBy}
                  onChange={(e) => {
                    setPage(1);
                    setSortBy(e.target.value as CompanySort);
                  }}
                >
                  <option value="followers">Most Followed</option>
                  <option value="openings">Most Open Roles</option>
                  <option value="newest">Newest Founded</option>
                </Select>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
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
              {paginated.results.map((company) => (
                <CompanyCard
                  key={company.id}
                  company={company}
                  variant={viewMode}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                No companies matched those filters
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Clear filters or search another city to view all verified employers.
              </p>
              <Button variant="primary" pill className="mt-5" onClick={handleResetAll}>
                Show All Companies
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
