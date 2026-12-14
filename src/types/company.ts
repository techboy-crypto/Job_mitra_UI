import type { WorkMode } from "./job";

export type CompanySize =
  | "1-50 employees"
  | "51-200 employees"
  | "201-1000 employees"
  | "1000+ employees";

export interface CompanyPerk {
  title: string;
  description: string;
  iconName: string;
}

export interface Company {
  id: string;
  slug: string;
  name: string;
  initials: string;
  accentColor: string;
  tagline: string;
  industry: string;
  location: string;
  city: string;
  headquarters: string;
  offices: string[];
  size: CompanySize;
  teamSizeLabel: string;
  foundedYear: number;
  openJobsCount: number;
  isVerified: boolean;
  isFeatured: boolean;
  workModel: WorkMode;
  website: string;
  email: string;
  phone: string;
  about: string[];
  values: string[];
  perks: CompanyPerk[];
  departments: string[];
  tags: string[];
  growthHighlight: string;
  rating: number;
  followersCount: number;
}

export interface CompanyFilterParams {
  q?: string;
  location?: string;
  industry?: string;
  sizes?: CompanySize[];
  workModels?: WorkMode[];
  openPositionsBand?: string;
  verifiedOnly?: boolean;
  sort?: "relevant" | "openings" | "size" | "newest";
  page?: number;
  pageSize?: number;
}
