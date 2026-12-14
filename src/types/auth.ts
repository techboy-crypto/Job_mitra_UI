export type UserRole = "candidate" | "employer";

export type BackendUserType = "job_seeker" | "employee" | "Employee";

export type EmployeeTeamSize =
  | "1-10"
  | "11-50"
  | "51-200"
  | "201-500"
  | "501-1000"
  | "1000+";

export interface AuthUser {
  id: string;
  role: UserRole;
  name: string;
  username?: string;
  email: string;
  initials: string;
  companyName?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  role: UserRole;
  rememberMe?: boolean;
}

export interface JobSeekerRegisterPayload {
  username: string;
  email: string;
  password: string;
  phone?: string;
  profile_image?: File | null;
  current_role: string;
  desired_role: string;
  current_city: string;
  preferred_city: string;
}

export interface EmployeeRegisterPayload {
  username: string;
  email: string;
  password: string;
  company_name: string;
  phone?: string;
  team_size?: EmployeeTeamSize | "";
  hq_city?: string;
  designation?: string;
  company_website?: string;
  company_address?: string;
  company_logo?: File | null;
}

export interface BackendUserDto {
  id: string;
  username: string;
  email: string;
  phone: string | null;
  profile_image: string | null;
  user_type: BackendUserType;
}

export interface BackendTokensDto {
  access: string;
  refresh: string;
}

export interface RegistrationResponseData {
  user: BackendUserDto;
  tokens: BackendTokensDto;
}
