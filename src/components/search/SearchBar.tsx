"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, MapPin, Search } from "lucide-react";
import { CATEGORIES, LOCATIONS } from "@/data";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  initialKeyword?: string;
  initialCategory?: string;
  initialLocation?: string;
  targetPath?: string;
  onSearch?: (params: {
    keyword: string;
    category: string;
    location: string;
  }) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  initialKeyword = "",
  initialCategory = "",
  initialLocation = "",
  targetPath = "/jobs",
  onSearch,
  placeholder = "Job title, skill (React, Python) or company",
  className,
}: SearchBarProps) {
  const router = useRouter();
  const [keyword, setKeyword] = useState(initialKeyword);
  const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState(initialLocation);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ keyword, category, location });
      return;
    }
    const query = new URLSearchParams();
    if (keyword.trim()) query.set("q", keyword.trim());
    if (category) query.set("category", category);
    if (location) query.set("location", location);
    const qs = query.toString();
    router.push(qs ? `${targetPath}?${qs}` : targetPath);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl border border-slate-200/70 bg-white p-3 shadow-elevated",
        className
      )}
    >
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12 md:items-center">
        <label className="flex items-center gap-2.5 rounded-xl border border-transparent bg-slate-50 px-3.5 py-2.5 focus-within:border-blue-300 focus-within:bg-white md:col-span-5">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder={placeholder}
            aria-label="Job title, skill or keyword"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </label>

        <label className="flex items-center gap-2.5 rounded-xl border border-transparent bg-slate-50 px-3.5 py-2.5 focus-within:border-blue-300 focus-within:bg-white md:col-span-3">
          <Briefcase className="h-4 w-4 shrink-0 text-blue-500" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Select category"
            className="w-full bg-transparent text-sm text-slate-700 focus:outline-none"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2.5 rounded-xl border border-transparent bg-slate-50 px-3.5 py-2.5 focus-within:border-blue-300 focus-within:bg-white md:col-span-3">
          <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            aria-label="Select location"
            className="w-full bg-transparent text-sm text-slate-700 focus:outline-none"
          >
            <option value="">All Locations</option>
            {LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.city}>
                {loc.city}
              </option>
            ))}
          </select>
        </label>

        <div className="md:col-span-1">
          <button
            type="submit"
            aria-label="Search"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-white shadow-md shadow-emerald-500/25 transition-all hover:bg-emerald-600 cursor-pointer"
          >
            <Search className="h-4 w-4" />
            <span className="md:hidden">Search Jobs</span>
          </button>
        </div>
      </div>
    </form>
  );
}
