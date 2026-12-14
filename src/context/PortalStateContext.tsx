"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  AuthUser,
  BackendProfileData,
  BackendTokensDto,
  BackendUserDto,
  UserRole,
} from "@/types";
import { computeInitials, normalizeBackendRole } from "@/lib/utils";

export interface ToastMessage {
  id: string;
  message: string;
  variant: "success" | "info" | "warning";
}

interface StoredAuthSession {
  user: AuthUser;
  tokens: BackendTokensDto;
}

const AUTH_STORAGE_KEY = "jobmitra_auth_session";

interface PortalStateContextValue {
  savedJobIds: string[];
  followedCompanyIds: string[];
  appliedJobIds: string[];
  savedCandidateIds: string[];
  openToWork: boolean;
  demoUser: AuthUser | null;
  authTokens: BackendTokensDto | null;
  isBackendAuthenticated: boolean;
  isSessionReady: boolean;
  toasts: ToastMessage[];
  toggleSaveJob: (jobId: string, title?: string) => void;
  toggleFollowCompany: (companyId: string, name?: string) => void;
  markJobApplied: (jobId: string, title?: string) => void;
  toggleSaveCandidate: (candidateId: string, name?: string) => void;
  setOpenToWork: (value: boolean) => void;
  setDemoUser: (user: AuthUser | null) => void;
  setAuthSession: (
    backendUser: BackendUserDto,
    tokens: BackendTokensDto,
    companyName?: string
  ) => void;
  updateAuthTokens: (tokens: BackendTokensDto) => void;
  syncProfileUser: (profile: BackendProfileData) => void;
  switchDemoRole: (role: UserRole) => void;
  showToast: (message: string, variant?: ToastMessage["variant"]) => void;
  dismissToast: (id: string) => void;
}

const PortalStateContext = createContext<PortalStateContextValue | null>(null);

const DEFAULT_CANDIDATE_USER: AuthUser = {
  id: "demo-candidate-1",
  role: "candidate",
  name: "Rohan Sharma",
  email: "rohan.sharma@jobmitra.in",
  initials: "RS",
};

const DEFAULT_EMPLOYER_USER: AuthUser = {
  id: "demo-employer-1",
  role: "employer",
  name: "Shruti Menon",
  email: "careers@navapay.example.in",
  initials: "NP",
  companyName: "NavaPay Technologies",
};

let cachedRawSession: string | null = null;
let cachedParsedSession: StoredAuthSession | null = null;
const sessionListeners = new Set<() => void>();

function notifySessionListeners() {
  sessionListeners.forEach((listener) => listener());
}

function subscribeAuthSession(callback: () => void): () => void {
  sessionListeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === AUTH_STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    sessionListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getClientAuthSession(): StoredAuthSession | null {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw === cachedRawSession) {
      return cachedParsedSession;
    }
    cachedRawSession = raw;
    if (!raw) {
      cachedParsedSession = null;
      return null;
    }
    const parsed = JSON.parse(raw) as StoredAuthSession;
    if (parsed?.user && parsed?.tokens?.access) {
      cachedParsedSession = parsed;
      return parsed;
    }
    cachedParsedSession = null;
    return null;
  } catch {
    cachedRawSession = null;
    cachedParsedSession = null;
    return null;
  }
}

function getServerAuthSession(): StoredAuthSession | null {
  return null;
}

function subscribeHydration(): () => void {
  return () => {};
}

function getClientHydrated(): boolean {
  return true;
}

function getServerHydrated(): boolean {
  return false;
}

function writeStoredSession(session: StoredAuthSession | null) {
  try {
    if (session) {
      const raw = JSON.stringify(session);
      window.localStorage.setItem(AUTH_STORAGE_KEY, raw);
      cachedRawSession = raw;
      cachedParsedSession = session;
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      cachedRawSession = null;
      cachedParsedSession = null;
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  notifySessionListeners();
}

export function PortalStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [savedJobIds, setSavedJobIds] = useState<string[]>(["job-1", "job-2", "job-7"]);
  const [followedCompanyIds, setFollowedCompanyIds] = useState<string[]>([
    "comp-1",
    "comp-2",
    "comp-3",
  ]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([
    "job-1",
    "job-4",
    "job-8",
  ]);
  const [savedCandidateIds, setSavedCandidateIds] = useState<string[]>(["cand-1"]);
  const [openToWork, setOpenToWork] = useState<boolean>(true);
  const [previewUser, setPreviewUser] = useState<AuthUser | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const authSession = useSyncExternalStore(
    subscribeAuthSession,
    getClientAuthSession,
    getServerAuthSession
  );
  const isSessionReady = useSyncExternalStore(
    subscribeHydration,
    getClientHydrated,
    getServerHydrated
  );

  const demoUser = authSession?.user ?? previewUser;
  const authTokens = authSession?.tokens ?? null;

  const setDemoUser = useCallback((user: AuthUser | null) => {
    setPreviewUser(user);
    writeStoredSession(null);
  }, []);

  const setAuthSession = useCallback(
    (
      backendUser: BackendUserDto,
      tokens: BackendTokensDto,
      companyName?: string
    ) => {
      const role = normalizeBackendRole(backendUser.user_type);
      const isEmployee = role === "employer";
      const displayName =
        isEmployee && companyName?.trim()
          ? companyName.trim()
          : backendUser.username;

      const authUser: AuthUser = {
        id: backendUser.id,
        role,
        name: displayName,
        username: backendUser.username,
        email: backendUser.email,
        initials: computeInitials(displayName),
        ...(isEmployee && companyName?.trim()
          ? { companyName: companyName.trim() }
          : {}),
      };

      setPreviewUser(authUser);
      writeStoredSession({ user: authUser, tokens });
    },
    []
  );

  const updateAuthTokens = useCallback((tokens: BackendTokensDto) => {
    const current = getClientAuthSession();
    if (current?.user) {
      writeStoredSession({ user: current.user, tokens });
    }
  }, []);

  const syncProfileUser = useCallback((profile: BackendProfileData) => {
    const current = getClientAuthSession();
    if (!current?.tokens?.access) return;

    const role = normalizeBackendRole(profile.user_type);
    const isEmployee = role === "employer";
    const fullName = [profile.first_name, profile.last_name]
      .filter((part): part is string => Boolean(part && part.trim()))
      .join(" ")
      .trim();
    const companyName = profile.company_name?.trim() || undefined;
    const displayName = isEmployee
      ? companyName || fullName || profile.username
      : fullName || profile.username;

    const updatedUser: AuthUser = {
      id: profile.id,
      role,
      name: displayName,
      username: profile.username,
      email: profile.email,
      initials: computeInitials(displayName),
      ...(isEmployee && companyName ? { companyName } : {}),
    };

    if (
      current.user.id === updatedUser.id &&
      current.user.role === updatedUser.role &&
      current.user.name === updatedUser.name &&
      current.user.username === updatedUser.username &&
      current.user.email === updatedUser.email &&
      current.user.companyName === updatedUser.companyName
    ) {
      return;
    }

    setPreviewUser(updatedUser);
    writeStoredSession({ user: updatedUser, tokens: current.tokens });
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastMessage["variant"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    []
  );

  const toggleSaveJob = useCallback(
    (jobId: string, title?: string) => {
      setSavedJobIds((prev) => {
        const exists = prev.includes(jobId);
        const next = exists ? prev.filter((id) => id !== jobId) : [...prev, jobId];
        showToast(
          exists
            ? `Removed ${title ? `"${title}"` : "job"} from saved roles (demo session)`
            : `Saved ${title ? `"${title}"` : "job"} to your shortlist (demo session)`,
          exists ? "info" : "success"
        );
        return next;
      });
    },
    [showToast]
  );

  const toggleFollowCompany = useCallback(
    (companyId: string, name?: string) => {
      setFollowedCompanyIds((prev) => {
        const exists = prev.includes(companyId);
        const next = exists
          ? prev.filter((id) => id !== companyId)
          : [...prev, companyId];
        showToast(
          exists
            ? `Unfollowed ${name ?? "company"}`
            : `Following ${name ?? "company"} for new job alerts`,
          exists ? "info" : "success"
        );
        return next;
      });
    },
    [showToast]
  );

  const markJobApplied = useCallback(
    (jobId: string, title?: string) => {
      setAppliedJobIds((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
      showToast(
        `Demo application submitted for ${title ?? "this role"} (not permanently saved).`,
        "success"
      );
    },
    [showToast]
  );

  const toggleSaveCandidate = useCallback(
    (candidateId: string, name?: string) => {
      setSavedCandidateIds((prev) => {
        const exists = prev.includes(candidateId);
        const next = exists
          ? prev.filter((id) => id !== candidateId)
          : [...prev, candidateId];
        showToast(
          exists
            ? `Removed ${name ?? "candidate"} from saved talent`
            : `Saved ${name ?? "candidate"} to talent shortlist`,
          exists ? "info" : "success"
        );
        return next;
      });
    },
    [showToast]
  );

  const switchDemoRole = useCallback(
    (role: UserRole) => {
      writeStoredSession(null);
      setPreviewUser(
        role === "employer" ? DEFAULT_EMPLOYER_USER : DEFAULT_CANDIDATE_USER
      );
      showToast(
        role === "employer"
          ? "Switched demo preview to Employer (NavaPay Technologies)"
          : "Switched demo preview to Job Seeker (Rohan Sharma)",
        "info"
      );
    },
    [showToast]
  );

  return (
    <PortalStateContext.Provider
      value={{
        savedJobIds,
        followedCompanyIds,
        appliedJobIds,
        savedCandidateIds,
        openToWork,
        demoUser,
        authTokens,
        isBackendAuthenticated: Boolean(authTokens?.access),
        isSessionReady,
        toasts,
        toggleSaveJob,
        toggleFollowCompany,
        markJobApplied,
        toggleSaveCandidate,
        setOpenToWork,
        setDemoUser,
        setAuthSession,
        updateAuthTokens,
        syncProfileUser,
        switchDemoRole,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </PortalStateContext.Provider>
  );
}

export function usePortalState(): PortalStateContextValue {
  const ctx = useContext(PortalStateContext);
  if (!ctx) {
    throw new Error("usePortalState must be used within a PortalStateProvider");
  }
  return ctx;
}
