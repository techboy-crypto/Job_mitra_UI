export interface BackendProfileData {
  id: string;
  username: string;
  first_name: string | null;
  last_name: string | null;
  email: string;
  phone: string | null;
  profile_image: string | null;
  user_type: string;
  // Job Seeker fields
  current_role?: string | null;
  desired_role?: string | null;
  current_salary?: number | null;
  expected_salary?: number | null;
  experience?: string | number | null;
  current_city?: string | null;
  preferred_city?: string | null;
  resume?: string | null;
  // Employee / Employer fields
  company_name?: string | null;
  designation?: string | null;
  company_website?: string | null;
  company_address?: string | null;
  company_logo?: string | null;
}

export interface UpdateProfilePayload {
  username?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  profile_image?: File | null;
  // Job Seeker fields
  current_role?: string;
  desired_role?: string;
  current_salary?: number | null;
  expected_salary?: number | null;
  experience?: string | number | null;
  current_city?: string;
  preferred_city?: string;
  resume?: File | null;
  // Employee / Employer fields
  company_name?: string;
  designation?: string;
  company_website?: string;
  company_address?: string;
  company_logo?: File | null;
}
